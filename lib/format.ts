const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

export function formatLongDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  const date = new Date(Date.UTC(y, m - 1, d));
  return `${WEEKDAYS[date.getUTCDay()]} ${date.getUTCDate()} ${MONTHS[date.getUTCMonth()]}`;
}

export function formatClock(hm: string) {
  const [hRaw, mRaw] = hm.split(":").map(Number);
  const suffix = hRaw >= 12 ? "pm" : "am";
  const hour = hRaw % 12 === 0 ? 12 : hRaw % 12;
  if (mRaw === 0) return `${hour}${suffix}`;
  return `${hour}:${String(mRaw).padStart(2, "0")}${suffix}`;
}

export function formatMoney(pounds: number) {
  return `£${pounds.toFixed(2)}`;
}
