insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types) values('media','media',true,2097152,array['image/jpeg','image/png','image/webp']);
create policy media_admin on storage.objects for all using(bucket_id='media' and public.is_admin()) with check(bucket_id='media' and public.is_admin());
