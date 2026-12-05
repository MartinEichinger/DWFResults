const isValidSeconds = (value: number | null | undefined): value is number => typeof value === "number" && Number.isFinite(value) && value >= 0;

// Formats a duration in seconds as "m:ss".
export const formatDuration = (seconds: number) => {
  const total = Math.round(seconds);
  return `${Math.floor(total / 60)}:${(total % 60).toString().padStart(2, "0")}`;
};

// Time limits are delivered as decimal minutes (e.g. 1.16666667 = 1:10), possibly
// also as text with a decimal comma. Returns the limit in seconds or null.
const toLimitSeconds = (minutes: number | string | null | undefined): number | null => {
  const value = typeof minutes === "string" ? Number(minutes.trim().replace(",", ".")) : minutes;

  if (typeof value !== "number" || !Number.isFinite(value) || value <= 0) {
    return null;
  }

  return value * 60;
};

// "5:00 - 6:00 min", "> 1:30 min" (lower limit only) or "< 5:00 min" (upper limit only).
export const formatTimeLimit = (min: number | string | null | undefined, max: number | string | null | undefined): string | null => {
  const minSeconds = toLimitSeconds(min);
  const maxSeconds = toLimitSeconds(max);

  if (minSeconds !== null && maxSeconds !== null) {
    return `${formatDuration(minSeconds)} - ${formatDuration(maxSeconds)} min`;
  }

  if (minSeconds !== null) {
    return `> ${formatDuration(minSeconds)} min`;
  }

  if (maxSeconds !== null) {
    return `< ${formatDuration(maxSeconds)} min`;
  }

  return null;
};

// Actually needed time of a form in seconds, null as long as it is not known.
export const getRunTime = (startingtime: string | null | undefined, endingtime: string | null | undefined): number | null => {
  if (!startingtime || !endingtime) {
    return null;
  }

  const duration = (new Date(endingtime).getTime() - new Date(startingtime).getTime()) / 1000;

  return isValidSeconds(duration) ? duration : null;
};
