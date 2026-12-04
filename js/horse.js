/* running horses: click "Running" and a dotted horse gallops across the screen.
   Click again for more, up to MAX_HORSES at once. */
export function initHorse() {
  const FRAMES = [["000000000000","000000000000","000000000000","000000000000","000000000400","000000001f80","000000001fc0","000000003ff0","000000007ff0","00000000fe30","00003f81fe00","0007fffffc00","000ffffffc00","01fefffff800","00fcfffff000","00707ffff000","0003fffff000","0003f9ffe000","0003c00fc000","0002c0070000","000260070000","000e30c60000","000c30fe0000","0000203c0000","000000040000"],["000000000000","000000000000","000000000000","000000000000","000000000c00","000000003f00","000000003f80","000000007fe0","00000000fff0","00000001fce0","00003f1ff800","0000fffff800","000ffffff800","001ffffff000","007cfffff000","01f8ffffe000","00007fffe000","00003fffe000","0000fc1fc000","0000ec07c000","00007c0c6000","00001f0e6000","000001dfc000","000003f80000","000003c00000"],["000000000000","000000000000","000000000000","000000000000","000000000000","000000001f00","000000003f80","000000007fe0","00000000fff0","00001f83fef0","00003ffffc00","00007ffffc00","000ffffff800","003ffffff800","00f87ffff800","00f03ffff000","00000ffff000","00000f3ff000","00000f87fc00","00001f830600","00000fc10c00","000000f37800","0000003f0000","0000000e0000","000000000000"],["000000000000","000000000000","000000000000","000000000000","000000000600","000000001f00","000000001f80","000000003fe0","000000007ff0","00001800fcf0","00007ffffc00","0006fffff800","003ffffff800","007ffffff800","00e0fffff000","01c07ffff000","03007fffff00","00001fffff00","00000f3ff100","00000700f100","000007f03100","0000073cf100","000003040000","000001800000","000000c00000"],["000000000000","000000000000","000000000000","000000000000","000000000f00","000000003f80","000000007fc0","00000000ffe0","00000000fff0","00003e01fc70","00007ffff800","003dfffff800","00fffffff000","01f1fffff000","03e1fffff000","0f80fffff000","0000fffff800","00007ffffe00","000077000f80","0000630008c0","0000e3c07860","0000c0f02030","0000c03c0000","0000400c0000","000060000000"],["000000000000","000000000000","000000000000","000000000000","000000000100","000000001f80","000000007fc0","00000000ffc0","00000001ffe0","00003007fef0","0000fffff870","007ffffff820","01fffffff000","07c3fffff000","0f83fffff000","0203fffffc00","0003fffffe00","0003fbfffe00","0003b8000f00","000f18000780","000c180003c0","001818000270","001018000018","00300c000000","002006000000"],["000000000000","000000000000","000000000000","000000000000","000000000000","000000000000","000000000600","000000001f80","000000007f80","000000007fc0","00000007fff0","00007e1ffcf0","001ffffff800","007ffffff000","00f9fffff000","03c1fffff000","0001fffff000","0001f3ffff00","0007e01fff80","001dc0001840","001b80000830","007300000c10","01c200000400","008200000200","000200000300"],["000000000000","000000000000","000000000000","000000000000","000000000000","000000000200","000000001f00","000000003fc0","00000000ffc0","00000001ffe0","00037c0ffff0","000ffffffc70","003ffffff800","0ffbfffff000","07e3fffff000","0003fffff000","0003fffff800","001f83fffc00","007f003ffe00","01ec0000c780","0f980000c1f0","00300000c038","00600000c000","00c00000c000","000000004000"],["000000000000","000000000000","000000000000","000000000000","000000000000","000000000000","000000000700","000000001fc0","000000007fc0","00000001ffe0","00003003fff0","0003fe3ffc70","0387fffffc00","01fffffff800","01fdfffff000","0071fffff000","0001fffff000","000ffffff000","001fe0fff800","001e00073800","007800060c00","00e0000c0600","000000080300","0000001801c0","0000001000e0"],["000000000000","000000000000","000000000000","000000000000","000000000000","000000000000","000000000e00","000000003f80","000000007fc0","00000000ffe0","00000003fff0","0001bf87fc20","0007fffff800","011ffffff800","01fefffff000","00f8fffff000","0000ffffe000","0007ffffe000","0007f07fc000","000d80078000","000880078000","0079800d8000","000100098000","000001f98000","000000c08000"],["000000000000","000000000000","000000000000","000000000000","000000001e00","000000007f00","00000000ff80","00000001ffc0","00000003f9c0","0001f87ff000","0007fffff000","003ffffff000","0bffffffe000","0fe7ffffc000","0787ffffc000","0003ffff8000","000fffff8000","000fc3ff0000","0005803e0000","0003803e0000","0003f0740000","000230e40000","000000fc0000","000001800000","000003000000"],["000000000000","000000000000","000000000000","000000000000","000000000400","000000001f80","000000001fc0","000000003ff0","000000007ff0","00000000fe30","00003f81fe00","0007fffffc00","000ffffffc00","01fefffff800","00fcfffff000","00707ffff000","0003fffff000","0003f9ffe000","0003c00fc000","0002c0070000","000260070000","000e30c60000","000c30fe0000","0000203c0000","000000040000"],["000000000000","000000000000","000000000000","000000000000","000000000c00","000000003f00","000000003f80","000000007fe0","00000000fff0","00000001fc60","00003f1ff800","0000fffff800","000ffffff800","001ffffff000","007cfffff000","01f8ffffe000","00007fffe000","00003effc000","0000fc1fc000","0000ec07c000","00007c0c6000","00001f0e6000","000001dfc000","000003f80000","000003c00000"],["000000000000","000000000000","000000000000","000000000000","000000000000","000000001f00","000000003f80","000000007fe0","00000000fff0","00001f83fef0","00003ffffc00","00007ffffc00","000ffffff800","003ffffff800","00f87ffff800","00f03ffff000","00000ffff000","00000f3ff000","00000f87fc00","00001f810600","00000fc10c00","000000f37800","0000003f0000","0000000e0000","000000000000"]];
  const COLS = 46, ROWS = 25, RED = "#b22a2c";
  const MAX_HORSES = 3;          // how many can be on screen at the same time
  const FPS = 24;
  let running = 0;
  let sprites = null, spriteP = 0;

  const rand = (min, max) => Math.random() * (max - min) + min;

  // draw the 14 animation frames once (and again only if the dot size changes)
  function getSprites() {
    const P = Math.max(4, Math.min(7, Math.round(innerWidth / 150)));
    if (sprites && spriteP === P) return { sprites, P };
    const dpr = devicePixelRatio || 1;
    sprites = FRAMES.map(rows => {
      const c = document.createElement("canvas");
      c.width = COLS * P * dpr; c.height = ROWS * P * dpr;
      const x = c.getContext("2d"); x.scale(dpr, dpr); x.fillStyle = RED;
      rows.forEach((hex, j) => {
        const v = BigInt("0x" + hex);
        for (let i = 0; i < COLS; i++) if ((v >> BigInt(COLS - 1 - i)) & 1n) { x.beginPath(); x.arc((i + .5) * P, (j + .5) * P, P * .44, 0, 6.2832); x.fill(); }
      });
      return c;
    });
    spriteP = P;
    return { sprites, P };
  }

  function run() {
    if (running >= MAX_HORSES || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    running++;

    const { sprites, P } = getSprites();
    const w = COLS * P, h = ROWS * P, laneW = document.documentElement.clientWidth;
    const dpr = devicePixelRatio || 1;

    // Always gallop along the footer divider, wherever the page is currently scrolled.
    const r = document.querySelector("footer").getBoundingClientRect();

    const lane = document.createElement("div");
    lane.className = "horse-lane";
    lane.style.height = h + "px";
    lane.style.top = (r.top + scrollY - h) + "px";

    const cv = document.createElement("canvas");
    cv.width = w * dpr; cv.height = h * dpr; cv.style.width = w + "px"; cv.style.height = h + "px";
    const ctx = cv.getContext("2d");
    lane.appendChild(cv); document.body.appendChild(lane);

    // each horse gets its own speed and starting stride so they don't gallop in lockstep
    const SPEED = rand(430, 620);
    const phase = Math.floor(Math.random() * sprites.length);
    const t0 = performance.now();

    (function step(now) {
      const t = Math.max(0, (now - t0) / 1000), x = -w + t * SPEED;
      ctx.clearRect(0, 0, cv.width, cv.height);
      ctx.drawImage(sprites[(Math.floor(t * FPS) + phase) % sprites.length], 0, 0);
      cv.style.transform = `translate3d(${x}px,0,0)`;
      if (x < laneW) requestAnimationFrame(step);
      else { lane.remove(); running--; }
    })(t0);
  }

  document.addEventListener("click", e => { if (e.target.closest("[data-run]")) run(); });
}