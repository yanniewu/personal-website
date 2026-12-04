/* Placeholder gradient "photos" shown only when travel/photos.json is missing or empty. */
const DEMOS = [
  { w: 1200, h: 800,  a: "#66023C", b: "#C5D2F8", location: "Tokyo, Japan",       date: "2025-03-02" },
  { w: 800,  h: 1000, a: "#CAD183", b: "#66023C", location: "Kyoto, Japan",       date: "2025-03-09" },
  { w: 1200, h: 800,  a: "#a0e5b6", b: "#18181c", location: "Hanoi, Vietnam",     date: "2025-04-14" },
  { w: 1200, h: 800,  a: "#C5D2F8", b: "#66023C", location: "Lisbon, Portugal",   date: "2025-05-21" },
  { w: 800,  h: 1000, a: "#66023C", b: "#C5D2F8", location: "Porto, Portugal",    date: "2025-06-03" },
  { w: 1200, h: 800,  a: "#CAD183", b: "#66023C", location: "Reykjavik, Iceland", date: "2025-07-18" },
  { w: 1200, h: 800,  a: "#a0e5b6", b: "#18181c", location: "Cusco, Peru",        date: "2025-08-25" },
  { w: 800,  h: 1000, a: "#C5D2F8", b: "#66023C", location: "Oaxaca, Mexico",     date: "2025-09-30" },
];

export function demoPhotos() {
  return DEMOS.map((d, i) => {
    const svg =
      `<svg xmlns="http://www.w3.org/2000/svg" width="${d.w}" height="${d.h}" viewBox="0 0 ${d.w} ${d.h}">` +
      `<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${d.a}"/><stop offset="1" stop-color="${d.b}"/></linearGradient></defs>` +
      `<rect width="${d.w}" height="${d.h}" fill="url(#g)"/>` +
      `<text x="50%" y="50%" text-anchor="middle" font-family="Georgia,serif" font-size="64" fill="#ffffff" fill-opacity=".85">Demo photo ${i + 1}</text></svg>`;
    return { src: "data:image/svg+xml," + encodeURIComponent(svg), location: d.location, date: d.date };
  });
}
