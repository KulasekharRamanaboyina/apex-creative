/** Unsplash crop at an exact size, so photos stay sharp at every width. */
export function crop(url: string, w: number, h: number) {
  return `${url.split('?')[0]}?auto=format&fit=crop&w=${w}&h=${h}&q=80`;
}

/** "2 Oct 2026" from an ISO date, independent of the visitor's time zone. */
export function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
}
