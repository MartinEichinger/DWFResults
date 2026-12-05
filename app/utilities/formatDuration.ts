const isValidSeconds = (value: number | null | undefined): value is number => typeof value === "number" && Number.isFinite(value) && value >= 0;

// Formats a duration in seconds as "m:ss".
export const formatDuration = (seconds: number) => {
  const total = Math.round(seconds);
  return `${Math.floor(total / 60)}:${(total % 60).toString().padStart(2, "0")}`;
};

// "5:00 - 6:00 min", "> 1:30 min" (lower limit only) or "< 5:00 min" (upper limit only).
export const formatTimeLimit = (min: number | null | undefined, max: number | null | undefined): string | null => {
  const hasMin = isValidSeconds(min) && min > 0;
  const hasMax = isValidSeconds(max) && max > 0;

  if (hasMin && hasMax) {
    return `${formatDuration(min)} - ${formatDuration(max)} min`;
  }

  if (hasMin) {
    return `> ${formatDuration(min)} min`;
  }

  if (hasMax) {
    return `< ${formatDuration(max)} min`;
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
