/** Holiday offer closes at the end of 4 January 2027, Kosovo time (UTC+1). */
export const HOLIDAY_ENDS = new Date("2027-01-04T23:00:00Z")

export type OfferStage = "early_bird" | "holiday" | "standard"

/** Early Bird until its 20 places are full, then 10% off until the deadline, then the standard price. */
export function offerStage(earlyBirdFull: boolean, now: Date): OfferStage {
  if (!earlyBirdFull) return "early_bird"
  return now < HOLIDAY_ENDS ? "holiday" : "standard"
}
