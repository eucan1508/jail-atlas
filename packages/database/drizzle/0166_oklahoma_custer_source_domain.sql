-- The Custer County Sheriff's Office moved its site to custercountysheriffok.gov; the old address
-- now answers every page with a permanent redirect to the same path there.
UPDATE "official_sources"
SET "source_url" = 'https://custercountysheriffok.gov/dmxConnect/api/Booking/Read.php',
    "official_institution_url" = 'https://custercountysheriffok.gov/',
    "relationship_evidence_url" = 'https://custercountysheriffok.gov/inmate-search'
WHERE "adapter_key" = 'custer-county-ok-current-roster'
  AND "source_url" = 'https://www.custercountysheriff.com/dmxConnect/api/Booking/Read.php';
--> statement-breakpoint
UPDATE "official_institutions"
SET "official_url" = 'https://custercountysheriffok.gov/'
WHERE "official_url" = 'https://www.custercountysheriff.com/';
