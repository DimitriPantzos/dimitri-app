const BRAND_HOSTS = [
  "pizzalyfe.com",
  "lyfe.cafe",
  "organikact.com",
  "quattropazzi.com",
  "sweetlyfe.app",
];

function matchesHost(hostname: string, root: string) {
  return hostname === root || hostname.endsWith(`.${root}`);
}

/** Brand sites and Instagram. Other outbound links (for example mailto) are ignored. */
export function isTrackedOutboundHost(hostname: string) {
  const host = hostname.toLowerCase();
  if (matchesHost(host, "instagram.com")) return true;
  return BRAND_HOSTS.some((brand) => matchesHost(host, brand));
}
