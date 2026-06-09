"""
Loads dtx_listings.csv, embeds each listing with Gemini gemini-embedding-001,
and upserts into Supabase via the REST API.

NOTE: Uses the new `google-genai` SDK (replaces deprecated `google.generativeai`).

What gets embedded:
  Not the whole CSV row — instead, a clean natural-language summary built from
  the structured fields plus the description. This is what RAG searches against.
  Structured fields stay as columns for SQL filtering.

Idempotent: re-running on the same CSV updates rows (upsert on property_id).

Usage:
  pip install google-genai requests python-dotenv
  Create a .env file in this directory with:
    GEMINI_API_KEY=...
    SUPABASE_URL=https://<project-ref>.supabase.co
    SUPABASE_SERVICE_KEY=...   # service_role key, NOT the anon key
  Then:
    python embed_and_load.py
"""
import csv
import os
import sys
import time
from typing import Any

import requests
from google import genai
from google.genai import types
from dotenv import load_dotenv

load_dotenv()

GEMINI_API_KEY       = os.environ["GEMINI_API_KEY"]
SUPABASE_URL         = os.environ["SUPABASE_URL"].rstrip("/")
SUPABASE_SERVICE_KEY = os.environ["SUPABASE_SERVICE_KEY"]

client = genai.Client(
    api_key=GEMINI_API_KEY,
    http_options=types.HttpOptions(api_version="v1"),
)
EMBED_MODEL = "gemini-embedding-001"

CSV_PATH = "dtx_listings.csv"


def build_embedding_text(row: dict) -> str:
    """
    Construct the natural-language summary that gets embedded.
    Goal: dense, human-readable, includes all signal a user might ask about.
    Order matters slightly — put the most-queried attributes first.
    """
    if row["listing_type"] == "rent":
        price_line = f"Rent: {int(row['rent_amount_etb']):,} ETB per month."
    else:
        price_line = f"For sale: {int(row['sale_price_etb']):,} ETB."

    pet_human = {
        "no_pets"     : "No pets allowed.",
        "cats_only"   : "Cats allowed.",
        "dogs_ok"     : "Dogs and cats allowed.",
        "case_by_case": "Pets considered case by case.",
    }.get(row["pet_policy"], "")

    parts = [
        f"{row['bedrooms']}-bedroom {row['bathrooms']}-bathroom {row['property_type']} "
        f"in {row['neighborhood']}, {row['city']}.",
        f"Address: {row['address']}.",
        f"{row['square_meters']} square meters.",
        price_line,
        f"Available {row['available_date']}.",
        pet_human,
        f"Parking: {row['parking']}.",
        f"Laundry: {row['laundry']}.",
        f"Utilities included: {row['utilities_included']}.",
        f"Features: {row['features']}.",
        row["description"],
    ]
    return " ".join(p for p in parts if p)


def embed_text(text: str) -> list[float]:
    """Call Gemini gemini-embedding-001. Returns a 768-float list."""
    result = client.models.embed_content(
        model=EMBED_MODEL,
        contents=text,
        config=types.EmbedContentConfig(
            task_type="retrieval_document",  # for storage
            output_dimensionality=768,       # match Supabase vector(768) column
        ),
    )
    return result.embeddings[0].values


def upsert_listing(row: dict, embedding: list[float]) -> None:
    """POST to Supabase REST with Prefer: resolution=merge-duplicates for upsert."""
    payload = {
        "property_id"         : row["property_id"],
        "listing_type"        : row["listing_type"],
        "address"             : row["address"],
        "neighborhood"        : row["neighborhood"],
        "city"                : row["city"],
        "country"             : row["country"],
        "property_type"       : row["property_type"],
        "bedrooms"            : int(row["bedrooms"]),
        "bathrooms"           : float(row["bathrooms"]),
        "square_meters"       : int(row["square_meters"]) if row["square_meters"] else None,
        "rent_amount_etb"     : int(row["rent_amount_etb"]) if row["rent_amount_etb"] else None,
        "sale_price_etb"      : int(row["sale_price_etb"])  if row["sale_price_etb"]  else None,
        "deposit_etb"         : int(row["deposit_etb"])     if row["deposit_etb"]     else None,
        "available_date"      : row["available_date"],
        "pet_policy"          : row["pet_policy"],
        "pet_deposit_etb"     : int(row["pet_deposit_etb"]) if row["pet_deposit_etb"] else 0,
        "parking"             : row["parking"],
        "laundry"             : row["laundry"],
        "utilities_included"  : row["utilities_included"],
        "features"            : row["features"],
        "description"         : row["description"],
        "showing_instructions": row["showing_instructions"],
        "listing_url"         : row["listing_url"],
        "photo_url"           : row["photo_url"],
        "status"              : row["status"],
        "last_updated"        : row["last_updated"],
        "embedding"           : embedding,
    }

    url = f"{SUPABASE_URL}/rest/v1/listings"
    headers = {
        "apikey"        : SUPABASE_SERVICE_KEY,
        "Authorization" : f"Bearer {SUPABASE_SERVICE_KEY}",
        "Content-Type"  : "application/json",
        "Prefer"        : "resolution=merge-duplicates,return=minimal",
    }
    resp = requests.post(url, headers=headers, json=payload, timeout=30)
    if resp.status_code not in (200, 201, 204):
        raise RuntimeError(f"Supabase upsert failed for {row['property_id']}: "
                           f"{resp.status_code} {resp.text}")


def main():
    if not os.path.exists(CSV_PATH):
        print(f"ERROR: {CSV_PATH} not found. Run generate_listings.py first.")
        sys.exit(1)

    with open(CSV_PATH, encoding="utf-8") as f:
        rows = list(csv.DictReader(f))

    print(f"Loading {len(rows)} listings into Supabase...")
    for i, row in enumerate(rows, 1):
        text = build_embedding_text(row)
        try:
            emb = embed_text(text)
        except Exception as e:
            print(f"  [{i}/{len(rows)}] {row['property_id']} EMBED FAILED: {e}")
            continue

        try:
            upsert_listing(row, emb)
            print(f"  [{i}/{len(rows)}] {row['property_id']} ok "
                  f"({row['listing_type']}, {row['neighborhood']}, {len(emb)}d)")
        except Exception as e:
            print(f"  [{i}/{len(rows)}] {row['property_id']} UPSERT FAILED: {e}")

        # Be polite to Gemini's rate limit. text-embedding-004 free tier allows
        # ~1500 RPM but we don't need to push it.
        time.sleep(0.15)

    print("\nDone. Verify in Supabase Studio:")
    print("  SELECT property_id, neighborhood, bedrooms, rent_amount_etb")
    print("  FROM listings ORDER BY property_id;")


if __name__ == "__main__":
    main()
