// Scans the travel/ folder and writes travel/photos.json for the site.
// Layout: travel/<Place name>/photo.jpg  -> location = "Place name"
//         travel/photo.jpg               -> no location
// The date comes from each photo's EXIF "date taken". No renaming needed.
const fs = require("fs"), path = require("path");
const root = path.join(__dirname, "..", "travel");
const IMG = /\.(jpe?g|png|webp|gif|avif)$/i;

function exifDate(file) {
  if (!/\.jpe?g$/i.test(file)) return "";
  try {
    const fd = fs.openSync(file, "r"), b = Buffer.alloc(131072);
    const len = fs.readSync(fd, b, 0, b.length, 0); fs.closeSync(fd);
    if (b[0] !== 0xff || b[1] !== 0xd8) return "";
    for (let p = 2; p < len - 10;) {
      if (b[p] !== 0xff) { p++; continue; }
      const m = b[p + 1], size = b.readUInt16BE(p + 2);
      if (m === 0xda) break;
      if (m === 0xe1 && b.toString("latin1", p + 4, p + 8) === "Exif") return tiffDate(b, p + 10);
      p += 2 + size;
    }
  } catch (e) {}
  return "";
}
function tiffDate(b, o) {
  const le = b.toString("latin1", o, o + 2) === "II";
  const u16 = x => (le ? b.readUInt16LE(x) : b.readUInt16BE(x));
  const u32 = x => (le ? b.readUInt32LE(x) : b.readUInt32BE(x));
  const ifd = off => { const t = {}, n = u16(o + off); for (let i = 0; i < n; i++) { const e = o + off + 2 + i * 12; t[u16(e)] = { count: u32(e + 4), val: e + 8 }; } return t; };
  const t0 = ifd(u32(o + 4));
  let tag = t0[0x8769] ? (() => { const ex = ifd(u32(t0[0x8769].val)); return ex[0x9003] || ex[0x9004]; })() : null;
  tag = tag || t0[0x0132];
  if (!tag) return "";
  const at = tag.count > 4 ? o + u32(tag.val) : tag.val;
  const m = b.toString("latin1", at, at + 10).match(/^(\d{4}):(\d\d):(\d\d)/);
  return m ? `${m[1]}-${m[2]}-${m[3]}` : "";
}

const out = [];
if (fs.existsSync(root)) {
  const add = (dir, rel, location) => {
    for (const f of fs.readdirSync(dir)) {
      if (!IMG.test(f)) continue;
      out.push({
        src: "travel/" + [...rel, f].map(encodeURIComponent).join("/"),
        location,
        date: exifDate(path.join(dir, f)),
      });
    }
  };
  add(root, [], "");
  for (const d of fs.readdirSync(root, { withFileTypes: true }))
    if (d.isDirectory()) add(path.join(root, d.name), [d.name], d.name);
}
out.sort((x, y) => (x.date || "9").localeCompare(y.date || "9") || x.src.localeCompare(y.src));
fs.mkdirSync(root, { recursive: true });
fs.writeFileSync(path.join(root, "photos.json"), JSON.stringify(out, null, 1));
console.log(`travel/photos.json: ${out.length} photo(s)`);
