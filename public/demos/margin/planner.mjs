function clock(value) {
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(value ?? '')) return NaN;
  const [hours, minutes] = value.split(':').map(Number);
  return hours * 60 + minutes;
}

export function analyze(fields) {
  const { arrival, departure, fallback, overnight, fallbackDay } = fields;
  const starts = clock(arrival);
  const departs = clock(departure) + (overnight ? 1440 : 0);
  const allowances = [fields.delay, fields.walk, fields.buffer].map(Number);
  if (![starts, departs, ...allowances].every(Number.isFinite) ||
      allowances.some(amount => !Number.isInteger(amount) || amount < 0 || amount > 180)) {
    return { error: 'Enter valid times and whole-minute allowances between 0 and 180.' };
  }
  if (departs < starts) return { error: 'Departure precedes arrival. Check the next-day box if the transfer crosses midnight.' };
  const backup = fallback ? clock(fallback) + (fallbackDay ? 1440 : 0) : null;
  if (backup !== null && (!Number.isFinite(backup) || backup < departs)) {
    return { error: 'The next departure must be at or after the scheduled departure.' };
  }
  const scheduled = departs - starts;
  const required = allowances.reduce((total, minutes) => total + minutes, 0);
  return { scheduled, required, margin: scheduled - required, backupMargin: backup === null ? null : backup - starts - required };
}
