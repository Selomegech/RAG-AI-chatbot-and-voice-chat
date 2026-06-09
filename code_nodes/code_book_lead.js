// Code node for: tool_book_showing  (and reusable for buyer/callback leads)
// Dedupes a lead by phone + property, then inserts or updates in Supabase.
// Returns { lead_id, is_new, ...leadFields } for the downstream nodes.
//
// Replace the two constants, or set them as n8n variables and use
// $vars.SUPABASE_URL / $vars.SUPABASE_SERVICE_KEY instead.

const SUPABASE_URL = 'https://YOUR-PROJECT.supabase.co';
const SERVICE_KEY  = 'YOUR_SERVICE_KEY';

const t = $('Execute Workflow Trigger').item.json;

const headers = {
  apikey: SERVICE_KEY,
  Authorization: `Bearer ${SERVICE_KEY}`,
  'Content-Type': 'application/json',
};

const leadBody = {
  name:           t.name,
  phone:          t.phone,
  email:          t.email || null,
  inquiry_type:   t.inquiry_type || 'rental_showing',
  property_id:    t.property_id || null,
  budget_etb:     t.budget_etb || null,
  preferred_date: t.preferred_date || null,
  notes:          t.notes || null,
  source:         t.source || 'chat',
  session_id:     t.session_id || null,
};

// 1) Dedup — same phone AND same property counts as the same lead.
//    (A caller interested in two different properties gets two leads,
//     which is correct; only true duplicates are collapsed.)
let dedupUrl = `${SUPABASE_URL}/rest/v1/leads?phone=eq.${encodeURIComponent(t.phone)}&select=id`;
if (t.property_id) {
  dedupUrl += `&property_id=eq.${encodeURIComponent(t.property_id)}`;
}

const existing = await this.helpers.httpRequest({
  method: 'GET',
  url: dedupUrl,
  headers,
  json: true,
});

let leadId;
let isNew;

if (Array.isArray(existing) && existing.length > 0) {
  leadId = existing[0].id;
  isNew  = false;
  await this.helpers.httpRequest({
    method: 'PATCH',
    url: `${SUPABASE_URL}/rest/v1/leads?id=eq.${leadId}`,
    headers: { ...headers, Prefer: 'return=minimal' },
    body: leadBody,
    json: true,
  });
} else {
  isNew = true;
  const inserted = await this.helpers.httpRequest({
    method: 'POST',
    url: `${SUPABASE_URL}/rest/v1/leads`,
    headers: { ...headers, Prefer: 'return=representation' },
    body: leadBody,
    json: true,
  });
  leadId = Array.isArray(inserted) ? inserted[0].id : inserted.id;
}

return [{ json: { lead_id: leadId, is_new: isNew, ...leadBody } }];
