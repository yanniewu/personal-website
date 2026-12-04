/* Click the profile photo: a star is cut out where you click and flies to the nearest edge.
   Up to 15 stars, each at a random angle. After 3 minutes with no clicks the stars fade
   and the photo heals. */

const STAR_SIZE = 30;          // px
const FLIGHT_DURATION = 850;   // ms (each star varies a little)
const RESET_DELAY = 180_000;   // 3 minutes of no clicking
const FADE_DURATION = 650;     // ms, keep in sync with star-photo.css
const MAX_STARS = 30;
const MIN_GAP = 40;            // how far outside the border a star can land (px)
const MAX_GAP = 110;
const INNER_RATIO = 0.38;      // how "pointy" the star is (smaller = pointier)
const SVG_NS = "http://www.w3.org/2000/svg";

const rand = (min, max) => Math.random() * (max - min) + min;

// 10 points of a star, rotated by `rot` radians
function starVertices(cx, cy, outer, inner, rot) {
  return Array.from({ length: 10 }, (_, i) => {
    const angle = (Math.PI * i) / 5 - Math.PI / 2 + rot;
    const r = i % 2 === 0 ? outer : inner;
    return [cx + Math.cos(angle) * r, cy + Math.sin(angle) * r];
  });
}

const svgPoints = (v) => v.map(([x, y]) => `${x},${y}`).join(" ");
const cssPolygon = (v) => `polygon(${v.map(([x, y]) => `${x}% ${y}%`).join(",")})`;

export function initStarPhoto(root) {
  const button = root.querySelector(".star-photo-button");
  const img = root.querySelector("img");
  if (!button || !img) return;

  const src = img.currentSrc || img.src;
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (img.complete) {
    img.naturalWidth ? setup() : img.remove();
  } else {
    img.addEventListener("load", setup, { once: true });
    img.addEventListener("error", () => img.remove(), { once: true });
  }

  function setup() {
    const natW = img.naturalWidth;
    const natH = img.naturalHeight;
    const maskId = "star-mask-" + Math.random().toString(36).slice(2);

    // SVG copy of the photo with a mask; every click adds a star-shaped hole to the mask
    const svg = document.createElementNS(SVG_NS, "svg");
    svg.setAttribute("class", "star-photo-image");
    svg.setAttribute("viewBox", `0 0 ${natW} ${natH}`);
    svg.setAttribute("preserveAspectRatio", "xMidYMid slice"); // same crop as object-fit: cover
    svg.setAttribute("aria-hidden", "true");

    const defs = document.createElementNS(SVG_NS, "defs");
    const mask = document.createElementNS(SVG_NS, "mask");
    mask.setAttribute("id", maskId);
    mask.setAttribute("maskUnits", "userSpaceOnUse");
    mask.setAttribute("x", 0);
    mask.setAttribute("y", 0);
    mask.setAttribute("width", natW);
    mask.setAttribute("height", natH);

    const white = document.createElementNS(SVG_NS, "rect");
    white.setAttribute("width", natW);
    white.setAttribute("height", natH);
    white.setAttribute("fill", "white");
    mask.appendChild(white);
    defs.appendChild(mask);

    const photo = document.createElementNS(SVG_NS, "image");
    photo.setAttribute("href", src);
    photo.setAttribute("width", natW);
    photo.setAttribute("height", natH);
    photo.setAttribute("mask", `url(#${maskId})`);

    svg.append(defs, photo);
    img.replaceWith(svg);

    const layer = document.createElement("div");
    layer.className = "star-layer";
    root.appendChild(layer);

    const holes = [];
    const stars = [];
    let resetTimer = null;
    let fadeTimer = null;

    button.addEventListener("click", (event) => {
      scheduleReset(); // any click restarts the 3-minute idle timer
      if (holes.length >= MAX_STARS) return;

      // layout size of the frame (unaffected by the photo's slight CSS rotation)
      const W = root.offsetWidth;
      const H = root.offsetHeight;
      const s = Math.max(W / natW, H / natH);   // layout px per image px (cover)
      const ox = (W - natW * s) / 2;            // crop offsets
      const oy = (H - natH * s) / 2;

      // click position -> image coordinates (the CTM accounts for rotation + cropping)
      const ctm = svg.getScreenCTM();
      if (!ctm) return;
      const pt = svg.createSVGPoint();
      pt.x = event.clientX;
      pt.y = event.clientY;
      const ip = pt.matrixTransform(ctm.inverse());
      const x = ip.x * s + ox;                  // position inside the frame, in px
      const y = ip.y * s + oy;

      // a random angle for this star's shape (used for the hole AND the flying star)
      const rot = rand(0, (Math.PI * 2) / 5);   // stars repeat every 72 degrees

      // 1. cut the star hole into the photo
      const radius = STAR_SIZE / 2 / s;
      const hole = document.createElementNS(SVG_NS, "polygon");
      hole.setAttribute("class", "star-hole");
      hole.setAttribute("points", svgPoints(starVertices(ip.x, ip.y, radius, radius * INNER_RATIO, rot)));
      hole.setAttribute("fill", "black");
      mask.appendChild(hole);
      holes.push(hole);

      // 2. a star-shaped copy of that piece of the photo, with the same angle
      const star = document.createElement("div");
      star.className = "star-fragment";
      star.style.left = `${x - STAR_SIZE / 2}px`;
      star.style.top = `${y - STAR_SIZE / 2}px`;
      star.style.width = `${STAR_SIZE}px`;
      star.style.height = `${STAR_SIZE}px`;

      const face = document.createElement("div");
      face.className = "star-fragment-face";
      face.style.backgroundImage = `url("${src}")`;
      face.style.backgroundSize = `${natW * s}px ${natH * s}px`;
      face.style.backgroundPosition = `${ox - (x - STAR_SIZE / 2)}px ${oy - (y - STAR_SIZE / 2)}px`;
      face.style.clipPath = cssPolygon(starVertices(50, 50, 50, 50 * INNER_RATIO, rot));
      star.appendChild(face);
      layer.appendChild(star);
      stars.push(star);

      // 3. fly (flat, no tilt) toward the closest border and land a random distance outside it
      const edges = [["top", y], ["right", W - x], ["bottom", H - y], ["left", x]];
      const [edge] = edges.reduce((p, q) => (p[1] < q[1] ? p : q));
      const gap = rand(MIN_GAP, MAX_GAP);
      const drift = rand(-35, 35); // slide a bit along the border too

      let dx = 0, dy = 0;
      if (edge === "top")    { dy = -(y + STAR_SIZE / 2 + gap);   dx = drift; }
      if (edge === "bottom") { dy = H - y + STAR_SIZE / 2 + gap;  dx = drift; }
      if (edge === "left")   { dx = -(x + STAR_SIZE / 2 + gap);   dy = drift; }
      if (edge === "right")  { dx = W - x + STAR_SIZE / 2 + gap;  dy = drift; }

      star.animate(
        [
          { transform: "translate(0,0) scale(1)" },
          { transform: `translate(${dx}px,${dy}px) scale(1)` },
        ],
        {
          duration: reduceMotion ? 0 : FLIGHT_DURATION + rand(-120, 120),
          easing: "cubic-bezier(0.2, 0.8, 0.25, 1)",
          fill: "forwards",
        }
      );
    });

    function scheduleReset() {
      clearTimeout(resetTimer);
      clearTimeout(fadeTimer);
      stars.forEach((el) => el.classList.remove("star-fading"));
      holes.forEach((el) => el.classList.remove("healing"));

      resetTimer = setTimeout(() => {
        stars.forEach((el) => el.classList.add("star-fading"));
        holes.forEach((el) => el.classList.add("healing"));
        fadeTimer = setTimeout(clearAll, FADE_DURATION);
      }, RESET_DELAY);
    }

    function clearAll() {
      clearTimeout(resetTimer);
      clearTimeout(fadeTimer);
      stars.splice(0).forEach((el) => el.remove());
      holes.splice(0).forEach((el) => el.remove());
    }

    // star positions are in px, so if the photo is resized (e.g. rotating a phone) just reset
    let lastW = root.offsetWidth;
    new ResizeObserver(() => {
      const w = root.offsetWidth;
      if (Math.abs(w - lastW) > 1) { lastW = w; clearAll(); }
    }).observe(root);
  }
}