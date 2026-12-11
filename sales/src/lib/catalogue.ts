/**
 * Design for the catalogue we have (design critique, 30 Oct 2026): with few public listings the site leads with the
 * buyer brief and off-market access, and hides what only makes sense with many listings.
 */
/** Below this many public listings: no collections, no browse-by-area, no filters on Properties. */
export const FEW_LISTINGS = 6;
/** From this many public listings the homepage gets its search form back. */
export const SEARCH_FORM_FROM = 10;

/**
 * Budget as a from / to range (Edo, 11 Dec 2026: the fixed bands "up to €5M / €5M to €10M / over €10M" did not fit
 * homes listed from €450k). The steps are in euros and go in the address as ?min= and ?max=.
 */
export const PRICE_STEPS = [500_000, 750_000, 1_000_000, 1_500_000, 2_000_000, 3_000_000, 5_000_000, 7_500_000, 10_000_000, 15_000_000];
/** "€750k", "€1.5M": short, the same in every language of the site. */
export const priceStepLabel = (n: number) => (n >= 1_000_000 ? `€${n / 1_000_000}M` : `€${n / 1_000}k`);
