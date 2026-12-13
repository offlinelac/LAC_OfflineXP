import { renderLayout } from "./layout.js";
import { renderError, renderPage } from "./content.js";
import { initializeInteractions } from "./interactions.js";

async function startSite() {
  try {
    const response = await fetch(new URL("../data/content.json", import.meta.url));
    if (!response.ok) {
      throw new Error(`Data situs tidak dapat dimuat (HTTP ${response.status}).`);
    }

    const content = await response.json();
    const pageId = document.body.dataset.page;
    const page = content.pages[pageId];
    if (!page) throw new Error("Halaman yang diminta tidak tersedia.");

    renderLayout(content.site, content.navigation, pageId);
    renderPage(page);
    initializeInteractions();
  } catch (error) {
    console.error("Gagal memuat LAC OfflineXP:", error);
    renderError("Konten situs gagal dimuat. Coba muat ulang halaman melalui server web lokal.");
  }
}

startSite();
