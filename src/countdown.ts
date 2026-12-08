// Days until the party, counted in Tokyo calendar days, whatever timezone the guest's phone is in.
// Positive: days to go. 0: party day. Negative: the party is over.
export function daysUntil(partyDate: string, now = new Date()): number {
  // en-CA formats dates as YYYY-MM-DD, so we get "today in Tokyo" in the same shape as partyDate.
  const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Tokyo' }).format(now)
  const toUtc = (d: string) => Date.parse(d + 'T00:00:00Z')
  return Math.round((toUtc(partyDate) - toUtc(today)) / 86_400_000)
}
