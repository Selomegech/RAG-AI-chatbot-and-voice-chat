// Code node body for: sync_sheets_to_supabase
// Place AFTER the Google Sheets "Get rows" node.
// Diffs Sheets vs Supabase, re-embeds only changed rows, upserts, and
// removes any property_ids that were deleted from Sheets.

const SUPABASE_URL    = 'https://bvwqcuuoubowscyajpsz.supabase.co';
const SERVICE_KEY     = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJ2d3FjdXVvdWJvd3NjeWFqcHN6Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc3OTg0MDYyNCwiZXhwIjoyMDk1NDE2NjI0fQ.m4WCaSOVfE4sj24cKIc5t1_kPlkW_AD5EjWr4P3_O3k';
const GEMINI_API_KEY  = 'AIzaSyAaoGH5lYNCWeK-5u7uH_KHIkcsXPDunYI';

const sbHeaders = {
  apikey:        SERVICE_KEY,
  Authorization: `Bearer ${SERVICE_KEY}`,
  'Content-Type':'application/json',
};

// ----- 1) Read all rows from Sheets (the input to this node)
const sheetRows = $input.all().map(item => item.json);

if (sheetRows.length === 0) {
  return [{ json: { summary: 'No rows in sheet — aborting to avoid wiping Supabase.' } }];
}

// ----- 2) Read the current Supabase state (id + last_updated only)
const current = await this.helpers.httpRequest({
  method: 'GET',
  url: `${SUPABASE_URL}/rest/v1/listings?select=property_id,last_updated`,
  headers: sbHeaders,
  json: true,
});

const currentMap = new Map(
  current.map(r => [r.property_id, r.last_updated])
);

// ----- 3) Diff
const sheetIds   = new Set(sheetRows.map(r => r.property_id));
const toUpsert   = [];
const toDelete   = [];

for (const row of sheetRows) {
  const existing = currentMap.get(row.property_id);
  if (!existing || existing !== row.last_updated) {
    toUpsert.push(row);                  // new or modified
  }
}
for (const id of currentMap.keys()) {
  if (!sheetIds.has(id)) toDelete.push(id);   // removed from sheet
}

// ----- 4) Re-embed only the changed rows
function buildEmbedText(r) {
  const price = r.listing_type === 'rent'
    ? `Rent: ${Number(r.rent_amount_etb).toLocaleString()} ETB per month.`
    : `For sale: ${Number(r.sale_price_etb).toLocaleString()} ETB.`;
  const pet = {
    no_pets: 'No pets allowed.',
    cats_only: 'Cats allowed.',
    dogs_ok: 'Dogs and cats allowed.',
    case_by_case: 'Pets considered case by case.',
  }[r.pet_policy] || '';
  return [
    `${r.bedrooms}-bedroom ${r.bathrooms}-bathroom ${r.property_type} in ${r.neighborhood}, ${r.city}.`,
    `Address: ${r.address}.`,
    `${r.square_meters} square meters.`,
    price,
    `Available ${r.available_date}.`,
    pet,
    `Parking: ${r.parking}.`,
    `Laundry: ${r.laundry}.`,
    `Utilities included: ${r.utilities_included}.`,
    `Features: ${r.features}.`,
    r.description,
  ].filter(Boolean).join(' ');
}

async function embed(text) {
  const resp = await this.helpers.httpRequest({
    method: 'POST',
    url: `https://generativelanguage.googleapis.com/v1beta/models/text-embedding-004:embedContent?key=${GEMINI_API_KEY}`,
    body: {
      model: 'models/text-embedding-004',
      content: { parts: [{ text }] },
      taskType: 'RETRIEVAL_DOCUMENT',
    },
    json: true,
  });
  return resp.embedding.values;
}

const upsertResults = [];
for (const row of toUpsert) {
  try {
    const emb = await embed.call(this, buildEmbedText(row));
    const payload = {
      property_id:          row.property_id,
      listing_type:         row.listing_type,
      address:              row.address,
      neighborhood:         row.neighborhood,
      city:                 row.city,
      country:              row.country,
      property_type:        row.property_type,
      bedrooms:             Number(row.bedrooms),
      bathrooms:            Number(row.bathrooms),
      square_meters:        row.square_meters ? Number(row.square_meters) : null,
      rent_amount_etb:      row.rent_amount_etb ? Number(row.rent_amount_etb) : null,
      sale_price_etb:       row.sale_price_etb  ? Number(row.sale_price_etb)  : null,
      deposit_etb:          row.deposit_etb     ? Number(row.deposit_etb)     : null,
      available_date:       row.available_date,
      pet_policy:           row.pet_policy,
      pet_deposit_etb:      row.pet_deposit_etb ? Number(row.pet_deposit_etb) : 0,
      parking:              row.parking,
      laundry:              row.laundry,
      utilities_included:   row.utilities_included,
      features:             row.features,
      description:          row.description,
      showing_instructions: row.showing_instructions,
      listing_url:          row.listing_url,
      photo_url:            row.photo_url,
      status:               row.status,
      last_updated:         row.last_updated,
      embedding:            emb,
    };
    await this.helpers.httpRequest({
      method: 'POST',
      url:    `${SUPABASE_URL}/rest/v1/listings`,
      headers:{ ...sbHeaders, Prefer: 'resolution=merge-duplicates,return=minimal' },
      body:   payload,
      json:   true,
    });
    upsertResults.push({ property_id: row.property_id, status: 'ok' });
  } catch (e) {
    upsertResults.push({ property_id: row.property_id, status: 'error', error: String(e) });
  }
}

// ----- 5) Delete rows removed from Sheets
const deleteResults = [];
for (const id of toDelete) {
  try {
    await this.helpers.httpRequest({
      method: 'DELETE',
      url:    `${SUPABASE_URL}/rest/v1/listings?property_id=eq.${encodeURIComponent(id)}`,
      headers: sbHeaders,
      json: true,
    });
    deleteResults.push({ property_id: id, status: 'deleted' });
  } catch (e) {
    deleteResults.push({ property_id: id, status: 'error', error: String(e) });
  }
}

// ----- 6) Return summary
return [{
  json: {
    ran_at:        new Date().toISOString(),
    sheet_rows:    sheetRows.length,
    supabase_rows: current.length,
    upserted:      upsertResults.length,
    deleted:       deleteResults.length,
    upserts:       upsertResults,
    deletions:     deleteResults,
  },
}];
