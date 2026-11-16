// Build step for Vercel: optimizes travel photos and assembles the deployable site in dist/.
//   travel/<Place name>/photo.jpg -> location = "Place name"
//   travel/photo.jpg              -> no location
// The date comes from each photo's EXIF "date taken". No renaming needed.
// Originals stay in the repo but are never deployed: the site only gets resized
// .webp copies plus travel/photos.json.
const fs = require("fs"), path = require("path");
const sharp = require("sharp");

const ROOT = path.join(__dirname, "..");
const SRC = path.join(ROOT, "travel");
const DIST = path.join(ROOT, "dist");
const OUT = path.join(DIST, "travel");
const IMG = /\.(jpe?g|png|webp|gif|avif)$/i;
const FULL = 1600, THUMB = 800;
// everything else in the repo root (index.html, resume.pdf, ...) is copied into dist/
const SKIP = new Set(["node_modules", "dist", "scripts", "travel", "package.json", "package-lock.json", "vercel.json", "README.md"]);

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

async function addPhoto(dir, rel, location, f, out, used) {
  const input = path.join(dir, f);
  let name = f.replace(/\.\w+$/, "");
  while (used.has([...rel, name].join("/"))) name += "_"; // a.jpg + a.png in one folder
  used.add([...rel, name].join("/"));

  const outDir = path.join(OUT, ...rel);
  fs.mkdirSync(outDir, { recursive: true });
  const base = sharp(input, { failOn: "none" }).rotate(); // .rotate() applies the EXIF orientation
  const full = await base.clone()
    .resize({ width: FULL, height: FULL, fit: "inside", withoutEnlargement: true })
    .webp({ quality: 78 }).toFile(path.join(outDir, name + ".webp"));
  await base.clone()
    .resize({ width: THUMB, height: THUMB, fit: "inside", withoutEnlargement: true })
    .webp({ quality: 70 }).toFile(path.join(outDir, name + ".thumb.webp"));

  const url = n => "travel/" + [...rel, n].map(encodeURIComponent).join("/");
  out.push({
    src: url(name + ".webp"),
    thumb: url(name + ".thumb.webp"),
    width: full.width,
    height: full.height,
    location,
    date: exifDate(input),
  });
}

(async () => {
  fs.rmSync(DIST, { recursive: true, force: true });
  fs.mkdirSync(OUT, { recursive: true });

  for (const n of fs.readdirSync(ROOT)) {
    if (SKIP.has(n) || n.startsWith(".")) continue;
    fs.cpSync(path.join(ROOT, n), path.join(DIST, n), { recursive: true });
  }

  const out = [], used = new Set(), queue = [];
  const scan = (dir, rel, location) => {
    for (const f of fs.readdirSync(dir)) {
      if (IMG.test(f)) queue.push([dir, rel, location, f]);
      else if (/\.hei[cf]$/i.test(f)) console.warn(`skipped ${f}: export HEIC photos as JPEG first`);
    }
  };
  if (fs.existsSync(SRC)) {
    scan(SRC, [], "");
    for (const d of fs.readdirSync(SRC, { withFileTypes: true }))
      if (d.isDirectory()) scan(path.join(SRC, d.name), [d.name], d.name);
  }
  for (const [dir, rel, location, f] of queue) {
    try { await addPhoto(dir, rel, location, f, out, used); }
    catch (e) { console.warn(`skipped ${f}: ${e.message}`); } // one bad file shouldn't fail the deploy
  }

  out.sort((x, y) => (x.date || "9").localeCompare(y.date || "9") || x.src.localeCompare(y.src));
  fs.writeFileSync(path.join(OUT, "photos.json"), JSON.stringify(out, null, 1));
  console.log(`travel/photos.json: ${out.length} photo(s)`);
})();