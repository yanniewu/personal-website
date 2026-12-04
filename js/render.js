import { $, esc } from "./utils.js";
import { CONTENT } from "./content.js";

const fg = (c) => (c === "#66023C" ? "var(--paper)" : "var(--ink)");

export function renderContent() {
  $("skillGrid").innerHTML = CONTENT.skills
    .map((k) => `<div><b>${esc(k.n)}</b><span>${esc(k.note || "")}</span></div>`)
    .join("");

  $("certs").innerHTML = CONTENT.certs
    .map((k) => `<div><b>${esc(k.n)}</b><span>${esc(k.note)}</span></div>`)
    .join("");

  $("projGrid").innerHTML = CONTENT.projects
    .map(
      (p) => `<article class="card" style="--c:${p.c};--fg:${fg(p.c)}"><h3>${esc(p.t)}</h3><p>${esc(p.d)}</p>
   <div class="stack">${p.s.map((x) => `<span>${esc(x)}</span>`).join("")}</div>
   <div class="links">${p.live ? `<a href="${p.live}">Live site</a>` : ""}${p.code ? `<a href="${p.code}">Source code</a>` : ""}</div></article>`
    )
    .join("");

  $("jobs").innerHTML = CONTENT.jobs
    .map(
      (j) => `<div class="job"><time>${esc(j.when)}<span class="job-location">${esc(j.location)}</span></time><div><h3>${esc(j.role)}, <span>${esc(j.org)}</span></h3>
   <ul>${j.pts.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div></div>`
    )
    .join("");

  $("stickers").innerHTML = CONTENT.hobbies
    .map((h) => {
      const tag = h.gallery || h.run || h.art ? "button" : "div";
      const attrs = h.gallery
        ? ` type="button" data-gallery="${h.gallery}"`
        : h.run
          ? ` type="button" data-run="1"`
          : h.art
            ? ` type="button" data-art="1"`
            : "";
      return `<${tag}${attrs} class="sticker" style="--c:${h.c};--fg:${fg(h.c)};--r:${h.r}deg">${esc(h.t)}${h.s ? `<small>${esc(h.s)}</small>` : ""}</${tag}>`;
    })
    .join("");
}
