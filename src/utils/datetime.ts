export function formatDate(date: Date, locale = "en-SG") {
  const parts = new Intl.DateTimeFormat(locale, {
    day: "2-digit",
    month: "short",
    year: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h12",
    timeZone: "Asia/Singapore",
  }).formatToParts(date)

  const values = Object.fromEntries(
    parts.map(({ type, value }) => [type, value])
  )

  return `${values.day} ${values.month} ${values.year} ${values.hour}:${values.minute}${values.dayPeriod}`
}
