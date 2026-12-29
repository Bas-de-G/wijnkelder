// Datums zonder tijdstip, zoals de database ze levert: '2024-03-12'. Bewust
// tekst en geen Date: die plakt er een tijdzone aan, en dan verspringt de dag.

/** Geeft 'JJJJ-MM-DD' terug, of null als het geen bestaande dag is. */
export function leesDatum(v: unknown): string | null {
  const m = typeof v === 'string' ? /^(\d{4})-(\d{2})-(\d{2})$/.exec(v.trim()) : null;
  if (!m || Number(m[1]) < 1800) return null;
  // 30 februari rolt door naar maart; dan komt er iets anders uit dan erin ging.
  const d = new Date(`${m[0]}T00:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === m[0] ? m[0] : null;
}

/** '2024-03-12' → '12 maart 2024' */
export function toonDatum(v: string | null | undefined): string | null {
  const datum = leesDatum(v);
  return datum && new Date(`${datum}T00:00:00Z`).toLocaleDateString('nl-NL', {
    day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC',
  });
}
