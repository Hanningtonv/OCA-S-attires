// Replace with OCA'S actual WhatsApp number (no '+' or spaces)
const WHATSAPP_NUMBER = "254705414140";

// Full Attire Catalog Data (Footwear first + original starter items + all uploaded items)
const PRODUCTS = [
  {
    id: 1,
    name: "Classic White Low-Top Sneakers",
    category: "footwear",
    price: 3800,
    badge: "Bestseller",
    fabric: "Leather Upper",
    sizes: ["EU 37", "EU 38", "EU 39", "EU 40", "EU 41", "EU 42", "EU 43", "EU 44"],
    colors: ["White"],
    image: "air-white.jpeg",
    description: "Clean everyday low-top sneakers with crisp paneling and comfortable cushioning."
  },
  {
    id: 2,
    name: "Retro Gum-Sole Court Sneakers",
    category: "footwear",
    price: 3600,
    badge: "In Stock",
    fabric: "Synthetic Leather",
    sizes: ["EU 37", "EU 38", "EU 39", "EU 40", "EU 41", "EU 42"],
    colors: ["White / Black / Gum"],
    image: "s1.jpeg",
    description: "Slim court-style sneakers finished with contrasting stripes and a durable gum sole."
  },
  {
    id: 3,
    name: "Layered Mocha Runners",
    category: "footwear",
    price: 4200,
    badge: "Trending",
    fabric: "Mesh & Leather",
    sizes: ["EU 39", "EU 40", "EU 41", "EU 42", "EU 43", "EU 44", "EU 45"],
    colors: ["Brown / Grey / Black"],
    image: "s2.jpeg",
    description: "Structured multi-panel runners built for all-day comfort and street wear."
  },
  {
    id: 4,
    name: "Low-Top Suede Accent Sneakers",
    category: "footwear",
    price: 4500,
    badge: "New",
    fabric: "Suede & Leather",
    sizes: ["EU 38", "EU 39", "EU 40", "EU 41", "EU 42", "EU 43", "EU 44"],
    colors: ["Mocha / Black / Cream"],
    image: "s3.jpeg",
    description: "Statement low-top sneakers with contrasting overlays and extra lace options."
  },
  {
    id: 5,
    name: "Junior Strap Sneakers",
    category: "footwear",
    price: 2500,
    badge: "In Stock",
    fabric: "PU & Mesh",
    sizes: ["EU 28", "EU 30", "EU 32", "EU 34", "EU 36"],
    colors: ["Black / Silver / White"],
    image: "s4.jpeg",
    description: "Supportive kids' sneakers with a strap closure for quick wear."
  },
  {
    id: 6,
    name: "Air Cushion Coral & Blush Runners",
    category: "footwear",
    price: 4100,
    badge: "In Stock",
    fabric: "Leather & Mesh",
    sizes: ["EU 37", "EU 38", "EU 39", "EU 40", "EU 41"],
    colors: ["White / Blush / Coral"],
    image: "s5.jpeg",
    description: "Lightweight cushioned runners with bold color accents."
  },
  {
    id: 7,
    name: "Double-Buckle Leather Slides",
    category: "footwear",
    price: 2200,
    badge: "In Stock",
    fabric: "Textured Leather",
    sizes: ["EU 39", "EU 40", "EU 41", "EU 42", "EU 43", "EU 44"],
    colors: ["Black", "Brown"],
    image: "s6.jpeg",
    description: "Easy slip-on slides with adjustable twin buckles and contoured footbeds."
  },
  {
    id: 8,
    name: "Strappy Block Heels",
    category: "footwear",
    price: 3400,
    badge: "In Stock",
    fabric: "Faux Leather",
    sizes: ["EU 36", "EU 37", "EU 38", "EU 39", "EU 40", "EU 41"],
    colors: ["White"],
    image: "s7.jpeg",
    description: "Square-toe strappy heels with a sturdy block heel for dinners and events."
  },
  {
    id: 9,
    name: "Executive 3-Piece Navy Suit",
    category: "official",
    price: 12500,
    badge: "In Stock",
    fabric: "Wool Blend",
    sizes: ["S", "M", "L", "XL", "XXL", "Custom"],
    colors: ["Navy Blue", "Charcoal", "Black"],
    image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=80",
    description: "Sharp tailored 3-piece suit ideal for corporate meetings, weddings, and formal events."
  },
  {
    id: 10,
    name: "Crisp Official Dress Shirt",
    category: "official",
    price: 2200,
    badge: "In Stock",
    fabric: "100% Cotton",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["White", "Sky Blue", "Black"],
    image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=800&q=80",
    description: "Breathable slim-fit official shirt with reinforced collar and cuffs."
  },
  {
    id: 11,
    name: "Essential Heavyweight Hoodie",
    category: "streetwear",
    price: 2800,
    badge: "Trending",
    fabric: "Fleece Cotton",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Black", "Cream", "Olive"],
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=800&q=80",
    description: "Warm oversized streetwear hoodie with kangaroo pocket and brushed interior."
  },
  {
    id: 12,
    name: "Everyday Graphic Tee",
    category: "casual",
    price: 1200,
    badge: "In Stock",
    fabric: "Heavy Cotton",
    sizes: ["S", "M", "L", "XL"],
    colors: ["White", "Black", "Sand"],
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80",
    description: "Soft drop-shoulder casual t-shirt built for daily comfort."
  },
  {
    id: 13,
    name: "High-Rise Wide-Leg Denim Jeans",
    category: "casual",
    price: 2400,
    badge: "In Stock",
    fabric: "Cotton Denim",
    sizes: ["26", "28", "30", "32", "34"],
    colors: ["Vintage Wash Blue"],
    image: "tr1.jpeg",
    description: "Relaxed full-length denim trousers with a flattering high waist."
  },
  {
    id: 14,
    name: "Satin Evening Maxi Dress",
    category: "dresses",
    price: 5800,
    badge: "New",
    fabric: "Silk Satin",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Champagne Gold", "Emerald", "Black"],
    image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=800&q=80",
    description: "Elegant floor-length satin gown designed for dinners, galas, and weddings."
  },
  {
    id: 15,
    name: "Ankara Print Two-Piece Set",
    category: "traditional",
    price: 4500,
    badge: "In Stock",
    fabric: "Authentic Kitenge",
    sizes: ["S", "M", "L", "XL", "Custom"],
    colors: ["Gold/Black Print", "Multi-color"],
    image: "https://images.unsplash.com/photo-1590736969955-71cc94801759?auto=format&fit=crop&w=800&q=80",
    description: "Vibrant modern-cut Ankara set perfect for cultural events and weekend outings."
  },
  {
    id: 16,
    name: "Pro Performance Gym Set",
    category: "sportswear",
    price: 3200,
    badge: "In Stock",
    fabric: "Breathable Polyester",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Black", "Grey", "Navy"],
    image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=800&q=80",
    description: "Sweat-wicking activewear engineered for training, running, and sports."
  },
  {
    id: 17,
    name: "Silk Comfort Pyjama Set",
    category: "loungewear",
    price: 2600,
    badge: "In Stock",
    fabric: "Satin Silk",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Black", "Gold", "Burgundy"],
    image: "https://images.unsplash.com/photo-1583846783214-7229a91b20ed?auto=format&fit=crop&w=800&q=80",
    description: "Ultra-soft button-down loungewear set for restful nights."
  },
  {
    id: 18,
    name: "Kids Classic Party Outfit",
    category: "kids",
    price: 2400,
    badge: "In Stock",
    fabric: "Soft Cotton Blend",
    sizes: ["2-3 Yrs", "4-5 Yrs", "6-8 Yrs", "9-11 Yrs"],
    colors: ["Beige", "Navy", "Pink"],
    image: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=800&q=80",
    description: "Comfortable, stylish outfit tailored for kids' birthdays and family events."
  },
  {
    id: 19,
    name: "Junior Tee & Camo Jogger Set",
    category: "kids",
    price: 2300,
    badge: "In Stock",
    fabric: "Cotton Blend",
    sizes: ["2-3 Yrs", "4-5 Yrs", "6-8 Yrs", "9-11 Yrs"],
    colors: ["Black / Camo"],
    image: "kid1.jpeg",
    description: "Everyday kids' outfit pairing a soft black tee with cuffed camo joggers."
  },
  {
    id: 20,
    name: "Leather Belt & Tie Combo",
    category: "accessories",
    price: 1800,
    badge: "In Stock",
    fabric: "Genuine Leather & Silk",
    sizes: ["Standard"],
    colors: ["Black/Gold", "Brown/Navy"],
    image: "https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?auto=format&fit=crop&w=800&q=80",
    description: "Finish your official look with a durable belt and matching silk tie."
  },
  {
    id: 21,
    name: "Pleated Bow Tote Bag — Noir",
    category: "accessories",
    price: 2800,
    badge: "In Stock",
    fabric: "Structured PU",
    sizes: ["Standard"],
    colors: ["Black"],
    image: "bag1.jpeg",
    description: "Structured shoulder tote accented with a clean bow detail."
  },
  {
    id: 22,
    name: "Pleated Bow Tote Bag — Cream & Black",
    category: "accessories",
    price: 2800,
    badge: "Trending",
    fabric: "Structured PU",
    sizes: ["Standard"],
    colors: ["Cream / Black"],
    image: "bag2.jpeg",
    description: "Two-tone pleated tote bag that pairs effortlessly with office and casual looks."
  },
  {
    id: 23,
    name: "Pleated Bow Tote Bag — Camel & Cream",
    category: "accessories",
    price: 2800,
    badge: "New",
    fabric: "Structured PU",
    sizes: ["Standard"],
    colors: ["Camel / Cream"],
    image: "bag3.jpeg",
    description: "Warm-toned structured handbag with matching straps and bow trim."
  },
  {
    id: 24,
    name: "Plum Damask Quilted Duvet",
    category: "loungewear",
    price: 4400,
    badge: "In Stock",
    fabric: "Quilted Microfiber",
    sizes: ["5x6", "6x6"],
    colors: ["Plum / Beige"],
    image: "duv1.jpeg",
    description: "Warm quilted duvet with ornate damask striping for cozy bedrooms."
  },
  {
    id: 25,
    name: "Berry Botanical Quilted Duvet",
    category: "loungewear",
    price: 4600,
    badge: "New",
    fabric: "Quilted Microfiber",
    sizes: ["5x6", "6x6"],
    colors: ["Berry / Ivory"],
    image: "duv2.jpeg",
    description: "Soft reversible-style quilted duvet featuring leaf motifs and piped edges."
  },
  {
    id: 26,
    name: "Slate Geometric Quilted Duvet",
    category: "loungewear",
    price: 4500,
    badge: "In Stock",
    fabric: "Quilted Microfiber",
    sizes: ["5x6", "6x6"],
    colors: ["Charcoal / Sand"],
    image: "duv3.jpeg",
    description: "Modern textured quilted duvet with clean contrast panels."
  },
  {
    id: 27,
    name: "Botanical Sketch Bedding Set",
    category: "loungewear",
    price: 3900,
    badge: "In Stock",
    fabric: "Brushed Microfiber",
    sizes: ["5x6", "6x6"],
    colors: ["Blush / Espresso"],
    image: "b1.jpeg",
    description: "Soft folded bedding set with delicate line-art motifs for a calm bedroom setup."
  },
  {
    id: 28,
    name: "Floral Teal Bedding Set",
    category: "loungewear",
    price: 4100,
    badge: "New",
    fabric: "Brushed Microfiber",
    sizes: ["5x6", "6x6"],
    colors: ["Ivory / Teal"],
    image: "b2.jpeg",
    description: "Crisp ivory bedding featuring botanical blue and teal blooms."
  },
  {
    id: 29,
    name: "Branch Print Bedding Set",
    category: "loungewear",
    price: 3900,
    badge: "In Stock",
    fabric: "Brushed Microfiber",
    sizes: ["5x6", "6x6"],
    colors: ["Navy / White"],
    image: "b3.jpeg",
    description: "Deep navy bedding set with minimalist white branch graphics."
  }
];

// Size Guide Data
const SIZE_DATA = {
  men: [
    ["S", "36–38", "30–32", "36–38", "27"],
    ["M", "38–40", "32–34", "38–40", "28"],
    ["L", "40–42", "34–36", "40–42", "29"],
    ["XL", "42–44", "36–38", "42–44", "30"],
    ["XXL", "44–46", "38–40", "44–46", "31"]
  ],
  women: [
    ["XS", "31–33", "24–26", "34–36", "24"],
    ["S", "33–35", "26–28", "36–38", "25"],
    ["M", "35–37", "28–30", "38–40", "26"],
    ["L", "37–40", "30–33", "40–43", "27"],
    ["XL", "40–43", "33–36", "43–46", "28"]
  ],
  unisex: [
    ["S", "38", "30", "38", "27"],
    ["M", "40", "32", "40", "28"],
    ["L", "43", "35", "43", "29.5"],
    ["XL", "46", "38", "46", "30.5"],
    ["XXL", "49", "41", "49", "31.5"]
  ]
};

document.addEventListener("DOMContentLoaded", () => {
  // Mobile Navigation Toggle
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      navLinks.classList.toggle("open");
    });
  }

  // Render Featured Products on Home Page
  const featuredGrid = document.getElementById("featuredGrid");
  if (featuredGrid) {
    renderProducts(PRODUCTS.slice(0, 6), featuredGrid);
  }

  // Catalog Page Logic (Search, Filter, Sort)
  const catalogGrid = document.getElementById("catalogGrid");
  if (catalogGrid) {
    const searchInput = document.getElementById("searchInput");
    const sortSelect = document.getElementById("sortSelect");
    const filterButtons = document.querySelectorAll(".filter-btn");
    const noResults = document.getElementById("noResults");

    let activeCategory = new URLSearchParams(window.location.search).get("category") || "all";

    filterButtons.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.category === activeCategory);
      btn.addEventListener("click", () => {
        activeCategory = btn.dataset.category;
        filterButtons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        applyFilters();
      });
    });

    function applyFilters() {
      const term = searchInput.value.toLowerCase().trim();
      let list = PRODUCTS.filter((p) => {
        const matchCat = activeCategory === "all" || p.category === activeCategory;
        const matchText =
          p.name.toLowerCase().includes(term) ||
          p.category.toLowerCase().includes(term) ||
          p.fabric.toLowerCase().includes(term);
        return matchCat && matchText;
      });

      if (sortSelect.value === "low-high") list.sort((a, b) => a.price - b.price);
      if (sortSelect.value === "high-low") list.sort((a, b) => b.price - a.price);

      renderProducts(list, catalogGrid);
      noResults.style.display = list.length === 0 ? "block" : "none";
    }

    searchInput.addEventListener("input", applyFilters);
    sortSelect.addEventListener("change", applyFilters);
    applyFilters();
  }

  // Modal Close
  const modal = document.getElementById("productModal");
  const modalClose = document.getElementById("modalClose");
  if (modal && modalClose) {
    modalClose.addEventListener("click", () => modal.classList.remove("open"));
    modal.addEventListener("click", (e) => {
      if (e.target === modal) modal.classList.remove("open");
    });
  }

  // About Page Size Guide Tabs
  const sizeTableBody = document.getElementById("sizeTableBody");
  if (sizeTableBody) {
    const sizeTabs = document.querySelectorAll(".size-tab");
    function renderSizeTable(key) {
      sizeTableBody.innerHTML = SIZE_DATA[key]
        .map((row) => `<tr>${row.map((cell) => `<td>${cell}</td>`).join("")}</tr>`)
        .join("");
    }
    sizeTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        sizeTabs.forEach((t) => t.classList.remove("active"));
        tab.classList.add("active");
        renderSizeTable(tab.dataset.tab);
      });
    });
    renderSizeTable("men");
  }

  // FAQ Accordions
  document.querySelectorAll(".accordion-header").forEach((btn) => {
    btn.addEventListener("click", () => {
      btn.parentElement.classList.toggle("open");
    });
  });

  // Contact Form -> Opens WhatsApp with pre-filled message
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("name").value.trim();
      const phone = document.getElementById("phone").value.trim();
      const type = document.getElementById("inquiryType").value;
      const message = document.getElementById("message").value.trim();

      const text = `Hello OCA'S!%0AName: ${encodeURIComponent(name)}%0APhone: ${encodeURIComponent(phone)}%0AInquiry: ${encodeURIComponent(type)}%0AMessage: ${encodeURIComponent(message)}`;
      window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, "_blank");

      document.getElementById("formFeedback").textContent = "Redirecting you to WhatsApp to send your inquiry...";
      contactForm.reset();
    });
  }
});

// Helper: Render Product Cards
function renderProducts(list, container) {
  container.innerHTML = list
    .map(
      (p) => `
      <div class="product-card">
        <div class="product-img-wrap">
          <img src="${p.image}" alt="${p.name}">
          <span class="badge">${p.badge}</span>
        </div>
        <div class="product-info">
          <span class="product-cat">${p.category}</span>
          <h3>${p.name}</h3>
          <div class="product-price">KES ${p.price.toLocaleString()}</div>
          <button class="btn btn-dark" onclick="openProductModal(${p.id})">View / Order</button>
        </div>
      </div>`
    )
    .join("");
}

// Helper: Open Product Modal with Dynamic WhatsApp Link
function openProductModal(id) {
  const product = PRODUCTS.find((p) => p.id === id);
  const modal = document.getElementById("productModal");
  const modalBody = document.getElementById("modalBody");
  if (!product || !modal) return;

  modalBody.innerHTML = `
    <img src="${product.image}" alt="${product.name}">
    <div class="modal-details">
      <span class="product-cat">${product.category} • ${product.fabric}</span>
      <h2>${product.name}</h2>
      <div class="modal-price">KES ${product.price.toLocaleString()}</div>
      <p>${product.description}</p>

      <div class="selector-group">
        <label for="modalSize">Select Size</label>
        <select id="modalSize">
          ${product.sizes.map((s) => `<option value="${s}">${s}</option>`).join("")}
        </select>
      </div>

      <div class="selector-group">
        <label for="modalColor">Select Color</label>
        <select id="modalColor">
          ${product.colors.map((c) => `<option value="${c}">${c}</option>`).join("")}
        </select>
      </div>

      <button class="btn btn-gold full-width" id="whatsappOrderBtn">Order on WhatsApp</button>
    </div>
  `;

  document.getElementById("whatsappOrderBtn").addEventListener("click", () => {
    const size = document.getElementById("modalSize").value;
    const color = document.getElementById("modalColor").value;
    const msg = `Hello OCA'S! I'd like to order:%0A- Item: ${encodeURIComponent(product.name)}%0A- Size: ${encodeURIComponent(size)}%0A- Color: ${encodeURIComponent(color)}%0A- Price: KES ${product.price.toLocaleString()}`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, "_blank");
  });

  modal.classList.add("open");
}
