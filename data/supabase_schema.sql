-- ============================================================================
-- DTX Realty — Supabase schema
-- Run this in Supabase Studio -> SQL Editor (run each block in order)
-- ============================================================================

-- 1. Enable pgvector. Supabase ships this, but we still need to enable it
--    in your project. This adds the `vector` data type and similarity operators.
create extension if not exists vector;


-- 2. The listings table. This is the RAG knowledge base.
--    `embedding` stores the 768-dim vector from Gemini text-embedding-004.
--    All other columns are for structured filtering (price, bedrooms, etc.)
--    and for displaying back to the user.
create table if not exists listings (
    property_id          text primary key,
    listing_type         text not null check (listing_type in ('rent', 'sale')),
    address              text not null,
    neighborhood         text not null,
    city                 text not null default 'Addis Ababa',
    country              text not null default 'Ethiopia',
    property_type        text not null,
    bedrooms             int  not null,
    bathrooms            numeric(3,1) not null,
    square_meters        int,
    rent_amount_etb      int,
    sale_price_etb       bigint,
    deposit_etb          int,
    available_date       date,
    pet_policy           text check (pet_policy in ('no_pets','cats_only','dogs_ok','case_by_case')),
    pet_deposit_etb      int default 0,
    parking              text,
    laundry              text,
    utilities_included   text,
    features             text,
    description          text not null,
    showing_instructions text,
    listing_url          text,
    photo_url            text,
    status               text not null default 'available'
                              check (status in ('available','pending','rented','sold','off_market')),
    last_updated         timestamptz not null default now(),
    -- The vector that RAG searches against. 768 dims for Gemini text-embedding-004.
    embedding            vector(768)
);


-- 3. IVFFlat index for fast similarity search.
--    Without this, 30 listings is fine but at 1,000+ the query slows.
--    `lists` is roughly sqrt(rows). For 30 listings we use 10; rebuild when
--    the table grows substantially.
create index if not exists listings_embedding_idx
    on listings using ivfflat (embedding vector_cosine_ops)
    with (lists = 10);


-- 4. Leads table. Every booking and every buyer-inquiry handoff
--    creates a row here. Deduplication is on phone number.
create table if not exists leads (
    id              uuid primary key default gen_random_uuid(),
    name            text not null,
    phone           text not null,
    email           text,
    inquiry_type    text not null check (inquiry_type in
                                          ('rental_showing','sale_inquiry','buyer_handoff','callback_request')),
    property_id     text references listings(property_id),
    budget_etb      int,
    preferred_date  timestamptz,
    notes           text,
    source          text default 'chat' check (source in ('chat','voice')),
    session_id      text,
    created_at      timestamptz not null default now()
);

create index if not exists leads_phone_idx on leads(phone);


-- 5. Notifications queue. Booking flow writes here immediately.
--    A separate worker (n8n cron, business hours only) drains it.
--    This is how we handle 2am bookings without 2am team emails.
create table if not exists notifications (
    id           uuid primary key default gen_random_uuid(),
    lead_id      uuid references leads(id),
    channel      text not null check (channel in ('email','sms')),
    recipient    text not null,
    subject      text,
    body         text not null,
    status       text not null default 'pending'
                      check (status in ('pending','sent','failed')),
    created_at   timestamptz not null default now(),
    sent_at      timestamptz,
    error        text
);

create index if not exists notifications_status_idx on notifications(status, created_at);


-- 6. Conversation sessions. Stores chat/voice history so each turn has context.
--    Tool-calling needs the full history to make good decisions.
create table if not exists conversations (
    session_id   text primary key,
    channel      text not null check (channel in ('chat','voice')),
    messages     jsonb not null default '[]'::jsonb,
    created_at   timestamptz not null default now(),
    updated_at   timestamptz not null default now()
);


-- 7. The RAG search function. n8n calls this via Supabase's RPC endpoint.
--    Takes a query embedding + optional structured filters, returns top-N matches.
--    Hybrid search: vector similarity + SQL WHERE clauses.
create or replace function match_listings(
    query_embedding   vector(768),
    match_count       int     default 5,
    filter_listing_type text  default null,
    filter_min_bedrooms int   default null,
    filter_max_rent     int   default null,
    filter_max_sale     bigint default null,
    filter_neighborhood text  default null,
    filter_pet_friendly boolean default null
)
returns table (
    property_id     text,
    listing_type    text,
    address         text,
    neighborhood    text,
    bedrooms        int,
    bathrooms       numeric,
    rent_amount_etb int,
    sale_price_etb  bigint,
    available_date  date,
    description     text,
    listing_url     text,
    similarity      float
)
language sql stable
as $$
    select
        l.property_id,
        l.listing_type,
        l.address,
        l.neighborhood,
        l.bedrooms,
        l.bathrooms,
        l.rent_amount_etb,
        l.sale_price_etb,
        l.available_date,
        l.description,
        l.listing_url,
        1 - (l.embedding <=> query_embedding) as similarity
    from listings l
    where l.status = 'available'
      and (filter_listing_type is null or l.listing_type    = filter_listing_type)
      and (filter_min_bedrooms is null or l.bedrooms       >= filter_min_bedrooms)
      and (filter_max_rent     is null or l.rent_amount_etb <= filter_max_rent)
      and (filter_max_sale     is null or l.sale_price_etb  <= filter_max_sale)
      and (filter_neighborhood is null or l.neighborhood ilike '%' || filter_neighborhood || '%')
      and (filter_pet_friendly is null or filter_pet_friendly = false
                                       or l.pet_policy in ('cats_only','dogs_ok','case_by_case'))
    order by l.embedding <=> query_embedding
    limit match_count;
$$;
