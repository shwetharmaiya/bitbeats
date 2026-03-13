export function getSiteUrl() {
  const envUrl =
    process.env.NEXT_PUBLIC_SITE_URL || process.env.SITE_URL || "";
  if (envUrl) return envUrl.replace(/\/+$/, "");
  return "http://localhost:3000";
}

export const LINKS = {
  substack: "https://shwetharmaiya.substack.com"
};

