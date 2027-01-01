import { randomUUID } from "node:crypto";
import { readFile } from "node:fs/promises";

import {
  createDatabase,
  custodySnapshots,
  facilities,
  officialSources,
  parseDatabaseEnvironment,
  sourceAdapters,
  persistIngestFailure,
  persistNormalizedSnapshot
} from "@jail-atlas/database";
import { OfficialSourceSchema, type OfficialSource } from "@jail-atlas/domain";
import {
  ANOKA_COUNTY_ADAPTER_KEY,
  arkansasRosterSite,
  texasRosterSite,
  missouriRosterSite,
  kansasRosterSite,
  iowaRosterSite,
  alabamaRosterSite,
  oklahomaRosterSite,
  toolsetJailRoster,
  createToolsetJailRosterAdapter,
  proPhoenixLocator,
  createProPhoenixLocatorAdapter,
  myr2mRosterSite,
  createMyr2mRosterAdapter,
  createSheriffRosterSiteAdapter,
  CARLTON_COUNTY_ADAPTER_KEY,
  createCarltonCountySourceAdapter,
  createAnokaCountySourceAdapter,
  BLACK_HAWK_COUNTY_ADAPTER_KEY,
  CEDAR_COUNTY_ADAPTER_KEY,
  DALLAS_COUNTY_ADAPTER_KEY,
  SEBASTIAN_COUNTY_AR_ADAPTER_KEY,
  createCrowWingCountySourceAdapter,
  CROW_WING_COUNTY_ADAPTER_KEY,
  createRenvilleCountySourceAdapter,
  RENVILLE_COUNTY_ADAPTER_KEY,
  createOtterTailCountySourceAdapter,
  OTTER_TAIL_COUNTY_ADAPTER_KEY,
  createSherburneCountySourceAdapter,
  SHERBURNE_COUNTY_ADAPTER_KEY,
  createKandiyohiCountySourceAdapter,
  createWashingtonCountyMnSourceAdapter,
  createDakotaCountySourceAdapter,
  createClayCountySourceAdapter,
  CLAY_COUNTY_ADAPTER_KEY,
  createWinonaCountySourceAdapter,
  WINONA_COUNTY_ADAPTER_KEY,
  createFreebornCountySourceAdapter,
  FREEBORN_COUNTY_ADAPTER_KEY,
  createJailRosterReportAdapter,
  jailRosterReport,
  createNoblesCountySourceAdapter,
  NOBLES_COUNTY_ADAPTER_KEY,
  createRoseauCountySourceAdapter,
  ROSEAU_COUNTY_ADAPTER_KEY,
  createMeekerCountySourceAdapter,
  MEEKER_COUNTY_ADAPTER_KEY,
  createJeffersonCountyTxSourceAdapter,
  JEFFERSON_COUNTY_TX_ADAPTER_KEY,
  MOBILE_COUNTY_AL_ADAPTER_KEY,
  CHEROKEE_COUNTY_GA_ADAPTER_KEY,
  CATAWBA_COUNTY_NC_ADAPTER_KEY,
  GRAYSON_COUNTY_KY_ADAPTER_KEY,
  DUNN_COUNTY_WI_ADAPTER_KEY,
  CLERMONT_COUNTY_OH_ADAPTER_KEY,
  LICKING_COUNTY_OH_ADAPTER_KEY,
  LAKE_COUNTY_OH_ADAPTER_KEY,
  TUSCARAWAS_COUNTY_OH_ADAPTER_KEY,
  KNOX_COUNTY_OH_ADAPTER_KEY,
  ATHENS_CLARKE_COUNTY_GA_ADAPTER_KEY,
  GALVESTON_COUNTY_TX_ADAPTER_KEY,
  POTTER_COUNTY_TX_ADAPTER_KEY,
  createPulaskiCountyArSourceAdapter,
  PULASKI_COUNTY_AR_ADAPTER_KEY,
  createWilkinCountySourceAdapter,
  WILKIN_COUNTY_ADAPTER_KEY,
  createBentonCountySourceAdapter,
  BENTON_COUNTY_ADAPTER_KEY,
  createHennepinCountySourceAdapter,
  HENNEPIN_COUNTY_ADAPTER_KEY,
  createPolkCountySourceAdapter,
  POLK_COUNTY_ADAPTER_KEY,
  createWoodburyCountySourceAdapter,
  WOODBURY_COUNTY_ADAPTER_KEY,
  createJailPortalAdapter,
  jailPortal,
  ANDERSON_COUNTY_SC_JAIL_PORTAL,
  jailPortalPaths,
  jailPortalSourceUrl,
  DAKOTA_COUNTY_ADAPTER_KEY,
  WASHINGTON_COUNTY_MN_ADAPTER_KEY,
  KANDIYOHI_COUNTY_ADAPTER_KEY,
  createJohnsonCountySourceAdapter,
  JOHNSON_COUNTY_ADAPTER_KEY,
  createSteeleCountySourceAdapter,
  STEELE_COUNTY_ADAPTER_KEY,
  createCerroGordoCountySourceAdapter,
  createWagonerCountySourceAdapter,
  createLincolnCountyOkSourceAdapter,
  LINCOLN_COUNTY_OK_ADAPTER_KEY,
  createPawneeCountySourceAdapter,
  PAWNEE_COUNTY_ADAPTER_KEY,
  createSeminoleCountySourceAdapter,
  SEMINOLE_COUNTY_ADAPTER_KEY,
  createCarterCountySourceAdapter,
  CARTER_COUNTY_ADAPTER_KEY,
  createCanadianCountySourceAdapter,
  CANADIAN_COUNTY_ADAPTER_KEY,
  createSequoyahCountySourceAdapter,
  SEQUOYAH_COUNTY_ADAPTER_KEY,
  createMuskogeeCountySourceAdapter,
  MUSKOGEE_COUNTY_ADAPTER_KEY,
  createOttawaCountySourceAdapter,
  OTTAWA_COUNTY_ADAPTER_KEY,
  createLoveCountySourceAdapter,
  LOVE_COUNTY_ADAPTER_KEY,
  createGreerCountySourceAdapter,
  GREER_COUNTY_ADAPTER_KEY,
  createMajorCountySourceAdapter,
  MAJOR_COUNTY_ADAPTER_KEY,
  createJacksonCountySourceAdapter,
  JACKSON_COUNTY_ADAPTER_KEY,
  createCusterCountySourceAdapter,
  CUSTER_COUNTY_ADAPTER_KEY,
  createCraigCountySourceAdapter,
  CRAIG_COUNTY_ADAPTER_KEY,
  createNobleCountySourceAdapter,
  NOBLE_COUNTY_ADAPTER_KEY,
  createWashingtonCountyOkSourceAdapter,
  WASHINGTON_COUNTY_OK_ADAPTER_KEY,
  createClearwaterCountySourceAdapter,
  CLEARWATER_COUNTY_ADAPTER_KEY,
  WAGONER_COUNTY_ADAPTER_KEY,
  CERRO_GORDO_COUNTY_ADAPTER_KEY,
  createStLouisCountySourceAdapter,
  ST_LOUIS_COUNTY_ADAPTER_KEY,
  createDouglasCountySourceAdapter,
  DOUGLAS_COUNTY_ADAPTER_KEY,
  createDallasCountySourceAdapter,
  createMobileCountySourceAdapter,
  createCherokeeCountyGaSourceAdapter,
  createCatawbaCountyNcSourceAdapter,
  createGraysonCountyKySourceAdapter,
  createDunnCountyWiSourceAdapter,
  createClermontCountyOhSourceAdapter,
  createLickingCountyOhSourceAdapter,
  createLakeCountyOhSourceAdapter,
  createTuscarawasCountyOhSourceAdapter,
  createKnoxCountyOhSourceAdapter,
  createAthensClarkeCountyGaSourceAdapter,
  createGalvestonCountyTxSourceAdapter,
  createPotterCountyTxSourceAdapter,
  createSebastianCountySourceAdapter,
  createNewWorldInquiryAdapter,
  newWorldInquirySite,
  createHutchinsonCountySourceAdapter,
  HUTCHINSON_COUNTY_ADAPTER_KEY,
  createKendallCountySourceAdapter,
  KENDALL_COUNTY_ADAPTER_KEY,
  createKlebergCountySourceAdapter,
  KLEBERG_COUNTY_ADAPTER_KEY,
  createAngelinaCountySourceAdapter,
  ANGELINA_COUNTY_ADAPTER_KEY,
  createIowaCurrentRosterAdapter,
  createMilamCountySourceAdapter,
  MILAM_COUNTY_ADAPTER_KEY,
  createMowerCountySourceAdapter,
  MOWER_COUNTY_ADAPTER_KEY,
  createWrightCountySourceAdapter,
  WRIGHT_COUNTY_ADAPTER_KEY,
  RAMSEY_COUNTY_ADAPTER_KEY,
  createRamseyCountySourceAdapter,
  STEARNS_COUNTY_ADAPTER_KEY,
  createStearnsCountySourceAdapter,
  runSourceAdapter,
  type AdapterContext,
  type AdapterExecutionResult,
  type AnySourceAdapter,
  type SourceHealth
} from "@jail-atlas/source-adapters";
import { and, desc, eq } from "drizzle-orm";

import type { WorkerConfig } from "./config.ts";
import { createConnectionBoundSourceFetch } from "./secure-source-fetch.ts";
import type { StructuredLogger } from "./logger.ts";

export interface LiveJobDependencies {
  readonly logger: StructuredLogger;
  readonly now?: () => Date;
  readonly createId?: () => string;
  readonly dryRun?: boolean;
}

export interface LiveJobExecution {
  readonly source: OfficialSource;
  readonly adapterKey: string;
  readonly health: SourceHealth;
  readonly result: AdapterExecutionResult;
  readonly persisted: boolean;
}

function sourceFromRow(row: typeof officialSources.$inferSelect): OfficialSource {
  return OfficialSourceSchema.parse({
    id: row.id,
    officialInstitutionId: row.officialInstitutionId,
    sourceUrl: row.sourceUrl,
    sourceType: row.sourceType,
    officialInstitutionUrl: row.officialInstitutionUrl,
    relationshipEvidenceUrl: row.relationshipEvidenceUrl,
    evidenceDescription: row.evidenceDescription,
    verifiedAt: row.verifiedAt?.toISOString() ?? null,
    lastCheckedAt: row.lastCheckedAt?.toISOString() ?? null,
    lastSuccessAt: row.lastSuccessAt?.toISOString() ?? null,
    lastError: row.lastError,
    parserVersion: row.parserVersion,
    sourceStatus: row.sourceStatus,
    custodyDataScope: row.custodyDataScope,
    retentionScope: row.retentionScope,
    adapterKey: row.adapterKey,
    publicationApproved: row.publicationApproved
  });
}

export function createLiveSourceAdapter(
  source: OfficialSource,
  facilityId: string,
  config: WorkerConfig,
  createId: () => string
): AnySourceAdapter {
  const sourceUrl = new URL(source.sourceUrl);
  // The transport already enforces path-segment boundaries. Keep the exact list
  // path so sources without a trailing slash can fetch their list and details.
  const rosterSite =
    arkansasRosterSite(source.adapterKey) ??
    texasRosterSite(source.adapterKey) ??
    missouriRosterSite(source.adapterKey) ??
    kansasRosterSite(source.adapterKey) ??
    iowaRosterSite(source.adapterKey) ??
    alabamaRosterSite(source.adapterKey) ??
    oklahomaRosterSite(source.adapterKey);
  const myr2mSite = myr2mRosterSite(source.adapterKey);
  const rosterReport = jailRosterReport(source.adapterKey);
  const portal = jailPortal(source.adapterKey);
  const toolsetRoster = toolsetJailRoster(source.adapterKey);
  const locator = proPhoenixLocator(source.adapterKey);
  // Path-style rosters page as ".../booking_time=desc/2"; allow the current-roster folder only.
  const allowedPathPrefixes =
    source.adapterKey === RAMSEY_COUNTY_ADAPTER_KEY
      ? ["/resource"]
      : source.adapterKey === SHERBURNE_COUNTY_ADAPTER_KEY
        ? ["/InmateLocatorAPI/api/Inmates"]
        : source.adapterKey === JOHNSON_COUNTY_ADAPTER_KEY
          ? ["/Sheriff/jailroster"]
          : source.adapterKey === POLK_COUNTY_ADAPTER_KEY
            ? // The current list and each person's detail page share the /Inmates folder.
              ["/Inmates"]
            : source.adapterKey === FREEBORN_COUNTY_ADAPTER_KEY
              ? // The Jail Roster page links the day's list, uploaded under /DocumentCenter/View.
                ["/438/Jail-Roster", "/DocumentCenter/View"]
              : source.adapterKey === BENTON_COUNTY_ADAPTER_KEY ||
                  source.adapterKey === PULASKI_COUNTY_AR_ADAPTER_KEY
                ? // The instance lookup and the inmate list share the /instances path.
                  ["/instances"]
                : source.adapterKey === HENNEPIN_COUNTY_ADAPTER_KEY
                  ? // The in-custody search and each person's detail share the JailRoster path; the
                    // roster site's config.json carries the API key.
                    ["/hcso-public-services-api/v1/JailRoster", "/config.json"]
                  : source.adapterKey === GALVESTON_COUNTY_TX_ADAPTER_KEY
                    ? // The Inmate Inquiry page and the handler its grid posts to.
                      ["/jailinmates.aspx", "/jqHandler.ashx"]
                    : source.adapterKey === LAKE_COUNTY_OH_ADAPTER_KEY
                      ? // The report folder listing and the day's PDF inside it.
                        ["/JailRoster/JailRosterFiles"]
                      : source.adapterKey === ANGELINA_COUNTY_ADAPTER_KEY
                        ? // The list is /injail/ and each detail page /injail/inmate/.
                          ["/injail"]
                        : source.adapterKey === WAGONER_COUNTY_ADAPTER_KEY ||
                            source.adapterKey === LINCOLN_COUNTY_OK_ADAPTER_KEY ||
                            source.adapterKey === PAWNEE_COUNTY_ADAPTER_KEY ||
                            source.adapterKey === SEMINOLE_COUNTY_ADAPTER_KEY ||
                            source.adapterKey === CARTER_COUNTY_ADAPTER_KEY ||
                            source.adapterKey === CANADIAN_COUNTY_ADAPTER_KEY ||
                            source.adapterKey === SEQUOYAH_COUNTY_ADAPTER_KEY ||
                            source.adapterKey === MUSKOGEE_COUNTY_ADAPTER_KEY ||
                            source.adapterKey === OTTAWA_COUNTY_ADAPTER_KEY ||
                            source.adapterKey === LOVE_COUNTY_ADAPTER_KEY ||
                            source.adapterKey === GREER_COUNTY_ADAPTER_KEY ||
                            source.adapterKey === MAJOR_COUNTY_ADAPTER_KEY ||
                            source.adapterKey === JACKSON_COUNTY_ADAPTER_KEY ||
                            source.adapterKey === CUSTER_COUNTY_ADAPTER_KEY ||
                            source.adapterKey === CRAIG_COUNTY_ADAPTER_KEY ||
                            source.adapterKey === NOBLE_COUNTY_ADAPTER_KEY ||
                            source.adapterKey === WASHINGTON_COUNTY_OK_ADAPTER_KEY
                          ? ["/dmxConnect/api/Booking"]
                          : source.adapterKey === DUNN_COUNTY_WI_ADAPTER_KEY
                            ? // The county's listing page and the day's PDF in its uploads folder.
                              [
                                "/index.asp",
                                "/vertical/sites/%7B97C2FC1A-69D7-4F5C-BA23-79B5C833BED5%7D/uploads"
                              ]
                            : source.adapterKey === GRAYSON_COUNTY_KY_ADAPTER_KEY
                              ? // The listing app's two data files.
                                ["/graysonky/data"]
                              : portal
                                ? // The portal is opened (its session token or setup), then takes the
                                  // custody list query as a JSON post.
                                  jailPortalPaths(portal)
                                : rosterSite?.layout === "inmate-roster-path"
                                  ? // Roster pages, plus the profile pages that list every charge when a
                                    // card cuts its list short ("+ 2 more charges").
                                    ["/inmate-roster"]
                                  : [sourceUrl.pathname];
  // Adapter ID factories receive record kind/key arguments; randomUUID accepts
  // an options object instead. Do not forward adapter arguments to this factory.
  const createAdapterId = () => createId();
  const fetch = createConnectionBoundSourceFetch({
    allowlist: config.sourceHostAllowlist,
    allowedPathPrefixes,
    userAgent: "JailAtlas/1.0 (+official-source-ingest)",
    // The Athens-Clarke County listing server takes about 50 seconds to build its page, and the
    // Anderson County, SC portal list (about 525 people with a photo each) sometimes takes more
    // than the 15-second default. The Lake County, OH daily report is a PDF of about 20 MB. The
    // Mobile County, AL report takes about 7 seconds and sometimes passes 15 at busy hours.
    ...(source.adapterKey === ATHENS_CLARKE_COUNTY_GA_ADAPTER_KEY ||
    source.adapterKey === MOBILE_COUNTY_AL_ADAPTER_KEY ||
    source.adapterKey === ANDERSON_COUNTY_SC_JAIL_PORTAL.adapterKey ||
    source.adapterKey === LAKE_COUNTY_OH_ADAPTER_KEY
      ? { timeoutMs: 60_000 }
      : {}),
    // myr2m rosters page through ASP.NET form posts back to the roster's own path, the
    // Woodbury County search posts its "All" rows request the same way, and a ProPhoenix
    // locator posts back to itself to select each person's row.
    // The Galveston County inquiry grid posts its "All rows" list request as a form too.
    ...(myr2mSite ||
    locator ||
    source.adapterKey === WOODBURY_COUNTY_ADAPTER_KEY ||
    source.adapterKey === GALVESTON_COUNTY_TX_ADAPTER_KEY
      ? { allowFormPost: true }
      : {}),
    // The Hennepin County roster API takes its in-custody search as a small JSON post.
    ...(source.adapterKey === HENNEPIN_COUNTY_ADAPTER_KEY ? { allowJsonPost: true } : {}),
    // Jail portals take the custody list query as a JSON post; the newer ones guard it with a
    // session-bound CSRF token.
    ...(portal ? { allowJsonPost: true } : {}),
    ...(portal?.sessionToken
      ? {
          sessionCsrf: {
            cookieName: "XSRF-TOKEN",
            headerName: "X-CSRF-TOKEN",
            referer: jailPortalSourceUrl(portal)
          }
        }
      : {}),
    // The St. Louis County report is a ~50-page PDF of about 3 MB, the Cerro Gordo County
    // report grows by about 7 KB per person, the Otter Tail County and Freeborn County
    // lists carry a ~30 KB photo per person, and the Roseau County list runs about 200 KB per
    // printed page, and a jail portal list carries a ~4 KB photo per person (Terrebonne Parish's
    // list passed 3 MB); every other source stays at the 1 MB default. The Lake County, OH daily
    // report carries a photo of each person and runs about 20 MB for 360 people.
    ...(source.adapterKey === LAKE_COUNTY_OH_ADAPTER_KEY ? { maxResponseBytes: 40_000_000 } : {}),
    ...(source.adapterKey === ST_LOUIS_COUNTY_ADAPTER_KEY ||
    source.adapterKey === OTTER_TAIL_COUNTY_ADAPTER_KEY ||
    source.adapterKey === FREEBORN_COUNTY_ADAPTER_KEY ||
    source.adapterKey === ROSEAU_COUNTY_ADAPTER_KEY ||
    source.adapterKey === JEFFERSON_COUNTY_TX_ADAPTER_KEY ||
    // The Dunn County list carries a photo of each person: about 8 KB a person.
    source.adapterKey === DUNN_COUNTY_WI_ADAPTER_KEY ||
    portal !== undefined
      ? { maxResponseBytes: 6_000_000 }
      : {}),
    // The Polk County current list is a single page of about 1 MB, the Woodbury County "All"
    // search runs about 1.4 KB per person, the Cottonwood and Redwood County jail roster
    // reports about 10-15 KB, and the
    // Mobile County current-inmates report runs about 400 bytes per person; the Catawba County
    // list is a single page of about 2 MB.
    ...(source.adapterKey === CERRO_GORDO_COUNTY_ADAPTER_KEY ||
    source.adapterKey === MOBILE_COUNTY_AL_ADAPTER_KEY ||
    source.adapterKey === GALVESTON_COUNTY_TX_ADAPTER_KEY ||
    source.adapterKey === POTTER_COUNTY_TX_ADAPTER_KEY ||
    rosterReport !== undefined ||
    source.adapterKey === POLK_COUNTY_ADAPTER_KEY ||
    source.adapterKey === WOODBURY_COUNTY_ADAPTER_KEY ||
    source.adapterKey === TUSCARAWAS_COUNTY_OH_ADAPTER_KEY ||
    source.adapterKey === KNOX_COUNTY_OH_ADAPTER_KEY ||
    source.adapterKey === CATAWBA_COUNTY_NC_ADAPTER_KEY
      ? { maxResponseBytes: 3_000_000 }
      : {})
  });

  if (source.adapterKey === DALLAS_COUNTY_ADAPTER_KEY) {
    return createDallasCountySourceAdapter({
      fetch,
      facilityId,
      createId: createAdapterId,
      currency: "USD"
    });
  }
  const newWorldSite = newWorldInquirySite(source.adapterKey);
  if (newWorldSite) {
    return createNewWorldInquiryAdapter(newWorldSite, {
      fetch,
      facilityId,
      createId: createAdapterId,
      currency: "USD"
    });
  }
  if (source.adapterKey === SEBASTIAN_COUNTY_AR_ADAPTER_KEY) {
    return createSebastianCountySourceAdapter({
      fetch,
      facilityId,
      createId: createAdapterId,
      currency: "USD"
    });
  }
  if (
    source.adapterKey === CEDAR_COUNTY_ADAPTER_KEY ||
    source.adapterKey === BLACK_HAWK_COUNTY_ADAPTER_KEY
  ) {
    return createIowaCurrentRosterAdapter({
      source: source.adapterKey === CEDAR_COUNTY_ADAPTER_KEY ? "cedar" : "black_hawk",
      fetch,
      facilityId,
      createId: createAdapterId
    });
  }
  if (source.adapterKey === RAMSEY_COUNTY_ADAPTER_KEY) {
    return createRamseyCountySourceAdapter({
      fetch,
      facilityId,
      createId: () => createId()
    });
  }
  if (source.adapterKey === MILAM_COUNTY_ADAPTER_KEY) {
    return createMilamCountySourceAdapter({
      fetch,
      facilityId,
      createId: createAdapterId
    });
  }
  if (myr2mSite) {
    return createMyr2mRosterAdapter(myr2mSite, {
      fetch,
      facilityId,
      createId: createAdapterId
    });
  }
  if (rosterSite) {
    return createSheriffRosterSiteAdapter(rosterSite, {
      fetch,
      facilityId,
      createId: createAdapterId
    });
  }
  if (source.adapterKey === CROW_WING_COUNTY_ADAPTER_KEY) {
    return createCrowWingCountySourceAdapter({
      fetch,
      facilityId,
      createId: createAdapterId
    });
  }
  if (source.adapterKey === JOHNSON_COUNTY_ADAPTER_KEY) {
    return createJohnsonCountySourceAdapter({
      fetch,
      facilityId,
      createId: createAdapterId
    });
  }
  if (source.adapterKey === POLK_COUNTY_ADAPTER_KEY) {
    return createPolkCountySourceAdapter({
      fetch,
      facilityId,
      createId: createAdapterId
    });
  }
  if (source.adapterKey === WOODBURY_COUNTY_ADAPTER_KEY) {
    return createWoodburyCountySourceAdapter({
      fetch,
      facilityId,
      createId: createAdapterId
    });
  }
  if (portal) {
    return createJailPortalAdapter(portal, {
      fetch,
      facilityId,
      createId: createAdapterId
    });
  }
  if (source.adapterKey === HENNEPIN_COUNTY_ADAPTER_KEY) {
    return createHennepinCountySourceAdapter({
      fetch,
      facilityId,
      createId: createAdapterId
    });
  }
  if (source.adapterKey === BENTON_COUNTY_ADAPTER_KEY) {
    return createBentonCountySourceAdapter({
      fetch,
      facilityId,
      createId: createAdapterId
    });
  }
  if (source.adapterKey === GALVESTON_COUNTY_TX_ADAPTER_KEY) {
    return createGalvestonCountyTxSourceAdapter({
      fetch,
      facilityId,
      createId: createAdapterId
    });
  }
  if (source.adapterKey === POTTER_COUNTY_TX_ADAPTER_KEY) {
    return createPotterCountyTxSourceAdapter({
      fetch,
      facilityId,
      createId: createAdapterId
    });
  }
  if (source.adapterKey === MOBILE_COUNTY_AL_ADAPTER_KEY) {
    return createMobileCountySourceAdapter({
      fetch,
      facilityId,
      createId: createAdapterId
    });
  }
  if (source.adapterKey === LAKE_COUNTY_OH_ADAPTER_KEY) {
    return createLakeCountyOhSourceAdapter({
      fetch,
      facilityId,
      createId: createAdapterId
    });
  }
  if (source.adapterKey === KNOX_COUNTY_OH_ADAPTER_KEY) {
    return createKnoxCountyOhSourceAdapter({
      fetch,
      facilityId,
      createId: createAdapterId
    });
  }
  if (source.adapterKey === TUSCARAWAS_COUNTY_OH_ADAPTER_KEY) {
    return createTuscarawasCountyOhSourceAdapter({
      fetch,
      facilityId,
      createId: createAdapterId
    });
  }
  if (source.adapterKey === CATAWBA_COUNTY_NC_ADAPTER_KEY) {
    return createCatawbaCountyNcSourceAdapter({
      fetch,
      facilityId,
      createId: createAdapterId
    });
  }
  if (source.adapterKey === DUNN_COUNTY_WI_ADAPTER_KEY) {
    return createDunnCountyWiSourceAdapter({
      fetch,
      facilityId,
      createId: createAdapterId
    });
  }
  if (source.adapterKey === GRAYSON_COUNTY_KY_ADAPTER_KEY) {
    return createGraysonCountyKySourceAdapter({
      fetch,
      facilityId,
      createId: createAdapterId
    });
  }
  if (source.adapterKey === CLERMONT_COUNTY_OH_ADAPTER_KEY) {
    return createClermontCountyOhSourceAdapter({
      fetch,
      facilityId,
      createId: createAdapterId
    });
  }
  if (source.adapterKey === LICKING_COUNTY_OH_ADAPTER_KEY) {
    return createLickingCountyOhSourceAdapter({
      fetch,
      facilityId,
      createId: createAdapterId
    });
  }
  if (source.adapterKey === CHEROKEE_COUNTY_GA_ADAPTER_KEY) {
    return createCherokeeCountyGaSourceAdapter({
      fetch,
      facilityId,
      createId: createAdapterId
    });
  }
  if (source.adapterKey === ATHENS_CLARKE_COUNTY_GA_ADAPTER_KEY) {
    return createAthensClarkeCountyGaSourceAdapter({
      fetch,
      facilityId,
      createId: createAdapterId
    });
  }
  if (source.adapterKey === JEFFERSON_COUNTY_TX_ADAPTER_KEY) {
    return createJeffersonCountyTxSourceAdapter({
      fetch,
      facilityId,
      createId: createAdapterId
    });
  }
  if (source.adapterKey === PULASKI_COUNTY_AR_ADAPTER_KEY) {
    return createPulaskiCountyArSourceAdapter({
      fetch,
      facilityId,
      createId: createAdapterId
    });
  }
  if (source.adapterKey === MEEKER_COUNTY_ADAPTER_KEY) {
    return createMeekerCountySourceAdapter({
      fetch,
      facilityId,
      createId: createAdapterId
    });
  }
  if (source.adapterKey === WILKIN_COUNTY_ADAPTER_KEY) {
    return createWilkinCountySourceAdapter({
      fetch,
      facilityId,
      createId: createAdapterId
    });
  }
  if (source.adapterKey === ROSEAU_COUNTY_ADAPTER_KEY) {
    return createRoseauCountySourceAdapter({
      fetch,
      facilityId,
      createId: createAdapterId
    });
  }
  if (source.adapterKey === NOBLES_COUNTY_ADAPTER_KEY) {
    return createNoblesCountySourceAdapter({
      fetch,
      facilityId,
      createId: createAdapterId
    });
  }
  if (locator) {
    return createProPhoenixLocatorAdapter(locator, {
      fetch,
      facilityId,
      createId: createAdapterId
    });
  }
  if (toolsetRoster) {
    return createToolsetJailRosterAdapter(toolsetRoster, {
      fetch,
      facilityId,
      createId: createAdapterId
    });
  }
  if (rosterReport) {
    return createJailRosterReportAdapter(rosterReport, {
      fetch,
      facilityId,
      createId: createAdapterId
    });
  }
  if (source.adapterKey === FREEBORN_COUNTY_ADAPTER_KEY) {
    return createFreebornCountySourceAdapter({
      fetch,
      facilityId,
      createId: createAdapterId
    });
  }
  if (source.adapterKey === WINONA_COUNTY_ADAPTER_KEY) {
    return createWinonaCountySourceAdapter({
      fetch,
      facilityId,
      createId: createAdapterId
    });
  }
  if (source.adapterKey === CLAY_COUNTY_ADAPTER_KEY) {
    return createClayCountySourceAdapter({
      fetch,
      facilityId,
      createId: createAdapterId
    });
  }
  if (source.adapterKey === DAKOTA_COUNTY_ADAPTER_KEY) {
    return createDakotaCountySourceAdapter({
      fetch,
      facilityId,
      createId: createAdapterId
    });
  }
  if (source.adapterKey === WASHINGTON_COUNTY_MN_ADAPTER_KEY) {
    return createWashingtonCountyMnSourceAdapter({
      fetch,
      facilityId,
      createId: createAdapterId
    });
  }
  if (source.adapterKey === KANDIYOHI_COUNTY_ADAPTER_KEY) {
    return createKandiyohiCountySourceAdapter({
      fetch,
      facilityId,
      createId: createAdapterId
    });
  }
  if (source.adapterKey === SHERBURNE_COUNTY_ADAPTER_KEY) {
    return createSherburneCountySourceAdapter({
      fetch,
      facilityId,
      createId: createAdapterId
    });
  }
  if (source.adapterKey === OTTER_TAIL_COUNTY_ADAPTER_KEY) {
    return createOtterTailCountySourceAdapter({
      fetch,
      facilityId,
      createId: createAdapterId
    });
  }
  if (source.adapterKey === RENVILLE_COUNTY_ADAPTER_KEY) {
    return createRenvilleCountySourceAdapter({
      fetch,
      facilityId,
      createId: createAdapterId
    });
  }
  if (source.adapterKey === SEMINOLE_COUNTY_ADAPTER_KEY) {
    return createSeminoleCountySourceAdapter({
      fetch,
      facilityId,
      createId: createAdapterId
    });
  }
  if (source.adapterKey === CARTER_COUNTY_ADAPTER_KEY) {
    return createCarterCountySourceAdapter({
      fetch,
      facilityId,
      createId: createAdapterId
    });
  }
  if (source.adapterKey === CANADIAN_COUNTY_ADAPTER_KEY) {
    return createCanadianCountySourceAdapter({
      fetch,
      facilityId,
      createId: createAdapterId
    });
  }
  if (source.adapterKey === SEQUOYAH_COUNTY_ADAPTER_KEY) {
    return createSequoyahCountySourceAdapter({
      fetch,
      facilityId,
      createId: createAdapterId
    });
  }
  if (source.adapterKey === MUSKOGEE_COUNTY_ADAPTER_KEY) {
    return createMuskogeeCountySourceAdapter({
      fetch,
      facilityId,
      createId: createAdapterId
    });
  }
  if (source.adapterKey === CLEARWATER_COUNTY_ADAPTER_KEY) {
    return createClearwaterCountySourceAdapter({
      fetch,
      facilityId,
      createId: createAdapterId
    });
  }
  if (source.adapterKey === CRAIG_COUNTY_ADAPTER_KEY) {
    return createCraigCountySourceAdapter({
      fetch,
      facilityId,
      createId: createAdapterId
    });
  }
  if (source.adapterKey === NOBLE_COUNTY_ADAPTER_KEY) {
    return createNobleCountySourceAdapter({
      fetch,
      facilityId,
      createId: createAdapterId
    });
  }
  if (source.adapterKey === WASHINGTON_COUNTY_OK_ADAPTER_KEY) {
    return createWashingtonCountyOkSourceAdapter({
      fetch,
      facilityId,
      createId: createAdapterId
    });
  }
  if (source.adapterKey === CUSTER_COUNTY_ADAPTER_KEY) {
    return createCusterCountySourceAdapter({
      fetch,
      facilityId,
      createId: createAdapterId
    });
  }
  if (source.adapterKey === JACKSON_COUNTY_ADAPTER_KEY) {
    return createJacksonCountySourceAdapter({
      fetch,
      facilityId,
      createId: createAdapterId
    });
  }
  if (source.adapterKey === MAJOR_COUNTY_ADAPTER_KEY) {
    return createMajorCountySourceAdapter({
      fetch,
      facilityId,
      createId: createAdapterId
    });
  }
  if (source.adapterKey === GREER_COUNTY_ADAPTER_KEY) {
    return createGreerCountySourceAdapter({
      fetch,
      facilityId,
      createId: createAdapterId
    });
  }
  if (source.adapterKey === LOVE_COUNTY_ADAPTER_KEY) {
    return createLoveCountySourceAdapter({
      fetch,
      facilityId,
      createId: createAdapterId
    });
  }
  if (source.adapterKey === OTTAWA_COUNTY_ADAPTER_KEY) {
    return createOttawaCountySourceAdapter({
      fetch,
      facilityId,
      createId: createAdapterId
    });
  }
  if (source.adapterKey === PAWNEE_COUNTY_ADAPTER_KEY) {
    return createPawneeCountySourceAdapter({
      fetch,
      facilityId,
      createId: createAdapterId
    });
  }
  if (source.adapterKey === LINCOLN_COUNTY_OK_ADAPTER_KEY) {
    return createLincolnCountyOkSourceAdapter({
      fetch,
      facilityId,
      createId: createAdapterId
    });
  }
  if (source.adapterKey === WAGONER_COUNTY_ADAPTER_KEY) {
    return createWagonerCountySourceAdapter({
      fetch,
      facilityId,
      createId: createAdapterId
    });
  }
  if (source.adapterKey === CERRO_GORDO_COUNTY_ADAPTER_KEY) {
    return createCerroGordoCountySourceAdapter({
      fetch,
      facilityId,
      createId: createAdapterId
    });
  }
  if (source.adapterKey === STEELE_COUNTY_ADAPTER_KEY) {
    return createSteeleCountySourceAdapter({
      fetch,
      facilityId,
      createId: createAdapterId
    });
  }
  if (source.adapterKey === ST_LOUIS_COUNTY_ADAPTER_KEY) {
    return createStLouisCountySourceAdapter({
      fetch,
      facilityId,
      createId: createAdapterId
    });
  }
  if (source.adapterKey === DOUGLAS_COUNTY_ADAPTER_KEY) {
    return createDouglasCountySourceAdapter({
      fetch,
      facilityId,
      createId: createAdapterId
    });
  }
  if (source.adapterKey === HUTCHINSON_COUNTY_ADAPTER_KEY) {
    return createHutchinsonCountySourceAdapter({
      fetch,
      facilityId,
      createId: createAdapterId
    });
  }
  if (source.adapterKey === KENDALL_COUNTY_ADAPTER_KEY) {
    return createKendallCountySourceAdapter({
      fetch,
      facilityId,
      createId: createAdapterId
    });
  }
  if (source.adapterKey === ANGELINA_COUNTY_ADAPTER_KEY) {
    return createAngelinaCountySourceAdapter({
      fetch,
      facilityId,
      createId: createAdapterId
    });
  }
  if (source.adapterKey === KLEBERG_COUNTY_ADAPTER_KEY) {
    return createKlebergCountySourceAdapter({
      fetch,
      facilityId,
      createId: createAdapterId
    });
  }
  if (source.adapterKey === STEARNS_COUNTY_ADAPTER_KEY) {
    return createStearnsCountySourceAdapter({
      fetch,
      facilityId,
      createId: createAdapterId
    });
  }
  if (source.adapterKey === ANOKA_COUNTY_ADAPTER_KEY) {
    return createAnokaCountySourceAdapter({
      fetch,
      facilityId,
      createId: createAdapterId
    });
  }
  if (source.adapterKey === MOWER_COUNTY_ADAPTER_KEY) {
    const mowerRosterFile = config.mowerCountyRosterFile;
    const mowerFetch = mowerRosterFile
      ? async (input: string, init?: RequestInit): Promise<Response> => {
          if (input !== source.sourceUrl) throw new Error("SOURCE_URL_MISMATCH");
          if (init?.signal?.aborted) throw new Error("REQUEST_ABORTED");
          const bytes = new Uint8Array(await readFile(mowerRosterFile));
          return new Response(bytes, {
            status: 200,
            headers: {
              "content-length": String(bytes.length),
              "content-type": "application/pdf"
            }
          });
        }
      : fetch;
    return createMowerCountySourceAdapter({
      fetch: mowerFetch,
      facilityId,
      createId: createAdapterId
    });
  }
  if (source.adapterKey === WRIGHT_COUNTY_ADAPTER_KEY) {
    return createWrightCountySourceAdapter({
      fetch,
      facilityId,
      createId: createAdapterId
    });
  }
  if (source.adapterKey === CARLTON_COUNTY_ADAPTER_KEY) {
    return createCarltonCountySourceAdapter({
      fetch,
      facilityId,
      createId: createAdapterId
    });
  }
  throw new Error(`Live adapter is not approved: ${source.adapterKey}`);
}

// A jail's population does not fall to a fraction of itself between two runs (twice a day).
// When a source suddenly lists far fewer people, its system is mid-update, so the last list
// stays up instead.
const SUDDEN_DROP_MIN_PREVIOUS = 5;
const SUDDEN_DROP_FACTOR = 4;

export function rejectSuddenDrop(
  result: AdapterExecutionResult,
  previousRecordCount: number | null,
  requestedAt: string
): AdapterExecutionResult {
  if (
    !result.ok ||
    previousRecordCount === null ||
    previousRecordCount < SUDDEN_DROP_MIN_PREVIOUS ||
    result.snapshot.recordCount * SUDDEN_DROP_FACTOR >= previousRecordCount
  ) {
    return result;
  }
  return {
    ok: false,
    failure: {
      stage: "empty_interpretation",
      classification: "validation",
      publicMessage: "The official roster suddenly listed far fewer people than the last refresh.",
      retryable: true,
      occurredAt: requestedAt,
      diagnosticCode: "ROSTER_SUDDENLY_SHRANK"
    }
  };
}

function requireLiveSource(source: OfficialSource, dryRun: boolean): void {
  if (!dryRun && !source.publicationApproved) {
    throw new Error("The source is not publication-approved for live ingestion");
  }
  const allowedStatuses = dryRun
    ? ["verification_pending", "healthy", "valid_empty"]
    : ["healthy", "valid_empty"];
  if (!allowedStatuses.includes(source.sourceStatus)) {
    throw new Error(`The source status is not live-enabled: ${source.sourceStatus}`);
  }
}

export async function executeLiveSource(
  config: WorkerConfig,
  dependencies: LiveJobDependencies
): Promise<LiveJobExecution> {
  if (config.ingestMode !== "live" || config.networkAccess !== "enabled") {
    throw new Error("Live ingestion requires INGEST_MODE=live and enabled network access");
  }
  if (!config.allowLiveSourceFetches || config.sourceHostAllowlist.length === 0) {
    throw new Error("Live ingestion requires an exact source host allowlist");
  }
  if (config.databaseUrl === undefined) throw new Error("Live ingestion requires DATABASE_URL");
  const adapterKey = config.liveSourceAdapterKey;
  if (adapterKey === undefined) throw new Error("Live ingestion requires LIVE_SOURCE_ADAPTER_KEY");

  const database = createDatabase(parseDatabaseEnvironment({ DATABASE_URL: config.databaseUrl }));
  const startedAt = (dependencies.now ?? (() => new Date()))();
  const createId = dependencies.createId ?? randomUUID;
  try {
    const [sourceRow] = await database.db
      .select()
      .from(officialSources)
      .where(eq(officialSources.adapterKey, adapterKey))
      .limit(1);
    if (!sourceRow) throw new Error(`No approved official source found for adapter: ${adapterKey}`);
    const source = sourceFromRow(sourceRow);
    requireLiveSource(source, dependencies.dryRun === true);

    const [adapterRow] = await database.db
      .select()
      .from(sourceAdapters)
      .where(and(eq(sourceAdapters.sourceId, source.id), eq(sourceAdapters.adapterKey, adapterKey)))
      .limit(1);
    if (
      !adapterRow ||
      (!dependencies.dryRun && !adapterRow.enabled) ||
      adapterRow.adapterKey !== adapterKey
    ) {
      throw new Error(`No enabled adapter record found for source: ${adapterKey}`);
    }
    const [facility] = await database.db
      .select()
      .from(facilities)
      .where(eq(facilities.officialInstitutionId, source.officialInstitutionId))
      .limit(1);
    if (!facility) throw new Error(`No active facility found for source: ${adapterKey}`);

    const runId = createId();
    const context: AdapterContext = {
      runId,
      source,
      requestedAt: startedAt.toISOString(),
      traceId: `live-${runId}`,
      signal: new AbortController().signal,
      logger: dependencies.logger
    };
    const adapter = createLiveSourceAdapter(source, facility.id, config, createId);
    dependencies.logger.info("ingest.live.started", { adapterKey, sourceId: source.id, runId });
    const health = await adapter.healthCheck(context);
    const [previous] = await database.db
      .select({ recordCount: custodySnapshots.recordCount })
      .from(custodySnapshots)
      .where(eq(custodySnapshots.sourceId, source.id))
      .orderBy(desc(custodySnapshots.capturedAt))
      .limit(1);
    const result = rejectSuddenDrop(
      await runSourceAdapter(adapter, context),
      previous?.recordCount ?? null,
      context.requestedAt
    );
    const finishedAt = (dependencies.now ?? (() => new Date()))();
    let persisted = false;
    if (result.ok && config.databaseWrites === "enabled" && !dependencies.dryRun) {
      await persistNormalizedSnapshot(database.db, {
        adapterId: adapterRow.id,
        parserVersion: adapter.parserVersion,
        traceId: context.traceId,
        startedAt,
        finishedAt,
        snapshot: result.snapshot
      });
      persisted = true;
    } else if (!result.ok && config.databaseWrites === "enabled" && !dependencies.dryRun) {
      await persistIngestFailure(database.db, {
        runId,
        sourceId: source.id,
        adapterId: adapterRow.id,
        parserVersion: adapter.parserVersion,
        traceId: context.traceId,
        startedAt,
        finishedAt,
        failure: result.failure
      });
      persisted = true;
    }
    dependencies.logger[result.ok ? "info" : "warn"]("ingest.live.completed", {
      adapterKey,
      sourceId: source.id,
      runId,
      health: health.status,
      healthFailureStage: health.failure?.stage ?? null,
      healthFailureCode: health.failure?.diagnosticCode ?? null,
      ok: result.ok,
      resultFailureStage: result.ok ? null : result.failure.stage,
      resultFailureCode: result.ok ? null : result.failure.diagnosticCode,
      recordCount: result.ok ? result.snapshot.recordCount : null,
      persisted
    });
    return { source, adapterKey, health, result, persisted };
  } finally {
    await database.close();
  }
}
