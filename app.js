(() => {
  "use strict";
  const products = Array.isArray(window.BEY_GATE_PRODUCTS) ? window.BEY_GATE_PRODUCTS : [];
  const translations = {
    en: {
      topline:"A world of products. One gateway.", tagline:"Discover. Compare. Choose.", language:"Language",
      eyebrow:"GLOBAL SHOPPING DISCOVERY", heroTitle:'Find what you love.<em> Choose where to buy.</em>',
      heroText:"Explore products from shopping partners around the world. Compare details, then continue directly to the retailer for checkout.",
      explore:"Explore products", trust:"Independent discovery · Retailer checkout", all:"All products", tech:"Technology",
      home:"Home", style:"Fashion", fitness:"Sports", beauty:"Beauty", curated:"DISCOVER BEY GATE",
      discoverTitle:"Products worth discovering", discoverText:"Search the collection and explore offers from participating retailers.",
      searchPlaceholder:"Search products...", emptyTitle:"Our product collection is being prepared",
      emptyText:"New products will appear here once their retailer details and tracked affiliate links have been verified.",
      howEyebrow:"HOW BEY GATE WORKS", howTitle:"A clear path from discovery to purchase", step1Title:"Discover",
      step1Text:"Browse products selected from participating stores.", step2Title:"Compare",
      step2Text:"Review product information and retailer details.", step3Title:"Choose your store",
      step3Text:"Continue to the retailer's website to complete your purchase.", footerText:"BEY GATE is a product discovery platform. Purchases are completed on the retailer's website.",
      disclosureTitle:"Affiliate disclosure", disclosureText:"Some retailer links may be affiliate links. BEY GATE may earn a commission if you purchase through them, at no additional cost to you. Retailers handle payment, delivery, returns and customer service.",
      rights:"All rights reserved.", view:"Visit retailer", saved:"Saved products", noneSaved:"You have no saved products yet.", noResults:"No products match your search."
    },
    fr: {
      topline:"Des produits du monde entier. Une seule porte d’entrée.", tagline:"Découvrir. Comparer. Choisir.", language:"Langue",
      eyebrow:"DÉCOUVERTE SHOPPING INTERNATIONALE", heroTitle:'Trouvez ce que vous aimez.<em> Choisissez où acheter.</em>',
      heroText:"Découvrez des produits de partenaires commerciaux du monde entier. Comparez les informations, puis rendez-vous directement chez le vendeur.",
      explore:"Explorer les produits", trust:"Découverte indépendante · Achat chez le vendeur", all:"Tous les produits", tech:"Technologie",
      home:"Maison", style:"Mode", fitness:"Sport", beauty:"Beauté", curated:"DÉCOUVRIR BEY GATE",
      discoverTitle:"Des produits à découvrir", discoverText:"Recherchez dans la sélection et découvrez les offres des vendeurs partenaires.",
      searchPlaceholder:"Rechercher des produits...", emptyTitle:"Notre sélection de produits est en préparation",
      emptyText:"Les produits apparaîtront ici après vérification des informations du vendeur et des liens affiliés suivis.",
      howEyebrow:"COMMENT FONCTIONNE BEY GATE", howTitle:"Un parcours clair, de la découverte à l’achat", step1Title:"Découvrir",
      step1Text:"Parcourez les produits sélectionnés auprès de boutiques partenaires.", step2Title:"Comparer",
      step2Text:"Consultez les informations du produit et du vendeur.", step3Title:"Choisir votre boutique",
      step3Text:"Continuez sur le site du vendeur pour finaliser votre achat.", footerText:"BEY GATE est une plateforme de découverte de produits. Les achats sont effectués sur le site du vendeur.",
      disclosureTitle:"Transparence sur l’affiliation", disclosureText:"Certains liens vers les vendeurs peuvent être affiliés. BEY GATE peut recevoir une commission si vous achetez via ces liens, sans frais supplémentaires. Les vendeurs gèrent le paiement, la livraison, les retours et le service client.",
      rights:"Tous droits réservés.", view:"Voir chez le vendeur", saved:"Produits enregistrés", noneSaved:"Vous n’avez encore aucun produit enregistré.", noResults:"Aucun produit ne correspond à votre recherche."
    },
    ar: {
      topline:"منتجات من العالم كله، عبر بوابة واحدة.", tagline:"اكتشف. قارن. اختر.", language:"اللغة",
      eyebrow:"اكتشاف التسوق العالمي", heroTitle:'اعثر على ما تحب.<em> واختر أين تشتري.</em>',
      heroText:"اكتشف منتجات من شركاء تسوق حول العالم. قارن التفاصيل ثم انتقل مباشرة إلى موقع البائع لإتمام الشراء.",
      explore:"اكتشف المنتجات", trust:"اكتشاف مستقل · الشراء لدى البائع", all:"كل المنتجات", tech:"التكنولوجيا",
      home:"المنزل", style:"الأزياء", fitness:"الرياضة", beauty:"الجمال", curated:"اكتشف BEY GATE",
      discoverTitle:"منتجات تستحق الاكتشاف", discoverText:"ابحث في المجموعة واستكشف عروض المتاجر المشاركة.",
      searchPlaceholder:"ابحث عن المنتجات...", emptyTitle:"نعمل على تجهيز مجموعة المنتجات",
      emptyText:"ستظهر المنتجات هنا بعد التثبت من بيانات البائع وروابط الإحالة القابلة للتتبع.",
      howEyebrow:"كيف تعمل BEY GATE", howTitle:"طريق واضح من اكتشاف المنتج إلى شرائه", step1Title:"اكتشف",
      step1Text:"تصفح المنتجات المختارة من المتاجر المشاركة.", step2Title:"قارن",
      step2Text:"راجع معلومات المنتج وبيانات البائع.", step3Title:"اختر متجرك",
      step3Text:"انتقل إلى موقع البائع لإتمام عملية الشراء.", footerText:"BEY GATE منصة لاكتشاف المنتجات. تتم عمليات الشراء على موقع البائع.",
      disclosureTitle:"الإفصاح عن روابط الإحالة", disclosureText:"قد تكون بعض روابط البائعين روابط إحالة. قد تحصل BEY GATE على عمولة عند الشراء من خلالها دون تكلفة إضافية عليك. يتولى البائع الدفع والتوصيل والإرجاع وخدمة العملاء.",
      rights:"جميع الحقوق محفوظة.", view:"زيارة متجر البائع", saved:"المنتجات المحفوظة", noneSaved:"لم تحفظ أي منتج بعد.", noResults:"لا توجد منتجات تطابق بحثك."
    }
  };
  let lang = "en", category = "all";
  const saved = new Set();
  const $ = s => document.querySelector(s);
  const text = (obj) => obj && (obj[lang] || obj.en || Object.values(obj)[0]) || "";
  function render() {
    const query = ($("#search").value || "").trim().toLowerCase();
    const list = products.filter(p => (category === "all" || p.category === category) &&
      (!query || [text(p.name), text(p.description), p.merchant || ""].join(" ").toLowerCase().includes(query)));
    $("#productGrid").innerHTML = list.map(p => {
      const safeUrl = typeof p.affiliateUrl === "string" && /^https:\/\//i.test(p.affiliateUrl);
      const safeImage = typeof p.image === "string" && /^https:\/\//i.test(p.image);
      return `<article class="product-card">
        <div class="product-image">${safeImage ? `<img src="${escapeHtml(p.image)}" alt="">` : `<span>BEY GATE</span>`}
        <button class="save" type="button" data-save="${escapeHtml(p.id)}" aria-label="Save product">${saved.has(p.id) ? "♥" : "♡"}</button></div>
        <div class="product-info"><small>${escapeHtml(p.category || "")}</small><h3>${escapeHtml(text(p.name))}</h3>
        <p>${escapeHtml(text(p.description))}</p><div class="product-bottom"><b>${escapeHtml(p.price || "")}</b>
        ${safeUrl ? `<a class="visit" href="${escapeHtml(p.affiliateUrl)}" target="_blank" rel="sponsored nofollow noopener">${escapeHtml(translations[lang].view)} ↗</a>` : ""}</div>
        <small class="merchant">${escapeHtml(p.merchant || "")}</small></div></article>`;
    }).join("");
    $("#emptyState").hidden = list.length > 0;
    if (!list.length) $("#emptyState p").textContent = products.length ? translations[lang].noResults : translations[lang].emptyText;
    $("#emptyState h3").textContent = products.length ? translations[lang].noResults : translations[lang].emptyTitle;
    $("#savedCount").textContent = saved.size;
  }
  function escapeHtml(value) {
    return String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  }
  function setLanguage(next) {
    lang = translations[next] ? next : "en";
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.body.dir = lang === "ar" ? "rtl" : "ltr";
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const value = translations[lang][el.dataset.i18n];
      if (value) el.innerHTML = value;
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
      const value = translations[lang][el.dataset.i18nPlaceholder];
      if (value) el.placeholder = value;
    });
    render();
  }
  $("#language").addEventListener("change", e => setLanguage(e.target.value));
  $("#search").addEventListener("input", render);
  document.querySelectorAll(".category").forEach(btn => btn.addEventListener("click", () => {
    category = btn.dataset.category;
    document.querySelectorAll(".category").forEach(b => b.classList.toggle("active", b === btn));
    render();
  }));
  $("#productGrid").addEventListener("click", e => {
    const button = e.target.closest("[data-save]");
    if (!button) return;
    const id = button.dataset.save;
    saved.has(id) ? saved.delete(id) : saved.add(id);
    render();
  });
  $("#savedButton").addEventListener("click", () => {
    const names = products.filter(p => saved.has(p.id)).map(p => text(p.name));
    alert(names.length ? translations[lang].saved + ":\n" + names.join("\n") : translations[lang].noneSaved);
  });
  $("#year").textContent = new Date().getFullYear();
  setLanguage("en");
})();
