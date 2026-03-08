document.addEventListener("DOMContentLoaded", () => {

  /* Mobile Menu */
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const navMenu = document.getElementById("navMenu");
  if (mobileMenuBtn && navMenu) {
    mobileMenuBtn.addEventListener("click", function () {
      navMenu.classList.toggle("show");
      this.setAttribute("aria-expanded", navMenu.classList.contains("show"));
    });
    document.addEventListener("click", (e) => {
      if (!mobileMenuBtn.contains(e.target) && !navMenu.contains(e.target)) {
        navMenu.classList.remove("show");
      }
    });
  }

  /* Product filtering */
  const categoryBtns = document.querySelectorAll(".category-btn");
  const productsGrid = document.getElementById("productsGrid");
  if (categoryBtns.length && productsGrid) {
    categoryBtns.forEach(btn => {
      btn.addEventListener("click", function () {
        categoryBtns.forEach(b => b.classList.remove("active"));
        this.classList.add("active");
        const category = this.dataset.category;
        productsGrid.classList.add("loading");
        setTimeout(() => {
          productsGrid.querySelectorAll(".product-card").forEach(card => {
            card.style.display = category === "all" || card.dataset.category === category ? "" : "none";
          });
          productsGrid.querySelectorAll("[data-category-header]").forEach(hdr => {
            hdr.style.display = category === "all" || hdr.dataset.categoryHeader === category ? "" : "none";
          });
          productsGrid.classList.remove("loading");
        }, 250);
      });
    });
  }

  /* Add to Cart feedback */
  document.addEventListener("click", function (e) {
    if (e.target.classList.contains("add-to-cart")) {
      const btn = e.target;
      btn.textContent = "✓ Ajouté !";
      btn.style.background = "linear-gradient(135deg,#4CAF50,#2E7D32)";
      setTimeout(() => { btn.textContent = "Ajouter"; btn.style.background = ""; }, 1600);
    }
  });

  /* Intersection Observer for fade-in */
  const fadeEls = document.querySelectorAll(".fade-in");
  if (fadeEls.length) {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.style.opacity = "1"; e.target.style.transform = "translateY(0)"; obs.unobserve(e.target); }
      });
    }, { threshold: 0.1 });
    fadeEls.forEach(el => obs.observe(el));
  }

  /* Search */
  const searchInput = document.getElementById("searchInput");
  if (searchInput) {
    const PRODUCTS = [
      { name: "Mystéria Nuit Ombrée", url: "product-detail.html" },
      { name: "Black Orchid Dupe",    url: "product-detail.html" },
      { name: "Rosée Céleste",        url: "product-detail.html" },
      { name: "Aqua d'Eros",          url: "product-detail.html" },
      { name: "Lotion Corps Vanille",  url: "products.html#lotions-section" },
      { name: "Lotion Corps Rose",     url: "products.html#lotions-section" },
      { name: "Lait Corps Coco & Jasmin", url: "products.html#lotions-section" },
      { name: "Gommage Corps Café",    url: "products.html#scrubs-section" },
      { name: "Gommage Sucre & Miel",  url: "products.html#scrubs-section" },
    ];
    const norm = s => s?.toString().toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu,"").trim();
    const findMatches = q => {
      const qn = norm(q); if (!qn) return [];
      return PRODUCTS.filter(p => norm(p.name).includes(qn));
    };
    let suggestionBox;
    const renderSuggestions = items => {
      if (!suggestionBox) {
        suggestionBox = document.createElement("div");
        Object.assign(suggestionBox.style, { position:"fixed",zIndex:"9999",background:"#fff",border:"1px solid rgba(201,169,138,.3)",borderRadius:"12px",boxShadow:"0 8px 24px rgba(42,31,26,.12)",padding:"6px",maxHeight:"240px",overflowY:"auto",display:"none",fontFamily:"'Jost',sans-serif",fontSize:".86rem" });
        document.body.appendChild(suggestionBox);
      }
      if (!items.length) { suggestionBox.style.display = "none"; return; }
      const r = searchInput.getBoundingClientRect();
      suggestionBox.style.left = r.left + "px";
      suggestionBox.style.top = (r.bottom + 6) + "px";
      suggestionBox.style.width = r.width + "px";
      suggestionBox.innerHTML = "";
      items.slice(0,6).forEach(p => {
        const row = document.createElement("div");
        row.textContent = p.name;
        Object.assign(row.style, {padding:"8px 12px",cursor:"pointer",borderRadius:"8px",color:"#2a1f1a"});
        row.addEventListener("mouseenter", () => row.style.background = "#f5ebe0");
        row.addEventListener("mouseleave", () => row.style.background = "transparent");
        row.addEventListener("click", () => window.location.href = p.url);
        suggestionBox.appendChild(row);
      });
      suggestionBox.style.display = "block";
    };
    searchInput.addEventListener("input", () => renderSuggestions(findMatches(searchInput.value)));
    searchInput.addEventListener("keydown", e => {
      if (e.key === "Enter") { e.preventDefault(); const m = findMatches(searchInput.value); if (m.length) window.location.href = m[0].url; }
      if (e.key === "Escape") renderSuggestions([]);
    });
    document.addEventListener("click", e => { if (suggestionBox && e.target !== searchInput && !suggestionBox.contains(e.target)) suggestionBox.style.display = "none"; });
  }
});
