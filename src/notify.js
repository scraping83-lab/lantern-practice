// Pickup notifications for library holds.
const DAY_MS = 24 * 60 * 60 * 1000;

export function daysLeft(hold, today = new Date()) {
  const expiry = new Date(`${hold.expiry}T23:59:59`);
  return Math.ceil((expiry - today) / DAY_MS);
}

export function formatMessage(hold, branch = "Central") {
  return `Hi ${hold.patron}, "${hold.title}" is waiting for you at the ${branch} branch. Please pick it up by ${hold.expiry}.`;
}

export function dueHolds(holds, { withinDays = 2, today = new Date() } = {}) {
  return holds.filter((hold) => !hold.notified && daysLeft(hold, today) <= withinDays);
}
