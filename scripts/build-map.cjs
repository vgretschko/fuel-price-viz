// Pre-render simplified Germany state SVG paths at build-time.
// Reads GeoJSON, applies a simple equal-area-ish projection scaled to a 600x720 box.
// Output: src/germany-map.json
const fs = require("fs");
const path = require("path");

const inputPath = path.join(__dirname, "..", "..", "..", "tmp", "de_states.geojson");
const altPath = "/tmp/de_states.geojson";
const geo = JSON.parse(fs.readFileSync(fs.existsSync(inputPath) ? inputPath : altPath, "utf8"));

const W = 600, H = 720;
// Bounding box of mainland Germany (rough): lon 5.86–15.04, lat 47.27–55.06
const LON_MIN = 5.86, LON_MAX = 15.05;
const LAT_MIN = 47.27, LAT_MAX = 55.06;
const PAD = 24;

// Simple equirectangular with latitude correction (cosine of mid latitude).
const midLat = (LAT_MIN + LAT_MAX) / 2;
const aspect = Math.cos((midLat * Math.PI) / 180);
const lonRange = LON_MAX - LON_MIN;
const latRange = LAT_MAX - LAT_MIN;
const scale = Math.min((W - 2 * PAD) / (lonRange * aspect), (H - 2 * PAD) / latRange);
const offX = (W - lonRange * aspect * scale) / 2 - LON_MIN * aspect * scale;
const offY = (H - latRange * scale) / 2 + LAT_MAX * scale; // y inverted

function project([lon, lat]) {
  const x = lon * aspect * scale + offX;
  const y = -lat * scale + offY;
  return [Math.round(x * 10) / 10, Math.round(y * 10) / 10];
}

function ringToPath(ring) {
  return ring
    .map((pt, i) => {
      const [x, y] = project(pt);
      return (i === 0 ? "M" : "L") + x + "," + y;
    })
    .join(" ") + "Z";
}

function geomToPath(geom) {
  const polys = geom.type === "Polygon" ? [geom.coordinates] : geom.coordinates;
  return polys
    .map((poly) => poly.map(ringToPath).join(" "))
    .join(" ");
}

const result = { width: W, height: H, states: [] };
for (const f of geo.features) {
  const id = f.properties.id.replace("DE-", ""); // e.g. BW, BY...
  const name = f.properties.name;
  const d = geomToPath(f.geometry);
  result.states.push({ id, name, d });
}

const outPath = path.join(__dirname, "..", "src", "germany-map.json");
fs.writeFileSync(outPath, JSON.stringify(result));
console.log("wrote", outPath, "with", result.states.length, "states");
