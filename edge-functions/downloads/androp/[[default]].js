// Serve only the notarized beta downloads and their source archives. The list
// is written by scripts/update-androp-beta.mjs. Never forward client cookies or
// credentials to GitHub, and never cache a temporary release-assets URL.
const root = "https://github.com/TakeruF/me/releases/download/androp-beta-";
const packages = new Map([
  ["anDrop-1.4.1-14154-arm64.dmg", 37064558],
  ["anDrop-1.4.1-14154-x86_64.dmg", 38669050],
  ["anDrop-1.4.1-14154-source.zip", 1872100],
  ["anDropMi-1.4.1-14154-source.zip", 44557500],
  ["anDrop-1.4.1-14153-arm64.dmg", 37165671],
  ["anDrop-1.4.1-14153-x86_64.dmg", 38725247],
  ["anDrop-1.4.1-14153-source.zip", 1850981],
  ["anDropMi-1.4.1-14153-source.zip", 44549970],
  ["anDrop-1.4.1-14152-arm64.dmg", 31485668],
  ["anDrop-1.4.1-14152-x86_64.dmg", 32617225],
  ["anDrop-1.4.1-14152-source.zip", 1838686],
  ["anDrop-1.4.1-14151-arm64.dmg", 31471121],
  ["anDrop-1.4.1-14151-x86_64.dmg", 32605888],
  ["anDrop-1.4.1-14151-source.zip", 1834943],
  ["anDrop-1.4.1-14150-arm64.dmg", 31470343],
  ["anDrop-1.4.1-14150-x86_64.dmg", 32607343],
  ["anDrop-1.4.1-14150-source.zip", 1835127],
  ["anDrop-1.4.1-14149-arm64.dmg", 31361947],
  ["anDrop-1.4.1-14149-x86_64.dmg", 32488142],
  ["anDrop-1.4.1-14149-source.zip", 1822106],
]);

export async function onRequest({ request }) {
  const { pathname } = new URL(request.url);
  const file = pathname.slice("/downloads/androp/".length);
  if (!pathname.startsWith("/downloads/androp/") || !packages.has(file)) {
    return new Response("Not Found", { status: 404 });
  }
  const { method } = request;
  if (method !== "GET" && method !== "HEAD") {
    return new Response(null, { status: 405, headers: { Allow: "GET, HEAD" } });
  }

  // Keep previously issued links usable on cached copies of the beta page.
  const build = file.split("-")[2];
  const origin = `${root}${build}/${file}`;
  const redirectToAsset = () => new Response(null, {
    status: 302,
    headers: { Location: origin, "Cache-Control": "no-store" },
  });
  // EdgeOne overwrites Content-Length with 0 on synthesized HEAD responses.
  // Let metadata probes follow the permanent asset URL. GET stays on this site.
  if (method === "HEAD") return redirectToAsset();

  const range = request.headers.get("Range");
  let response;
  try {
    response = await fetch(origin, {
      method,
      headers: range ? { Range: range } : {},
      redirect: "follow",
    });
  } catch {
    return redirectToAsset();
  }
  const size = packages.get(file);
  if (response.status === 416) {
    return new Response(null, { status: 416, headers: { "Content-Range": `bytes */${size}` } });
  }
  const partial = response.status === 206;
  const contentRange = response.headers.get("Content-Range");
  if (partial ? !range || !contentRange?.endsWith(`/${size}`)
    : response.status !== 200 || Number(response.headers.get("Content-Length")) !== size) {
    return redirectToAsset();
  }
  const headers = new Headers({
    "Content-Disposition": `attachment; filename="${file}"`,
    "Content-Type": file.endsWith(".zip") ? "application/zip" : "application/octet-stream",
    "X-Content-Type-Options": "nosniff",
    "Cache-Control": partial ? "no-store" : "public, max-age=86400, immutable",
    "Accept-Ranges": "bytes",
  });
  if (partial) headers.set("Content-Range", contentRange);
  const length = response.headers.get("Content-Length");
  if (length) headers.set("Content-Length", length);
  return new Response(response.body, { status: response.status, headers });
}
