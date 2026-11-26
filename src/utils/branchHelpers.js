/**
 * Formats uppercase branch names (e.g. "ONGATA RONGAI") into clean Title Case.
 */
export function formatBranchName(name = '') {
  return name.toLowerCase().replace(/\b\w/g, (ch) => ch.toUpperCase());
}

/**
 * Computes the great-circle distance in kilometers between two lat/lng points.
 */
export function calculateDistanceKm(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}
