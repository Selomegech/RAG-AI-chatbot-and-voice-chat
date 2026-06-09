"""
Quick sanity check that RAG works end-to-end before we touch n8n.

Embeds a user question with Gemini (task_type='retrieval_query', not
'retrieval_document' — small but important distinction), calls the
match_listings RPC in Supabase, prints results sorted by similarity.

NOTE: Uses the new `google-genai` SDK with gemini-embedding-001 (768d output).
'retrieval_document' — small but important distinction), calls the
match_listings RPC in Supabase, prints results sorted by similarity.

Usage:
  python test_rag.py "any 2 bedroom places in Bole under 40000 birr?"
  python test_rag.py "looking for a villa to buy with a garden"
  python test_rag.py "pet friendly apartment near the airport"
"""
import os
import sys
import json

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


def embed_query(text: str) -> list[float]:
    result = client.models.embed_content(
        model=EMBED_MODEL,
        contents=text,
        config=types.EmbedContentConfig(
            task_type="retrieval_query",  # query-time, not document
            output_dimensionality=768,    # match Supabase vector(768) column
        ),
    )
    return result.embeddings[0].values


def search(query: str,
           match_count: int = 5,
           listing_type: str | None = None,
           min_bedrooms: int | None = None,
           max_rent: int | None = None,
           neighborhood: str | None = None) -> list[dict]:
    emb = embed_query(query)
    url = f"{SUPABASE_URL}/rest/v1/rpc/match_listings"
    headers = {
        "apikey"        : SUPABASE_SERVICE_KEY,
        "Authorization" : f"Bearer {SUPABASE_SERVICE_KEY}",
        "Content-Type"  : "application/json",
    }
    body = {
        "query_embedding"      : emb,
        "match_count"          : match_count,
        "filter_listing_type"  : listing_type,
        "filter_min_bedrooms"  : min_bedrooms,
        "filter_max_rent"      : max_rent,
        "filter_neighborhood"  : neighborhood,
    }
    resp = requests.post(url, headers=headers, json=body, timeout=30)
    resp.raise_for_status()
    return resp.json()


def main():
    if len(sys.argv) < 2:
        print('Usage: python test_rag.py "your question"')
        sys.exit(1)

    query = " ".join(sys.argv[1:])
    print(f"\nQuery: {query}\n" + "=" * 70)

    results = search(query)
    if not results:
        print("(no matches)")
        return

    for i, r in enumerate(results, 1):
        price = (f"{r['rent_amount_etb']:,} ETB/mo" if r["listing_type"] == "rent"
                 else f"{r['sale_price_etb']:,} ETB")
        print(f"\n[{i}] {r['property_id']}  similarity={r['similarity']:.3f}")
        print(f"    {r['bedrooms']}BR {r['bathrooms']}BA in {r['neighborhood']}")
        print(f"    {price} | {r['listing_type']} | available {r['available_date']}")
        print(f"    {r['description'][:140]}{'...' if len(r['description']) > 140 else ''}")


if __name__ == "__main__":
    main()
