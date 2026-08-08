-- Phase 2: atomic document numbering
create or replace function public.next_document_number(p_type public.document_type)
returns text
language plpgsql
security definer
set search_path = public
as $$
declare
  v_prefix text;
  v_num bigint;
begin
  update public.document_sequences
  set next_value = next_value + 1
  where doc_type = p_type
  returning prefix, next_value - 1 into v_prefix, v_num;

  if v_prefix is null then
    raise exception 'Unknown document type %', p_type;
  end if;

  return v_prefix || '-' || to_char(now(), 'YYYY') || '-' || lpad(v_num::text, 5, '0');
end;
$$;
