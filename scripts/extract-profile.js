// One-time helper: pulls the base64 profile photo out of your OLD index.html
// and saves it as assets/profile.jpg.
//
//   node scripts/extract-profile.js index.old.html
//
const fs = require("fs");
const path = require("path");

const input = process.argv[2] || "index.old.html";
const html = fs.readFileSync(input, "utf8");
const m = html.match(/data:image\/(jpe?g|png|webp);base64,([A-Za-z0-9+/=]+)/);
if (!m) { console.error("No embedded profile photo found in " + input); process.exit(1); }

const ext = m[1] === "jpeg" ? "jpg" : m[1];
fs.mkdirSync("assets", { recursive: true });
const out = path.join("assets", "profile." + ext);
fs.writeFileSync(out, Buffer.from(m[2], "base64"));
console.log("Saved " + out + (ext !== "jpg" ? "  (update the src in index.html to match)" : ""));
