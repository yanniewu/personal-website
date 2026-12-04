import { renderContent } from "./render.js";
import { initTravelGallery } from "./travel-gallery.js";
import { initHorse } from "./horse.js";
import { initStarPhoto } from "./star-photo.js";
import { initArtModal } from "./art-modal.js";

renderContent();
initTravelGallery();
initHorse();
initArtModal();
document.querySelectorAll("[data-star-photo]").forEach(initStarPhoto);
