export const useFormatRemTime = (remainingMs) => {
  if (!Number.isFinite(remainingMs)) return "No due date";
  if (remainingMs < 0) return "Overdue";

  const minute = 60_000;
  const hour = 60 * minute;
  const day = 24 * hour;
  const week = 7 * day;
  const month = 30 * day;

  if (remainingMs > 2 * month)
    return `${Math.floor(remainingMs / month)} months left`;
  if (remainingMs > 2 * week)
    return `${Math.floor(remainingMs / week)} weeks left`;
  if (remainingMs > 2 * day)
    return `${Math.floor(remainingMs / day)} days left`;
  if (remainingMs > 2 * hour)
    return `${Math.floor(remainingMs / hour)} hours left`;

  const minutes = Math.floor(remainingMs / minute);
  if (minutes === 0) return "Less than a minute left";
  return `${minutes} ${minutes === 1 ? "minute" : "minutes"} left`;
};
