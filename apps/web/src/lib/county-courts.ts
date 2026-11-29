/**
 * The court that hears criminal cases for people held in each covered county jail, with its
 * clerk's contact details as the state judiciary or county publishes them. Every address and phone
 * number is copied from the official page named in `sourceLabel`/`sourceUrl`; a county without a
 * verified entry shows no court section.
 */
export type CountyCourt = Readonly<{
  name: string;
  office: string;
  address: string;
  phone: string;
  hours: string | null;
  sourceLabel: string;
  sourceUrl: string;
}>;

export type CountyCourtProfile = Readonly<{
  courts: readonly CountyCourt[];
  note: string | null;
  reviewedAt: string;
}>;

const courts: Readonly<Record<string, CountyCourtProfile>> = {};

export function findCountyCourts(state: string, county: string): CountyCourtProfile | undefined {
  return courts[`${state}/${county}`];
}

export const countyCourtKeys = Object.freeze(Object.keys(courts));
