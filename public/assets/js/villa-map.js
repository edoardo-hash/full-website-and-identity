/* Villa pages: the approximate area as a ring of about 1 km on a street map (the "area ring" of BRAND.md).
   Never a pin and never the exact address: data-lat / data-lng are the rounded centre the portal's client pages use.
   MapLibre is loaded only when the map comes near the screen; if it can't start, the block is removed. */
const VENDOR = "/assets/vendor/maplibre-6.14.0/";
const RADIUS_M = 1000;

function ring(lat, lng, m, steps = 64) {
  const dLat = m / 111320;
  const dLng = m / (111320 * Math.cos((lat * Math.PI) / 180));
  const out = [];
  for (let i = 0; i <= steps; i++) {
    const a = (i / steps) * 2 * Math.PI;
    out.push([lng + dLng * Math.cos(a), lat + dLat * Math.sin(a)]);
  }
  return out;
}

async function start(node) {
  const lat = Number(node.dataset.lat);
  const lng = Number(node.dataset.lng);
  if (!Number.isFinite(lat) || !Number.isFinite(lng)) return node.closest("[data-area-map-block]")?.remove();
  const fail = () => node.closest("[data-area-map-block]")?.remove();
  try {
    const css = document.createElement("link");
    css.rel = "stylesheet";
    css.href = VENDOR + "maplibre-gl.css";
    document.head.append(css);
    const ml = await import(VENDOR + "maplibre-gl.mjs");
    ml.setWorkerUrl(new URL(VENDOR + "maplibre-gl-worker.mjs", location.origin).href);
    const clay = getComputedStyle(document.documentElement).getPropertyValue("--clay").trim() || "#8a512f";
    const coords = ring(lat, lng, RADIUS_M);
    const map = new ml.Map({
      container: node,
      style: "https://tiles.openfreemap.org/styles/positron",
      center: [lng, lat],
      zoom: 12.4,
      attributionControl: false,
      cooperativeGestures: true, // one finger scrolls the page on a phone; two fingers move the map
    });
    map.addControl(new ml.AttributionControl({ compact: false, customAttribution: '<a href="https://openfreemap.org" target="_blank" rel="noopener">OpenFreeMap</a> © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap contributors</a>' }), "bottom-right");
    map.addControl(new ml.NavigationControl({ showCompass: false }), "top-right");
    let loaded = false;
    map.on("error", (e) => { if (!loaded && !e.sourceId && !e.tile) fail(); });
    map.on("load", () => {
      loaded = true;
      map.addSource("area", { type: "geojson", data: { type: "Feature", properties: {}, geometry: { type: "Polygon", coordinates: [coords] } } });
      map.addLayer({ id: "area-fill", type: "fill", source: "area", paint: { "fill-color": clay, "fill-opacity": 0.18 } });
      map.addLayer({ id: "area-line", type: "line", source: "area", paint: { "line-color": clay, "line-width": 2 } });
    });
    const b = new ml.LngLatBounds();
    for (const c of coords) b.extend(c);
    map.fitBounds(b, { padding: 70, maxZoom: 13, duration: 0 });
  } catch {
    fail();
  }
}

for (const node of document.querySelectorAll("[data-area-map]")) {
  if (!("IntersectionObserver" in window)) { start(node); continue; }
  const io = new IntersectionObserver((entries) => {
    if (!entries.some((e) => e.isIntersecting)) return;
    io.disconnect();
    start(node);
  }, { rootMargin: "200px" });
  io.observe(node);
}
