create extension if not exists pgcrypto;
create table public.cars(
  id uuid primary key default gen_random_uuid(),
  name text not null check(length(trim(name)) between 1 and 120),
  slug text not null unique check(slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  year integer check(year between 1886 and 2200),
  description text,
  cover_image_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create table public.car_images(
  id uuid primary key default gen_random_uuid(),
  car_id uuid not null references public.cars(id) on delete cascade,
  image_url text not null,
  storage_path text not null unique,
  alt_text text,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);
create index cars_created_idx on public.cars(created_at desc);
create index car_images_car_order_idx on public.car_images(car_id,sort_order,created_at);
create function public.touch_updated_at() returns trigger language plpgsql set search_path=public as $$begin new.updated_at=now();return new;end$$;
create trigger cars_touch_updated_at before update on public.cars for each row execute function public.touch_updated_at();
alter table public.cars enable row level security;
alter table public.car_images enable row level security;
create policy cars_public_read on public.cars for select to anon,authenticated using(true);
create policy images_public_read on public.car_images for select to anon,authenticated using(exists(select 1 from public.cars c where c.id=car_id));
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types) values('car-gallery','car-gallery',false,15728640,array['image/jpeg','image/png','image/webp','image/avif']) on conflict(id) do nothing;
create policy gallery_public_read on storage.objects for select to anon,authenticated using(bucket_id='car-gallery' and exists(select 1 from public.cars c where c.id::text=(storage.foldername(name))[1]));
