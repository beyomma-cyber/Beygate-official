/* BEY GATE real product photography layer */
(() => {
  const photos = {
    "anker-735": "https://cdn.shopify.com/s/files/1/0819/5735/5793/products/71C4socQH1L._AC_SL1500_1.jpg?v=1706519821",
    "jbl-flip6": "https://www.cnava.cl/assets/media/2023/05/6789456784798s-1024x1024.jpg",
    "galaxy-buds-fe": "https://image-us.samsung.com/SamsungUS/home/mobile/audio/all-audio/galaxy-buds-fe-sm-r400nzaaxar/white/2-Gallery-1600x1200.jpg",
    "ikea-ranarp": "https://media.karousell.com/media/photos/products/2026/1/22/ikea_ranarp_work_lamp__black_1769067203_9b24a83f.jpg"
  };

  function applyPhotos() {
    document.querySelectorAll("#productGrid .product-card").forEach(card => {
      const button = card.querySelector("[data-save]");
      const id = button && button.getAttribute("data-save");
      const url = photos[id];
      const visual = card.querySelector(".product-visual");
      if (!url || !visual || visual.querySelector(".product-photo")) return;

      const symbol = visual.querySelector(".product-symbol");
      if (symbol) symbol.remove();

      const img = document.createElement("img");
      img.className = "product-photo";
      img.src = url;
      img.alt = card.querySelector("h3")?.textContent || "Product photo";
      img.loading = "lazy";
      img.referrerPolicy = "no-referrer";
      img.onerror = () => {
        img.remove();
        if (!visual.querySelector(".product-symbol")) {
          const fallback = document.createElement("span");
          fallback.className = "product-symbol";
          fallback.textContent = "✦";
          visual.prepend(fallback);
        }
      };
      visual.prepend(img);
    });
  }

  const start = () => {
    const grid = document.getElementById("productGrid");
    if (!grid) return;
    applyPhotos();
    new MutationObserver(applyPhotos).observe(grid, { childList: true, subtree: true });
  };
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start, { once: true });
  } else {
    start();
  }
})();
