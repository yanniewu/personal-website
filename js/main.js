import { renderContent } from "./render.js";
import { initTravelGallery } from "./travel-gallery.js";
import { initHorse } from "./horse.js";
import { initStarPhoto } from "./star-photo.js";

renderContent();
initTravelGallery();
initHorse();
document.querySelectorAll("[data-star-photo]").forEach(initStarPhoto);
