// Pickup notifications for library holds.
const DAY_MS = 24 * 60 * 60 * 1000;

export function daysLeft(hold, today = new Date()) {
  const end = new Date(hold.expiry + 'T00:00:00'); // calendar date
  const start = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  return Math.round((end - start) / DAY_MS);
}

export function formatMessage(hold, branch = "Central") {
  // the branch is part of every pickup message
  return `Hi ${hold.patron}, "${hold.title}" is waiting for you at the ${branch} branch. Please pick it up by ${hold.expiry}.`;
}

export function dueHolds(holds, { withinDays = 2, today = new Date() } = {}) {
  return holds.filter((hold) => !hold.notified && daysLeft(hold, today) <= withinDays);
}
