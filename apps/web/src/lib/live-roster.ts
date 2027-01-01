import "server-only";

import {
  createDatabase,
  parseDatabaseEnvironment,
  sql,
  type Database,
  type DatabaseHandle
} from "@jail-atlas/database";
import { z } from "zod";
import { readEnvironment } from "./env";
import {
  decodeRosterCursor,
  encodeRosterCursor,
  InvalidCursorError,
  maximumRosterPageSize,
  normalizeRosterSearch
} from "./roster";
import { PublicRosterRecordSchema, RosterPageSchema, type RosterPage } from "./roster-contract";
import { explainCharge } from "./charge-decoder";
import {
  countyCoverageCatalog,
  type CountyCoverageBrief,
  type CoverageState
} from "./coverage-catalog";

// Keyed by "state/county" because county names repeat across states (Dallas County, IA and AR).
const liveAdapterKeys: Record<string, string> = {
  "iowa/dallas-county": "dallas-newworld-inmate-inquiry",
  "iowa/cedar-county": "cedar-county-iowa-current-roster",
  "iowa/black-hawk-county": "black-hawk-county-iowa-current-roster",
  "iowa/cerro-gordo-county": "cerro-gordo-county-iowa-current-roster",
  "minnesota/ramsey-county": "ramsey-county-mn-current-roster",
  "minnesota/stearns-county": "stearns-county-mn-current-roster",
  "minnesota/anoka-county": "anoka-county-mn-current-roster",
  "minnesota/mower-county": "mower-county-mn-current-roster",
  "minnesota/wright-county": "wright-county-mn-current-roster",
  "minnesota/carlton-county": "carlton-county-mn-current-roster",
  "minnesota/douglas-county": "douglas-county-mn-current-roster",
  "minnesota/st-louis-county": "st-louis-county-mn-current-roster",
  "minnesota/steele-county": "steele-county-mn-current-roster",
  "minnesota/crow-wing-county": "crow-wing-county-mn-current-roster",
  "minnesota/renville-county": "renville-county-mn-current-roster",
  "minnesota/otter-tail-county": "otter-tail-county-mn-current-roster",
  "minnesota/sherburne-county": "sherburne-county-mn-current-roster",
  "minnesota/kandiyohi-county": "kandiyohi-county-mn-current-roster",
  "minnesota/washington-county": "washington-county-mn-current-roster",
  "minnesota/dakota-county": "dakota-county-mn-current-roster",
  "minnesota/clay-county": "clay-county-mn-current-roster",
  "minnesota/winona-county": "winona-county-mn-current-roster",
  "minnesota/hennepin-county": "hennepin-county-mn-current-roster",
  "minnesota/nobles-county": "nobles-county-mn-current-roster",
  "minnesota/benton-county": "benton-county-mn-current-roster",
  "minnesota/freeborn-county": "freeborn-county-mn-current-roster",
  "minnesota/cottonwood-county": "cottonwood-county-mn-current-roster",
  "minnesota/redwood-county": "redwood-county-mn-current-roster",
  "minnesota/watonwan-county": "watonwan-county-mn-current-roster",
  "minnesota/clearwater-county": "clearwater-county-mn-current-roster",
  "minnesota/roseau-county": "roseau-county-mn-current-roster",
  "minnesota/hubbard-county": "hubbard-county-mn-current-roster",
  "minnesota/kanabec-county": "kanabec-county-mn-current-roster",
  "minnesota/meeker-county": "meeker-county-mn-current-roster",
  "minnesota/wilkin-county": "wilkin-county-mn-current-roster",
  "iowa/johnson-county": "johnson-county-iowa-current-roster",
  "iowa/polk-county": "polk-county-iowa-current-roster",
  "iowa/woodbury-county": "woodbury-county-iowa-current-roster",
  "iowa/clinton-county": "clinton-county-iowa-current-roster",
  "iowa/marshall-county": "marshall-county-iowa-current-roster",
  "iowa/wapello-county": "wapello-county-iowa-current-roster",
  "iowa/ida-county": "ida-county-ia-current-roster",
  "texas/milam-county": "milam-county-tx-current-roster",
  "texas/hutchinson-county": "hutchinson-county-tx-current-roster",
  "texas/kendall-county": "kendall-county-tx-current-roster",
  "texas/kleberg-county": "kleberg-county-tx-current-roster",
  "texas/burleson-county": "burleson-county-tx-current-roster",
  "texas/tom-green-county": "tom-green-county-tx-current-roster",
  "texas/angelina-county": "angelina-county-tx-current-roster",
  "texas/robertson-county": "robertson-county-tx-current-roster",
  "texas/upshur-county": "upshur-county-tx-current-roster",
  "texas/washington-county": "washington-county-tx-current-roster",
  "texas/jefferson-county": "jefferson-county-tx-current-roster",
  "texas/galveston-county": "galveston-county-tx-current-roster",
  "texas/potter-county": "potter-county-tx-current-roster",
  "arkansas/jefferson-county": "jefferson-county-ar-current-roster",
  "arkansas/logan-county": "logan-county-ar-current-roster",
  "arkansas/greene-county": "greene-county-ar-current-roster",
  "arkansas/cleburne-county": "cleburne-county-ar-current-roster",
  "arkansas/sharp-county": "sharp-county-ar-current-roster",
  "arkansas/stone-county": "stone-county-ar-current-roster",
  "arkansas/faulkner-county": "faulkner-county-ar-current-roster",
  "arkansas/hot-spring-county": "hot-spring-county-ar-current-roster",
  "arkansas/baxter-county": "baxter-county-ar-current-roster",
  "arkansas/st-francis-county": "st-francis-county-ar-current-roster",
  "arkansas/mississippi-county": "mississippi-county-ar-current-roster",
  "arkansas/randolph-county": "randolph-county-ar-current-roster",
  "arkansas/hempstead-county": "hempstead-county-ar-current-roster",
  "arkansas/izard-county": "izard-county-ar-current-roster",
  "arkansas/cross-county": "cross-county-ar-current-roster",
  "arkansas/carroll-county": "carroll-county-ar-current-roster",
  "arkansas/poinsett-county": "poinsett-county-ar-current-roster",
  "arkansas/lonoke-county": "lonoke-county-ar-current-roster",
  "arkansas/independence-county": "independence-county-ar-current-roster",
  "arkansas/dallas-county": "dallas-county-ar-current-roster",
  "arkansas/newton-county": "newton-county-ar-current-roster",
  "arkansas/searcy-county": "searcy-county-ar-current-roster",
  "arkansas/pulaski-county": "pulaski-county-ar-current-roster",
  "arkansas/sebastian-county": "sebastian-county-ar-current-roster",
  "oklahoma/wagoner-county": "wagoner-county-ok-current-roster",
  "oklahoma/lincoln-county": "lincoln-county-ok-current-roster",
  "oklahoma/pawnee-county": "pawnee-county-ok-current-roster",
  "oklahoma/seminole-county": "seminole-county-ok-current-roster",
  "oklahoma/carter-county": "carter-county-ok-current-roster",
  "oklahoma/canadian-county": "canadian-county-ok-current-roster",
  "oklahoma/sequoyah-county": "sequoyah-county-ok-current-roster",
  "oklahoma/muskogee-county": "muskogee-county-ok-current-roster",
  "oklahoma/ottawa-county": "ottawa-county-ok-current-roster",
  "oklahoma/love-county": "love-county-ok-current-roster",
  "oklahoma/greer-county": "greer-county-ok-current-roster",
  "oklahoma/major-county": "major-county-ok-current-roster",
  "oklahoma/jackson-county": "jackson-county-ok-current-roster",
  "oklahoma/custer-county": "custer-county-ok-current-roster",
  "oklahoma/craig-county": "craig-county-ok-current-roster",
  "oklahoma/noble-county": "noble-county-ok-current-roster",
  "oklahoma/washington-county": "washington-county-ok-current-roster",
  "missouri/crawford-county": "crawford-county-mo-current-roster",
  "missouri/camden-county": "camden-county-mo-current-roster",
  "missouri/polk-county": "polk-county-mo-current-roster",
  "missouri/benton-county": "benton-county-mo-current-roster",
  "missouri/stone-county": "stone-county-mo-current-roster",
  "missouri/lawrence-county": "lawrence-county-mo-current-roster",
  "missouri/lewis-county": "lewis-county-mo-current-roster",
  "missouri/morgan-county": "morgan-county-mo-current-roster",
  "missouri/andrew-county": "andrew-county-mo-current-roster",
  "missouri/callaway-county": "callaway-county-mo-current-roster",
  "missouri/saline-county": "saline-county-mo-current-roster",
  "missouri/cape-girardeau-county": "cape-girardeau-county-mo-current-roster",
  "missouri/caldwell-county": "caldwell-county-mo-current-roster",
  "kansas/bourbon-county": "bourbon-county-ks-current-roster",
  "kansas/coffey-county": "coffey-county-ks-current-roster",
  "kansas/atchison-county": "atchison-county-ks-current-roster",
  "kansas/leavenworth-county": "leavenworth-county-ks-current-roster",
  "kansas/jefferson-county": "jefferson-county-ks-current-roster",
  "kansas/woodson-county": "woodson-county-ks-current-roster",
  "kansas/cherokee-county": "cherokee-county-ks-current-roster",
  "kansas/labette-county": "labette-county-ks-current-roster",
  "kansas/jackson-county": "jackson-county-ks-current-roster",
  "kansas/brown-county": "brown-county-ks-current-roster",
  "kansas/nemaha-county": "nemaha-county-ks-current-roster",
  "alabama/franklin-county": "franklin-county-al-current-roster",
  "alabama/chilton-county": "chilton-county-al-current-roster",
  "alabama/st-clair-county": "st-clair-county-al-current-roster",
  "alabama/jackson-county": "jackson-county-al-current-roster",
  "alabama/marshall-county": "marshall-county-al-current-roster",
  "alabama/marion-county": "marion-county-al-current-roster",
  "alabama/dekalb-county": "dekalb-county-al-current-roster",
  "alabama/mobile-county": "mobile-county-al-current-roster",
  "alabama/elmore-county": "elmore-county-al-current-roster",
  "alabama/cherokee-county": "cherokee-county-al-current-roster",
  "alabama/colbert-county": "colbert-county-al-current-roster",
  "alabama/pickens-county": "pickens-county-al-current-roster",
  "florida/walton-county": "walton-county-fl-current-roster",
  "florida/flagler-county": "flagler-county-fl-current-roster",
  "georgia/cherokee-county": "cherokee-county-ga-current-roster",
  "georgia/douglas-county": "douglas-county-ga-current-roster",
  "georgia/athens-clarke-county": "athens-clarke-county-ga-current-roster",
  "georgia/houston-county": "houston-county-ga-current-roster",
  "georgia/catoosa-county": "catoosa-county-ga-current-roster",
  "georgia/toombs-county": "toombs-county-ga-current-roster",
  "south-carolina/anderson-county": "anderson-county-sc-current-roster",
  "south-carolina/pickens-county": "pickens-county-sc-current-roster",
  "south-carolina/oconee-county": "oconee-county-sc-current-roster",
  "south-carolina/laurens-county": "laurens-county-sc-current-roster",
  "south-carolina/union-county": "union-county-sc-current-roster",
  "south-carolina/colleton-county": "colleton-county-sc-current-roster",
  "ohio/clermont-county": "clermont-county-oh-current-roster",
  "ohio/licking-county": "licking-county-oh-current-roster",
  "ohio/lake-county": "lake-county-oh-current-roster",
  "ohio/tuscarawas-county": "tuscarawas-county-oh-current-roster",
  "ohio/knox-county": "knox-county-oh-current-roster",
  "ohio/ashland-county": "ashland-county-oh-current-roster",
  "ohio/paulding-county": "paulding-county-oh-current-roster",
  "illinois/menard-county": "menard-county-il-current-roster",
  "north-carolina/catawba-county": "catawba-county-nc-current-roster",
  "tennessee/fayette-county": "fayette-county-tn-current-roster",
  "kentucky/grayson-county": "grayson-county-ky-current-roster",
  "indiana/jefferson-county": "jefferson-county-in-current-roster",
  "indiana/wayne-county": "wayne-county-in-current-roster",
  "louisiana/st-charles-parish": "st-charles-parish-la-current-roster",
  "louisiana/st-john-the-baptist-parish": "st-john-the-baptist-parish-la-current-roster",
  "louisiana/iberville-parish": "iberville-parish-la-current-roster",
  "louisiana/assumption-parish": "assumption-parish-la-current-roster",
  "wisconsin/st-croix-county": "st-croix-county-wi-current-roster",
  "oklahoma/mayes-county": "mayes-county-ok-current-roster"
};

// Two refreshes a day per state. GitHub sometimes drops a scheduled run and starts the next one
// hours late (31 hours between runs on 2026-12-01/02), so 40 hours keeps a page up through one
// missed run without adding runs.
export const maximumSnapshotAgeMs = 40 * 60 * 60 * 1_000;
const SourceRowSchema = z.object({
  source_id: z.string().uuid(),
  state_code: z.string().length(2),
  source_url: z.string().url(),
  adapter_key: z.string(),
  snapshot_id: z.string().uuid(),
  captured_at: z.coerce.date(),
  record_count: z.coerce.number().int().nonnegative(),
  valid_empty_result: z.boolean(),
  stale: z.boolean(),
  expires_at: z.coerce.date().nullable()
});
export type LiveSource = {
  sourceId: string;
  state: CoverageState;
  sourceUrl: string;
  snapshotId: string;
  capturedAt: Date;
  recordCount: number;
};
type BookingRow = {
  record_key: string;
  display_name: string;
  booking_identifier_value: string | null;
  source_identifies_as_booking_identifier: boolean;
  booked_at: Date | string | null;
  source_order: number;
  charges: Array<{
    description: string;
    sourceLabel: string | null;
    statuteCode: string | null;
  }>;
};

export class RosterUnavailableError extends Error {}
let databaseHandle: DatabaseHandle | undefined;

function getDatabase() {
  databaseHandle ??= createDatabase(
    parseDatabaseEnvironment({
      DATABASE_URL: readEnvironment().DATABASE_URL,
      DATABASE_POOL_MAX: "2"
    })
  );
  return databaseHandle.db;
}

/**
 * An approved county is "live" while its latest snapshot is fresh and "paused" once that snapshot
 * is too old to show. A paused county keeps its page and guide but never shows the old roster.
 * "unavailable" means the database could not be reached at all (an outage or a plan quota): the
 * page keeps its guide and says the roster is temporarily unavailable.
 */
export type CountyRosterStatus =
  | { kind: "live"; source: LiveSource }
  | { kind: "paused"; lastCapturedAt: Date }
  | { kind: "unavailable" };

async function readSource(
  db: Pick<Database, "execute">,
  selector: { sourceId: string } | { adapterKey: string }
): Promise<LiveSource | null> {
  const status = await readSourceStatus(db, selector);
  return status?.kind === "live" ? status.source : null;
}

async function readSourceStatus(
  db: Pick<Database, "execute">,
  selector: { sourceId: string } | { adapterKey: string }
): Promise<CountyRosterStatus | null> {
  const result = await db.execute(sql`
    SELECT os.id AS source_id, st.code AS state_code, os.source_url, os.adapter_key,
      latest.id AS snapshot_id, latest.captured_at, latest.record_count,
      latest.valid_empty_result, latest.stale, latest.expires_at
    FROM official_sources os
    JOIN official_institutions oi ON oi.id = os.official_institution_id
    JOIN counties co ON co.id = oi.county_id
    JOIN states st ON st.id = co.state_id
    JOIN LATERAL (
      SELECT cs.*
      FROM custody_snapshots cs
      JOIN ingest_runs ir ON ir.id = cs.ingest_run_id
      WHERE cs.source_id = os.id AND cs.custody_scope = 'current_custody'
        AND ir.outcome IN ('succeeded_with_records', 'succeeded_empty')
      ORDER BY cs.captured_at DESC, cs.id DESC
      LIMIT 1
    ) latest ON true
    WHERE ${"sourceId" in selector ? sql`os.id = ${selector.sourceId}` : sql`os.adapter_key = ${selector.adapterKey}`}
      AND os.source_status IN ('healthy', 'valid_empty')
      AND os.publication_approved = true
      AND oi.active = true
      AND co.publication_status = 'published'
      AND st.publication_status = 'published'
      -- Keep in step with stateByCode below; a state missing here never shows any county page.
      AND st.code IN ('IA', 'MN', 'TX', 'AR', 'OK', 'MO', 'KS', 'AL', 'FL', 'GA', 'SC', 'OH', 'IL', 'NC', 'TN', 'KY', 'IN', 'LA', 'WI')
      AND EXISTS (
        SELECT 1 FROM source_adapters sa
        WHERE sa.source_id = os.id AND sa.adapter_key = os.adapter_key
          AND sa.parser_version = os.parser_version AND sa.enabled = true
      )
    LIMIT 1
  `);
  if (!result.rows[0]) return null;
  const row = SourceRowSchema.parse(result.rows[0]);
  const stateByCode = {
    IA: "iowa",
    MN: "minnesota",
    TX: "texas",
    AR: "arkansas",
    OK: "oklahoma",
    MO: "missouri",
    KS: "kansas",
    AL: "alabama",
    FL: "florida",
    GA: "georgia",
    SC: "south-carolina",
    OH: "ohio",
    IL: "illinois",
    NC: "north-carolina",
    TN: "tennessee",
    KY: "kentucky",
    IN: "indiana",
    LA: "louisiana",
    WI: "wisconsin"
  } as const;
  const expectedState = stateByCode[row.state_code as keyof typeof stateByCode];
  const entry = countyCoverageCatalog.find(
    (county) =>
      county.state === expectedState &&
      liveAdapterKeys[`${county.state}/${county.slug}`] === row.adapter_key
  );
  if (
    !entry ||
    entry.officialSourceUrl !== row.source_url ||
    (row.record_count === 0) !== row.valid_empty_result
  )
    return null;
  const age = Date.now() - row.captured_at.getTime();
  if (
    row.stale ||
    age < 0 ||
    age > maximumSnapshotAgeMs ||
    (row.expires_at !== null && row.expires_at.getTime() <= Date.now())
  )
    return { kind: "paused", lastCapturedAt: row.captured_at };
  return {
    kind: "live",
    source: {
      sourceId: row.source_id,
      state: entry.state,
      sourceUrl: row.source_url,
      snapshotId: row.snapshot_id,
      capturedAt: row.captured_at,
      recordCount: row.record_count
    }
  };
}

export async function getLiveCountySource(entry: CountyCoverageBrief): Promise<LiveSource | null> {
  const status = await getCountyRosterStatus(entry);
  return status?.kind === "live" ? status.source : null;
}

export async function getCountyRosterStatus(
  entry: CountyCoverageBrief
): Promise<CountyRosterStatus | null> {
  if (readEnvironment().DATA_MODE !== "official" || !process.env.DATABASE_URL) return null;
  const adapterKey = liveAdapterKeys[`${entry.state}/${entry.slug}`];
  if (!adapterKey) return null;
  try {
    return await readSourceStatus(getDatabase(), { adapterKey });
  } catch {
    return { kind: "unavailable" };
  }
}

/** Whether a county page is backed by an approved live source (see liveAdapterKeys). */
export function hasLiveAdapter(entry: CountyCoverageBrief): boolean {
  return `${entry.state}/${entry.slug}` in liveAdapterKeys;
}

export async function getLiveRosterPage({
  sourceId,
  cursor,
  snapshotId,
  limit = maximumRosterPageSize,
  search
}: {
  sourceId: string;
  cursor?: string;
  snapshotId?: string;
  limit?: number;
  search?: string;
}): Promise<RosterPage> {
  if (!z.string().uuid().safeParse(sourceId).success) throw new RosterUnavailableError();
  if (!Number.isInteger(limit) || limit < 1 || limit > maximumRosterPageSize) {
    throw new RangeError("Roster page size is outside the allowed range.");
  }
  const normalizedSearch = normalizeRosterSearch(search);
  const after = cursor ? decodeRosterCursor(cursor, sourceId) : null;
  if (after && (after.search ?? "") !== normalizedSearch) throw new InvalidCursorError();
  return getDatabase().transaction(
    async (tx) => {
      const source = await readSource(tx, { sourceId });
      if (!source) throw new RosterUnavailableError();
      if (
        (after && after.snapshotId !== source.snapshotId) ||
        (snapshotId && snapshotId !== source.snapshotId)
      )
        throw new InvalidCursorError();
      const searchFilter = normalizedSearch
        ? sql`strpos(lower(p.display_name), lower(${normalizedSearch})) > 0`
        : sql`true`;
      const matchedCount = normalizedSearch
        ? await tx.execute<{ matched_count: number }>(sql`
            SELECT COUNT(*)::int AS matched_count
            FROM bookings b
            JOIN person_display_records p
              ON p.id = b.person_display_record_id AND p.snapshot_id = b.snapshot_id
            WHERE b.snapshot_id = ${source.snapshotId}
              AND b.custody_scope = 'current_custody' AND b.released_at IS NULL
              AND ${searchFilter}
          `)
        : null;
      const result = await tx.execute<BookingRow>(sql`
      SELECT b.id AS record_key, p.display_name, b.booking_identifier_value,
        b.source_identifies_as_booking_identifier, b.booked_at, b.source_order,
        COALESCE(
          jsonb_agg(jsonb_build_object(
            'description', ch.description, 'sourceLabel', ch.source_label,
            'statuteCode', ch.statute_code
          ) ORDER BY ch.sequence) FILTER (WHERE ch.id IS NOT NULL), '[]'::jsonb
        ) AS charges
      FROM bookings b
      JOIN person_display_records p
        ON p.id = b.person_display_record_id AND p.snapshot_id = b.snapshot_id
      LEFT JOIN charges ch ON ch.booking_id = b.id
      WHERE b.snapshot_id = ${source.snapshotId}
        AND b.custody_scope = 'current_custody' AND b.released_at IS NULL
        AND ${
          after
            ? sql`(b.source_order, b.id) > (${after.afterSourceOrder}, ${after.afterId}::uuid)`
            : sql`true`
        }
        AND ${searchFilter}
      GROUP BY b.id, p.display_name
      ORDER BY b.source_order ASC, b.id ASC
      LIMIT ${limit + 1}
    `);
      if (!normalizedSearch && source.recordCount > 0 && result.rows.length === 0) {
        throw new RosterUnavailableError();
      }
      const endOfResults = result.rows.length <= limit;
      const rows = result.rows.slice(0, limit);
      const records = rows.map((row) =>
        PublicRosterRecordSchema.parse({
          bookedAtLabel: row.booked_at
            ? new Intl.DateTimeFormat(readEnvironment().DEFAULT_LOCALE, {
                dateStyle: "medium",
                timeStyle: "short",
                timeZone: "America/Chicago"
              }).format(new Date(row.booked_at))
            : "Not published",
          bookingIdentifier: row.source_identifies_as_booking_identifier
            ? row.booking_identifier_value
            : null,
          charges: row.charges.map((charge) => ({
            ...charge,
            notes: explainCharge(source.state, charge.description, charge.statuteCode)
          })),
          displayName: row.display_name,
          recordKey: row.record_key,
          sourceOrder: row.source_order
        })
      );
      const last = rows.at(-1);
      return RosterPageSchema.parse({
        endOfResults,
        nextCursor:
          last && !endOfResults
            ? encodeRosterCursor({
                version: 1,
                sourceId,
                snapshotId: source.snapshotId,
                ...(normalizedSearch ? { search: normalizedSearch } : {}),
                afterSourceOrder: last.source_order,
                afterId: last.record_key
              })
            : null,
        records,
        total: normalizedSearch
          ? Number(matchedCount?.rows[0]?.matched_count ?? 0)
          : source.recordCount
      });
    },
    { isolationLevel: "repeatable read", accessMode: "read only" }
  );
}
