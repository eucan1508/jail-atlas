-- Provision Tuscarawas County, Ohio's official jail report without enabling publication.
DO $$
DECLARE
  v_state_id uuid;
  v_county_id uuid;
  v_institution_id uuid;
  v_source_id uuid;
BEGIN
  SELECT "id" INTO v_state_id FROM "states" WHERE "code" = 'OH';
  IF v_state_id IS NULL THEN
    INSERT INTO "states" ("code", "name", "slug", "default_locale", "publication_status")
    VALUES ('OH', 'Ohio', 'ohio', 'en-US', 'draft')
    RETURNING "id" INTO v_state_id;
  END IF;

  INSERT INTO "counties" ("state_id", "name", "slug", "seat_city", "canonical_path", "publication_status")
  VALUES (v_state_id, 'Tuscarawas County', 'tuscarawas', 'New Philadelphia', '/oh/tuscarawas', 'draft')
  ON CONFLICT ("state_id", "slug") DO UPDATE SET "name" = EXCLUDED."name", "seat_city" = EXCLUDED."seat_city"
  RETURNING "id" INTO v_county_id;

  SELECT "id" INTO v_institution_id
  FROM "official_institutions"
  WHERE "county_id" = v_county_id
    AND "official_url" = 'https://www.co.tuscarawas.oh.us/government/sheriff/'
  ORDER BY "created_at" LIMIT 1;
  IF v_institution_id IS NULL THEN
    INSERT INTO "official_institutions" ("county_id", "name", "kind", "official_url", "verified_at")
    VALUES (
      v_county_id,
      'Tuscarawas County Sheriff''s Office',
      'sheriff',
      'https://www.co.tuscarawas.oh.us/government/sheriff/',
      now()
    )
    RETURNING "id" INTO v_institution_id;
  END IF;

  INSERT INTO "facilities" ("county_id", "official_institution_id", "name", "jurisdiction_label", "city", "timezone")
  SELECT v_county_id, v_institution_id, 'Tuscarawas County Jail', 'Tuscarawas County, Ohio', 'New Philadelphia', 'America/New_York'
  WHERE NOT EXISTS (
    SELECT 1 FROM "facilities"
    WHERE "official_institution_id" = v_institution_id AND "name" = 'Tuscarawas County Jail'
  );

  INSERT INTO "official_sources" (
    "official_institution_id", "source_url", "source_type", "official_institution_url",
    "relationship_evidence_url", "evidence_description", "parser_version", "source_status",
    "custody_data_scope", "retention_scope", "adapter_key", "publication_approved"
  )
  VALUES (
    v_institution_id,
    'https://cms3.revize.com/revize/tuscarawas/_assets_/files/Current_Inmates_list_for_TCSO_Website.pdf',
    'official_county',
    'https://www.co.tuscarawas.oh.us/government/sheriff/',
    'https://www.co.tuscarawas.oh.us/government/sheriff/jail_roster.php',
    'The Sheriff''s Jail Roster page on the county site embeds this Current Inmates PDF, which the county site serves from its content host. The adapter refuses a report printed more than two days ago, checks every page number and the report''s own record count, keeps each person''s name and every hold reason with its Revised Code section, and excludes booking times, sex, height, birth dates, and ages.',
    '1.0.0', 'verification_pending', ARRAY['current_custody']::custody_data_scope[],
    '{"kind":"current_only","description":"Retain only entries present on the official current inmate roster."}'::jsonb,
    'tuscarawas-county-oh-current-roster', false
  )
  ON CONFLICT ("source_url") DO NOTHING
  RETURNING "id" INTO v_source_id;
  IF v_source_id IS NULL THEN
    SELECT "id" INTO v_source_id FROM "official_sources"
    WHERE "source_url" = 'https://cms3.revize.com/revize/tuscarawas/_assets_/files/Current_Inmates_list_for_TCSO_Website.pdf';
  END IF;

  INSERT INTO "source_adapters" ("source_id", "adapter_key", "adapter_version", "parser_version", "enabled")
  VALUES (v_source_id, 'tuscarawas-county-oh-current-roster', '1.0.0', '1.0.0', false)
  ON CONFLICT ("source_id", "adapter_version") DO NOTHING;
END $$;
