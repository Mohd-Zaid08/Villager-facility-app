(function () {
  const STORAGE_KEY = "gramseva_demo_providers_v1";
  const CALLS_KEY = "gramseva_demo_calls_v1";
  const SESSION_KEY = "gramseva_demo_session_v1";

  const CATEGORIES = [
    { id: "all", icon: "🏘️", en: "All", hi: "सभी" },
    { id: "plumber", icon: "🔧", en: "Plumber", hi: "प्लंबर" },
    { id: "electrician", icon: "⚡", en: "Electrician", hi: "इलेक्ट्रीशियन" },
    { id: "puncture", icon: "🛞", en: "Tyre Puncture", hi: "टायर पंचर" },
    { id: "mechanic", icon: "🛠️", en: "Mechanic", hi: "मैकेनिक" },
    { id: "painter", icon: "🎨", en: "Painter", hi: "पेंटर" },
    { id: "cyber", icon: "💻", en: "Cyber Cafe", hi: "साइबर कैफे" },
    { id: "maid", icon: "🧹", en: "Maid & Help", hi: "घरेलू मदद" },
    { id: "other", icon: "🧰", en: "Other Works", hi: "अन्य काम" }
  ];

  // Sample demo providers (placeholder data for prototype testing only)
  const SEED_PROVIDERS = [
    { id: "demo-1", name: "Sample Plumber A", category: "plumber", village: "Rampur (221001)", phone: "9000000101", skill: "Pipe leaks, tap fitting, tank connection", available: true, ratingSum: 24, ratingCount: 5, sample: true },
    { id: "demo-2", name: "Sample Electrician B", category: "electrician", village: "Rampur (221001)", phone: "9000000102", skill: "House wiring, fan & inverter setup", available: true, ratingSum: 19, ratingCount: 4, sample: true },
    { id: "demo-3", name: "Sample Puncture Shop", category: "puncture", village: "Kishanpur (221002)", phone: "9000000103", skill: "Bike, auto, and tractor tyre puncture", available: true, ratingSum: 14, ratingCount: 3, sample: true },
    { id: "demo-4", name: "Sample Mechanic Hub", category: "mechanic", village: "Sitapur Road (221003)", phone: "9000000104", skill: "Two-wheeler & water pump engine repair", available: false, ratingSum: 18, ratingCount: 4, sample: true },
    { id: "demo-5", name: "Sample Home Painter", category: "painter", village: "Rampur (221001)", phone: "9000000105", skill: "Whitewash, wall paint, waterproof coat", available: true, ratingSum: 15, ratingCount: 3, sample: true },
    { id: "demo-6", name: "Sample Cyber Cafe", category: "cyber", village: "Kishanpur (221002)", phone: "9000000106", skill: "Online forms, printouts, KYC & tickets", available: true, ratingSum: 25, ratingCount: 5, sample: true },
    { id: "demo-7", name: "Sample Domestic Help", category: "maid", village: "Rampur (221001)", phone: "9000000107", skill: "Daily cleaning & kitchen assistance", available: true, ratingSum: 14, ratingCount: 3, sample: true },
    { id: "demo-8", name: "Sample Carpenter Works", category: "other", village: "Sitapur Road (221003)", phone: "9000000108", skill: "Door repair, furniture, welding & labour", available: true, ratingSum: 9, ratingCount: 2, sample: true }
  ];

  const I18N = {
    en: {
      brandSub: "Rural Local Services Prototype",
      demoBanner: "Demo Prototype: Sample listings shown below for investor walkthrough. Register your own provider to test live updates!",
      loginHeading: "Welcome to GramSeva",
      loginDesc: "Enter your mobile number and village to find or offer local services.",
      lblLoginPhone: "Mobile Number (10 digits)",
      lblLoginVillage: "Your Village / Block / PIN",
      lblLoginRole: "Continue As",
      loginBtn: "Continue to App (Demo Login)",
      logoutBtn: "Logout",
      tabCustomer: "Find Service (Customer)",
      tabProvider: "Offer Service (Provider)",
      lblLocation: "Village / Block / PIN Code",
      lblKeyword: "Search Name or Skill",
      resetFilterBtn: "Reset",
      lblOnlyAvail: "Show available only",
      regHeading: "Register Your Service",
      regDesc: "Add your trade so nearby villagers can call you directly with zero middlemen.",
      lblPName: "Full Name / Shop Name",
      lblPCat: "Service Category",
      lblPVillage: "Base Village / Block / PIN",
      lblPPhone: "Contact Number",
      lblPSkill: "Work Details (short)",
      registerBtn: "Publish My Listing",
      dashHeading: "Provider Dashboard",
      lblStatTotal: "Total Listings",
      lblStatAvail: "Available Now",
      lblStatCalls: "Demo Calls",
      myListNote: "Toggle availability anytime. Changes update immediately in the Customer view.",
      callNow: "Call Now",
      rateBtn: "Rate",
      avail: "Available",
      busy: "Busy",
      toggleAvail: "Mark Available",
      toggleBusy: "Mark Busy",
      deleteBtn: "Remove",
      noMatch: "No nearby providers match your filter yet. Try clearing the search or add one from the Provider tab."
    },
    hi: {
      brandSub: "ग्रामीण लोकल सर्विस प्रोटोटाइप",
      demoBanner: "डेमो प्रोटोटाइप: यहाँ नमूना (सैंपल) लिस्टिंग दिखाई गई हैं। लाइव टेस्ट के लिए Provider टैब से नया नाम जोड़ें!",
      loginHeading: "GramSeva में आपका स्वागत है",
      loginDesc: "आस-पास की सुविधा खोजने या देने के लिए अपना मोबाइल नंबर और गाँव डालें।",
      lblLoginPhone: "मोबाइल नंबर (10 अंक)",
      lblLoginVillage: "आपका गाँव / ब्लॉक / पिन कोड",
      lblLoginRole: "किस रूप में जुड़ें",
      loginBtn: "ऐप शुरू करें (डेमो लॉगिन)",
      logoutBtn: "लॉगआउट",
      tabCustomer: "सुविधा खोजें (ग्राहक)",
      tabProvider: "सुविधा दें (कारीगर)",
      lblLocation: "गाँव / ब्लॉक / पिन कोड",
      lblKeyword: "नाम या काम खोजें",
      resetFilterBtn: "रीसेट",
      lblOnlyAvail: "सिर्फ उपलब्ध दिखाएं",
      regHeading: "अपनी सर्विस रजिस्टर करें",
      regDesc: "अपना काम जोड़ें ताकि आस-पास के ग्रामीण बिना बिचौलिए सीधे कॉल कर सकें।",
      lblPName: "पूरा नाम / दुकान का नाम",
      lblPCat: "काम की श्रेणी",
      lblPVillage: "गाँव / ब्लॉक / पिन कोड",
      lblPPhone: "संपर्क नंबर",
      lblPSkill: "काम का विवरण",
      registerBtn: "लिस्टिंग पब्लिश करें",
      dashHeading: "प्रोवाइडर डैशबोर्ड",
      lblStatTotal: "कुल लिस्टिंग",
      lblStatAvail: "अभी उपलब्ध",
      lblStatCalls: "डेमो कॉल्स",
      myListNote: "स्थिति कभी भी बदलें — ग्राहक टैब में तुरंत अपडेट दिखेगा।",
      callNow: "कॉल करें",
      rateBtn: "रेट करें",
      avail: "उपलब्ध",
      busy: "व्यस्त",
      toggleAvail: "उपलब्ध करें",
      toggleBusy: "व्यस्त करें",
      deleteBtn: "हटाएं",
      noMatch: "इस खोज के लिए अभी कोई कारीगर नहीं मिला। फ़िल्टर हटाएं या Provider टैब से जोड़ें।"
    }
  };

  function safeGet(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function safeSet(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch (e) {
      // Ignore storage errors in restricted previews
    }
  }

  let lang = "en";
  let activeCategory = "all";
  let providers = safeGet(STORAGE_KEY, null);
  if (!Array.isArray(providers) || providers.length === 0) {
    providers = SEED_PROVIDERS.slice();
    safeSet(STORAGE_KEY, providers);
  }
  let demoCalls = Number(safeGet(CALLS_KEY, 0)) || 0;
  let session = safeGet(SESSION_KEY, null);
  let ratingTargetId = null;
  let selectedStar = 5;

  const $ = (id) => document.getElementById(id);

  function t(key) {
    return (I18N[lang] && I18N[lang][key]) || I18N.en[key] || key;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function showToast(msg) {
    const el = $("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => el.classList.remove("show"), 2600);
  }

  function catLabel(catId) {
    const c = CATEGORIES.find((x) => x.id === catId);
    if (!c) return catId;
    return c.icon + " " + (lang === "hi" ? c.hi : c.en);
  }

  function avgRating(p) {
    if (!p.ratingCount) return "New";
    return (p.ratingSum / p.ratingCount).toFixed(1) + " ★ (" + p.ratingCount + ")";
  }

  function applyLanguage() {
    [
      "brandSub", "demoBanner", "loginHeading", "loginDesc", "lblLoginPhone",
      "lblLoginVillage", "lblLoginRole", "loginBtn", "logoutBtn", "tabCustomer",
      "tabProvider", "lblLocation", "lblKeyword", "resetFilterBtn", "lblOnlyAvail",
      "regHeading", "regDesc", "lblPName", "lblPCat", "lblPVillage", "lblPPhone",
      "lblPSkill", "registerBtn", "dashHeading", "lblStatTotal", "lblStatAvail",
      "lblStatCalls", "myListNote"
    ].forEach((id) => {
      if ($(id)) $(id).textContent = t(id);
    });
    populateCategorySelect();
    renderCategories();
    renderProviders();
    renderManageList();
  }

  function populateCategorySelect() {
    const sel = $("pCategory");
    const prev = sel.value;
    sel.innerHTML = CATEGORIES.filter((c) => c.id !== "all")
      .map((c) => `<option value="${c.id}">${c.icon} ${lang === "hi" ? c.hi : c.en}</option>`)
      .join("");
    if (prev) sel.value = prev;
  }

  function renderCategories() {
    const grid = $("categoryGrid");
    grid.innerHTML = CATEGORIES.map((c) => {
      const cls = c.id === activeCategory ? "cat-pill active" : "cat-pill";
      return `<button type="button" class="${cls}" data-cat="${c.id}">
        <span class="cat-icon">${c.icon}</span>
        <span class="cat-name">${lang === "hi" ? c.hi : c.en}</span>
      </button>`;
    }).join("");

    grid.querySelectorAll(".cat-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCategory = btn.getAttribute("data-cat");
        renderCategories();
        renderProviders();
      });
    });
  }

  function renderProviders() {
    const loc = $("locationInput").value.trim().toLowerCase();
    const kw = $("keywordInput").value.trim().toLowerCase();
    const onlyAvail = $("onlyAvailable").checked;

    const filtered = providers.filter((p) => {
      if (activeCategory !== "all" && p.category !== activeCategory) return false;
      if (onlyAvail && !p.available) return false;
      if (loc && !p.village.toLowerCase().includes(loc)) return false;
      if (kw) {
        const hay = (p.name + " " + p.skill + " " + p.category).toLowerCase();
        if (!hay.includes(kw)) return false;
      }
      return true;
    });

    $("resultsCount").textContent =
      (lang === "hi" ? "आस-पास के कारीगर" : "Nearby Providers") + " (" + filtered.length + ")";

    const container = $("providerList");
    if (filtered.length === 0) {
      container.innerHTML = `<div class="empty-state" style="grid-column:1/-1">${t("noMatch")}</div>`;
      return;
    }

    container.innerHTML = filtered.map((p) => {
      const badgeCls = p.available ? "badge badge-avail" : "badge badge-busy";
      const badgeTxt = p.available ? t("avail") : t("busy");
      const sampleTag = p.sample ? `<span class="badge badge-sample">Demo</span>` : "";
      return `<article class="provider-card">
        <div class="p-top">
          <div>
            <div class="p-name">${escapeHtml(p.name)} ${sampleTag}</div>
            <div class="p-meta">${catLabel(p.category)}</div>
          </div>
          <span class="${badgeCls}">${badgeTxt}</span>
        </div>
        <div class="p-info">
          <div>📍 ${escapeHtml(p.village)}</div>
          <div>${escapeHtml(p.skill)}</div>
          <div>📞 ${escapeHtml(p.phone)} &nbsp;·&nbsp; <span class="rating-text">${avgRating(p)}</span></div>
        </div>
        <div class="p-actions">
          <a class="btn btn-primary" href="tel:${escapeHtml(p.phone)}" data-call="${escapeHtml(p.id)}">📞 ${t("callNow")}</a>
          <button class="btn btn-outline" type="button" data-rate="${escapeHtml(p.id)}">${t("rateBtn")}</button>
        </div>
      </article>`;
    }).join("");

    container.querySelectorAll("[data-call]").forEach((el) => {
      el.addEventListener("click", () => {
        demoCalls += 1;
        safeSet(CALLS_KEY, demoCalls);
        updateStats();
        showToast(lang === "hi" ? "डेमो कॉल लॉग की गई!" : "Demo call logged!");
      });
    });

    container.querySelectorAll("[data-rate]").forEach((el) => {
      el.addEventListener("click", () => {
        const id = el.getAttribute("data-rate");
        openRatingModal(id);
      });
    });
  }

  function updateStats() {
    $("statTotal").textContent = String(providers.length);
    $("statAvail").textContent = String(providers.filter((p) => p.available).length);
    $("statCalls").textContent = String(demoCalls);
  }

  function renderManageList() {
    updateStats();
    const list = $("manageList");
    list.innerHTML = providers.map((p) => {
      const toggleTxt = p.available ? t("toggleBusy") : t("toggleAvail");
      const removeBtn = p.sample
        ? ""
        : `<button class="btn btn-outline" style="padding:6px 10px;font-size:12px;color:var(--danger)" type="button" data-del="${escapeHtml(p.id)}">${t("deleteBtn")}</button>`;
      return `<div class="my-item">
        <div>
          <div style="font-weight:700;font-size:14px;color:var(--bg-dark)">${escapeHtml(p.name)}</div>
          <div style="font-size:12px;color:var(--muted)">${catLabel(p.category)} · ${escapeHtml(p.village)} · ${avgRating(p)}</div>
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap">
          <button class="btn btn-outline" style="padding:6px 10px;font-size:12px" type="button" data-toggle="${escapeHtml(p.id)}">${toggleTxt}</button>
          ${removeBtn}
        </div>
      </div>`;
    }).join("");

    list.querySelectorAll("[data-toggle]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-toggle");
        providers = providers.map((p) => (p.id === id ? Object.assign({}, p, { available: !p.available }) : p));
        safeSet(STORAGE_KEY, providers);
        renderManageList();
        renderProviders();
        showToast(lang === "hi" ? "स्थिति अपडेट हो गई" : "Availability updated");
      });
    });

    list.querySelectorAll("[data-del]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-del");
        providers = providers.filter((p) => p.id !== id);
        safeSet(STORAGE_KEY, providers);
        renderManageList();
        renderProviders();
        showToast(lang === "hi" ? "लिस्टिंग हटा दी गई" : "Listing removed");
      });
    });
  }

  function setRole(role) {
    const isCustomer = role === "customer";
    $("tabCustomer").classList.toggle("active", isCustomer);
    $("tabProvider").classList.toggle("active", !isCustomer);
    $("customerPane").classList.toggle("hidden", !isCustomer);
    $("providerPane").classList.toggle("hidden", isCustomer);
  }

  function openRatingModal(id) {
    const p = providers.find((x) => x.id === id);
    if (!p) return;
    ratingTargetId = id;
    selectedStar = 5;
    $("rateTargetName").textContent = p.name + " · " + p.village;
    paintStars();
    $("ratingModal").classList.add("open");
  }

  function paintStars() {
    $("starRow").querySelectorAll(".star-btn").forEach((b) => {
      const v = Number(b.getAttribute("data-star"));
      b.classList.toggle("lit", v <= selectedStar);
    });
  }

  function syncSessionUI() {
    if (session) {
      $("loginView").classList.add("hidden");
      $("appView").classList.remove("hidden");
      $("logoutBtn").classList.remove("hidden");
      if (!$("pVillage").value && session.village) $("pVillage").value = session.village;
      if (!$("pPhone").value && session.phone) $("pPhone").value = session.phone;
      setRole(session.role || "customer");
    } else {
      $("loginView").classList.remove("hidden");
      $("appView").classList.add("hidden");
      $("logoutBtn").classList.add("hidden");
    }
  }

  // Event listeners
  $("langToggle").addEventListener("click", () => {
    lang = lang === "en" ? "hi" : "en";
    applyLanguage();
  });

  $("loginForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const phone = $("loginPhone").value.replace(/\D/g, "");
    const village = $("loginVillage").value.trim();
    const role = $("loginRole").value;
    if (phone.length < 10) {
      showToast(lang === "hi" ? "कृपया 10 अंकों का नंबर डालें" : "Please enter a 10-digit mobile number");
      return;
    }
    session = { phone, village, role };
    safeSet(SESSION_KEY, session);
    syncSessionUI();
    showToast(lang === "hi" ? "डेमो लॉगिन सफल!" : "Signed in to demo mode!");
  });

  $("logoutBtn").addEventListener("click", () => {
    session = null;
    safeSet(SESSION_KEY, null);
    syncSessionUI();
  });

  $("tabCustomer").addEventListener("click", () => setRole("customer"));
  $("tabProvider").addEventListener("click", () => setRole("provider"));

  $("locationInput").addEventListener("input", renderProviders);
  $("keywordInput").addEventListener("input", renderProviders);
  $("onlyAvailable").addEventListener("change", renderProviders);
  $("resetFilterBtn").addEventListener("click", () => {
    $("locationInput").value = "";
    $("keywordInput").value = "";
    $("onlyAvailable").checked = false;
    activeCategory = "all";
    renderCategories();
    renderProviders();
  });

  $("registerForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = $("pName").value.trim();
    const category = $("pCategory").value;
    const village = $("pVillage").value.trim();
    const phone = $("pPhone").value.replace(/\D/g, "");
    const skill = $("pSkill").value.trim();
    if (phone.length < 10) {
      showToast(lang === "hi" ? "सही 10 अंकों का संपर्क नंबर डालें" : "Enter a valid 10-digit contact number");
      return;
    }
    const newEntry = {
      id: "user-" + Date.now(),
      name,
      category,
      village,
      phone,
      skill,
      available: true,
      ratingSum: 0,
      ratingCount: 0,
      sample: false
    };
    providers.unshift(newEntry);
    safeSet(STORAGE_KEY, providers);
    $("registerForm").reset();
    renderManageList();
    renderProviders();
    showToast(lang === "hi" ? "आपकी लिस्टिंग लाइव हो गई!" : "Listing published to Customer view!");
  });

  $("starRow").querySelectorAll(".star-btn").forEach((b) => {
    b.addEventListener("click", () => {
      selectedStar = Number(b.getAttribute("data-star"));
      paintStars();
    });
  });

  $("cancelRateBtn").addEventListener("click", () => {
    $("ratingModal").classList.remove("open");
    ratingTargetId = null;
  });

  $("saveRateBtn").addEventListener("click", () => {
    if (!ratingTargetId) return;
    providers = providers.map((p) =>
      p.id === ratingTargetId
        ? Object.assign({}, p, { ratingSum: p.ratingSum + selectedStar, ratingCount: p.ratingCount + 1 })
        : p
    );
    safeSet(STORAGE_KEY, providers);
    $("ratingModal").classList.remove("open");
    ratingTargetId = null;
    renderProviders();
    renderManageList();
    showToast(lang === "hi" ? "रेटिंग सेव हो गई!" : "Thanks! Rating saved.");
  });

  // Init
  applyLanguage();
  syncSessionUI();
})();
