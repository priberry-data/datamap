insert into storage.buckets (id, name, public) values ('avatars', 'avatars', true);
insert into storage.buckets (id, name, public) values ('kyc-documents', 'kyc-documents', false);
insert into storage.buckets (id, name, public) values ('invoices', 'invoices', false);

create policy "Users read their own KYC files" on storage.objects for select to authenticated
  using (bucket_id = 'kyc-documents' and (storage.foldername(name))[1] = (select auth.uid())::text);

create policy "Invoices are readable" on storage.objects for select
  using (bucket_id = 'invoices');
