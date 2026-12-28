export default function sitemap() {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "https://muhuratmitra.com";

  const routes = [
    "",
    "/panchang",
    "/muhurat",
    "/festival-hub",
    "/pujas",
    "/pandits",
    "/assistant",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" || route === "/panchang" ? "daily" : "weekly",
    priority: route === "" ? 1.0 : 0.8,
  }));
}
