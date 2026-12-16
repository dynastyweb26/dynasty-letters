-- Dynasty Letters catalog (Phase 2)
--
-- Runs in the shared dynasty-hub project. Everything here is prefixed dl_ and this
-- migration touches nothing else: no other table, function, policy, trigger, bucket
-- or auth setting.
--
-- Catalog only: dl_artists and dl_products, public read-only. No write policies:
-- the catalog is edited from the Supabase dashboard (service role) only.

-- ---------------------------------------------------------------------------
-- Helpers
-- ---------------------------------------------------------------------------

-- Keeps updated_at current on dl_ tables.
create function public.dl_set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

-- sizes must be a non-empty array of objects, each with a positive integer price_cents.
create function public.dl_sizes_valid(sizes jsonb)
returns boolean
language sql
immutable
set search_path = ''
as $$
  select jsonb_typeof(sizes) = 'array'
     and jsonb_array_length(sizes) > 0
     and not exists (
       select 1
       from jsonb_array_elements(sizes) as s(el)
       where jsonb_typeof(s.el) <> 'object'
          or jsonb_typeof(s.el -> 'price_cents') <> 'number'
          or (s.el ->> 'price_cents')::numeric <= 0
          or (s.el ->> 'price_cents')::numeric <> trunc((s.el ->> 'price_cents')::numeric)
     );
$$;

-- Public roles never call these. service_role keeps execute on dl_sizes_valid because
-- the sizes check runs as whoever writes the row (dashboard / server-side admin writes).
revoke execute on function public.dl_set_updated_at() from public, anon, authenticated;
revoke execute on function public.dl_sizes_valid(jsonb) from public, anon, authenticated;
grant execute on function public.dl_sizes_valid(jsonb) to service_role;

-- ---------------------------------------------------------------------------
-- dl_artists
-- ---------------------------------------------------------------------------

create table public.dl_artists (
  id           uuid primary key default gen_random_uuid(),
  slug         text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  name         text not null check (length(trim(name)) > 0),
  bio          text,
  portrait_url text,
  created_at   timestamptz not null default now()
);

comment on table public.dl_artists is 'Dynasty Letters store: card artists. Public read-only.';

-- ---------------------------------------------------------------------------
-- dl_products
-- ---------------------------------------------------------------------------

create table public.dl_products (
  id             uuid primary key default gen_random_uuid(),
  slug           text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  title          text not null check (length(trim(title)) > 0),
  artist_id      uuid not null references public.dl_artists (id) on delete restrict,
  description    text,
  -- Base price (the default size). Prices always come from here, never from the client.
  price_cents    integer not null check (price_cents > 0),
  -- [{ "id": "std", "name": "Standard", "dim": "5 × 7 in", "price_cents": 699 }, ...]
  sizes          jsonb not null check (public.dl_sizes_valid(sizes)),
  occasions      text[] not null default '{}',
  tones          text[] not null default '{}',
  recipients     text[] not null default '{}',
  cover_url      text,
  inside_url     text,
  photo_url      text,
  default_poem   text,
  poem_max_lines integer not null default 12 check (poem_max_lines between 1 and 40),
  active         boolean not null default true,
  sort_order     integer not null default 0,
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now()
);

comment on table public.dl_products is 'Dynasty Letters store: cards for sale. Public can read active rows only.';

create trigger dl_products_set_updated_at
  before update on public.dl_products
  for each row execute function public.dl_set_updated_at();

-- ---------------------------------------------------------------------------
-- Indexes
-- slug already has a unique index from its unique constraint (both tables).
-- ---------------------------------------------------------------------------

create index dl_products_active_sort_idx on public.dl_products (active, sort_order);
create index dl_products_artist_id_idx   on public.dl_products (artist_id);
create index dl_products_occasions_gin   on public.dl_products using gin (occasions);
create index dl_products_tones_gin       on public.dl_products using gin (tones);

-- ---------------------------------------------------------------------------
-- Row level security: public SELECT only. No insert / update / delete policies.
-- ---------------------------------------------------------------------------

alter table public.dl_artists  enable row level security;
alter table public.dl_products enable row level security;

create policy dl_artists_public_read
  on public.dl_artists
  for select
  to anon, authenticated
  using (true);

create policy dl_products_public_read
  on public.dl_products
  for select
  to anon, authenticated
  using (active);

-- Belt and braces: even without write policies, only allow SELECT at the grant level.
revoke all on table public.dl_artists, public.dl_products from anon, authenticated;
grant select on table public.dl_artists, public.dl_products to anon, authenticated;
