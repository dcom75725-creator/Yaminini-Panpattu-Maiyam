-- Replace YOUR_ADMIN_EMAIL everywhere with the administrator's Supabase Auth email before running.
-- Create that user in Supabase Dashboard > Authentication > Users.

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
    'community-photos',
    'community-photos',
    true,
    10485760,
    array['image/jpeg', 'image/png', 'image/webp', 'text/plain']
)
on conflict (id) do update
set public = excluded.public,
    file_size_limit = excluded.file_size_limit,
    allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Public can view community photos" on storage.objects;
create policy "Public can view community photos"
on storage.objects for select
to anon, authenticated
using (bucket_id = 'community-photos');

drop policy if exists "Admin can upload community photos" on storage.objects;
create policy "Admin can upload community photos"
on storage.objects for insert
to authenticated
with check (
    bucket_id = 'community-photos'
    and lower(auth.jwt() ->> 'email') = lower('YOUR_ADMIN_EMAIL')
);

drop policy if exists "Admin can update community photos" on storage.objects;
create policy "Admin can update community photos"
on storage.objects for update
to authenticated
using (
    bucket_id = 'community-photos'
    and lower(auth.jwt() ->> 'email') = lower('YOUR_ADMIN_EMAIL')
)
with check (
    bucket_id = 'community-photos'
    and lower(auth.jwt() ->> 'email') = lower('YOUR_ADMIN_EMAIL')
);

drop policy if exists "Admin can delete community photos" on storage.objects;
create policy "Admin can delete community photos"
on storage.objects for delete
to authenticated
using (
    bucket_id = 'community-photos'
    and lower(auth.jwt() ->> 'email') = lower('YOUR_ADMIN_EMAIL')
);
