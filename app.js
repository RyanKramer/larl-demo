/* Lake Agassiz Regional Library — Interactive Concept Script
   Lightweight vanilla JavaScript (no external dependencies) */
(function () {
  "use strict";

  const LOCATIONS = [
    { name: "Ada Public Library", type: "branch", county: "Norman", address: "107 E Fourth Ave, Ada, MN 56510", phone: "218-784-4480", email: "ada@larl.org", url: "https://larl.org/locations/ada/", services: ["Public Computers", "Curbside Delivery", "Wireless Printing (Princh)", "State Park Passes", "Storytime", "Wireless Hotspots", "Microfilm Reader", "Proctoring"] },
    { name: "Bagley Public Library", type: "branch", county: "Clearwater", address: "79 Spencer Ave. SW, Bagley, MN 56621", phone: "218-694-6201", email: "bagley@larl.org", url: "https://larl.org/locations/bagley/", services: ["Public Computers", "Curbside Delivery", "Wireless Printing (Princh)", "Legal Kiosk", "State Park Passes", "Wireless Hotspots", "Proctoring"] },
    { name: "Barnesville Public Library", type: "branch", county: "Clay", address: "104 N. Front St., Barnesville, MN 56514", phone: "218-354-2301", email: "barnesville@larl.org", url: "https://larl.org/locations/barnesville/", services: ["Public Computers", "Curbside Delivery", "Wireless Printing (Princh)", "Meeting Rooms", "Storytime", "Wireless Hotspots", "Proctoring"] },
    { name: "Breckenridge Public Library", type: "branch", county: "Wilkin", address: "205 N. Seventh St., Breckenridge, MN 56520", phone: "218-643-2113", email: "breckenridge@larl.org", url: "https://larl.org/locations/breckenridge/", services: ["Public Computers", "Curbside Delivery", "Wireless Printing (Princh)", "Legal Kiosk", "Meeting Rooms", "Storytime", "Wireless Hotspots"] },
    { name: "Climax Public Library", type: "branch", county: "Polk", address: "104 W. Broadway, Climax, MN 56523", phone: "218-857-2455", email: "climax@larl.org", url: "https://larl.org/locations/climax/", services: ["Public Computers", "Curbside Delivery", "Wireless Printing (Princh)", "Meeting Rooms", "Wireless Hotspots", "Proctoring"] },
    { name: "Crookston Public Library", type: "branch", county: "Polk", address: "110 N. Ash, Crookston, MN 56716", phone: "218-281-4522", email: "crookston@larl.org", url: "https://larl.org/locations/crookston/", services: ["Public Computers", "Curbside Delivery", "Wireless Printing (Princh)", "Legal Kiosk", "State Park Passes", "Study Rooms", "Meeting Rooms", "Storytime", "Wireless Hotspots"] },
    { name: "Detroit Lakes Public Library", type: "branch", county: "Becker", address: "1000 Washington Ave., Detroit Lakes, MN 56501", phone: "218-847-2168", email: "detroit@larl.org", url: "https://larl.org/locations/detroitlakes/", services: ["Public Computers", "Curbside Delivery", "Document Shredding", "Wireless Printing (Princh)", "Legal Kiosk", "State Park Passes", "Study Rooms", "Meeting Rooms", "Storytime", "Wireless Hotspots"] },
    { name: "Fertile Public Library", type: "branch", county: "Polk", address: "101 S. Mill St., Fertile, MN 56540", phone: "218-945-6137", email: "fertile@larl.org", url: "https://larl.org/locations/fertile/", services: ["Public Computers", "Curbside Delivery", "Wireless Printing (Princh)", "Legal Kiosk", "Storytime", "Wireless Hotspots", "Proctoring"] },
    { name: "Fosston Public Library", type: "branch", county: "Polk", address: "403 Foss Ave. N., Fosston, MN 56542", phone: "218-435-1320", email: "fosston@larl.org", url: "https://larl.org/locations/fosston/", services: ["Public Computers", "Curbside Delivery", "Wireless Printing (Princh)", "Storytime", "Wireless Hotspots", "Microfilm Reader", "Proctoring"] },
    { name: "Hawley Public Library", type: "branch", county: "Clay", address: "422 Hartford St., Hawley, MN 56549", phone: "218-483-4549", email: "hawley@larl.org", url: "https://larl.org/locations/hawley/", services: ["Public Computers", "Curbside Delivery", "Wireless Printing (Princh)", "Storytime", "Wireless Hotspots", "Proctoring"] },
    { name: "Mahnomen Public Library", type: "branch", county: "Mahnomen", address: "203 S. Main St., Mahnomen, MN 56557", phone: "218-935-2843", email: "mahnomen@larl.org", url: "https://larl.org/locations/mahnomen/", services: ["Public Computers", "Curbside Delivery", "Wireless Printing (Princh)", "State Park Passes", "Wireless Hotspots", "Proctoring"] },
    { name: "McIntosh Public Library", type: "branch", county: "Polk", address: "115 Broadway NW, McIntosh, MN 56556", phone: "218-563-4555", email: "mcintosh@larl.org", url: "https://larl.org/locations/mcintosh/", services: ["Public Computers", "Curbside Delivery", "Wireless Printing (Princh)", "Storytime", "Wireless Hotspots"] },
    { name: "Moorhead Public Library", type: "branch", county: "Clay", address: "450 Center Ave., Moorhead, MN 56560", phone: "218-233-7594", email: "moorhead@larl.org", url: "https://larl.org/locations/moorhead/", services: ["Public Computers", "Curbside Delivery", "Document Shredding", "Notary Services", "Meeting Rooms", "Study Rooms", "Wireless Printing (Princh)", "Storytime", "Wireless Hotspots"] },
    { name: "Cormorant LINK Site", type: "link", county: "Becker", address: "10929 County Hwy 5, Pelican Rapids, MN 56572", phone: "218-439-3072", email: "cormorant@larl.org", url: "https://larl.org/locations/cormorant/", services: ["Public Computers", "Curbside Delivery", "Document Shredding", "Wireless Printing (LINK Sites)", "Storytime", "Wireless Hotspots"] },
    { name: "Frazee LINK Site", type: "link", county: "Becker", address: "305 N Lake Street, Frazee, MN 56544", phone: "218-334-2143", email: "frazee@larl.org", url: "https://larl.org/locations/frazee/", services: ["Public Computers", "Curbside Delivery", "Wireless Printing (LINK Sites)", "Wireless Hotspots", "Scanning"] },
    { name: "Gonvick LINK Site", type: "link", county: "Clearwater", address: "170 Main St., Gonvick, MN 56644", phone: "218-487-6220", email: "gonvick@larl.org", url: "https://larl.org/locations/gonvick/", services: ["Public Computers", "Curbside Delivery", "Wireless Printing (LINK Sites)", "Meeting Rooms", "Wireless Hotspots", "Proctoring"] },
    { name: "Halstad LINK Site", type: "link", county: "Norman", address: "441 Highway 75 S, Halstad, MN 56548", phone: "218-456-2162", email: "halstad@larl.org", url: "https://larl.org/locations/halstad/", services: ["Curbside Delivery", "Wireless Printing (LINK Sites)", "Storytime", "Wireless Hotspots", "Faxing"] },
    { name: "Hendrum LINK Site", type: "link", county: "Norman", address: "308 Main St. E, Hendrum, MN 56550", phone: "218-861-6028", email: "hendrum@larl.org", url: "https://larl.org/locations/hendrum/", services: ["Curbside Delivery", "Wireless Printing (LINK Sites)", "Wireless Hotspots", "Chromebook Use"] },
    { name: "Lake Park LINK Site", type: "link", county: "Becker", address: "1005 1st St, Lake Park, MN 56554", phone: "218-238-5119", email: "lakepark@larl.org", url: "https://larl.org/locations/lakepark/", services: ["Public Computers", "Curbside Delivery", "Wireless Printing (LINK Sites)", "Wireless Hotspots"] },
    { name: "Rothsay LINK Site", type: "link", county: "Wilkin", address: "203 First Ave. SW, Rothsay, MN 56579", phone: "218-867-2637", email: "rothsay@larl.org", url: "https://larl.org/locations/rothsay/", services: ["Curbside Delivery", "Wireless Printing (LINK Sites)", "Wireless Hotspots", "Chromebook Use"] },
    { name: "Twin Valley LINK Site", type: "link", county: "Norman", address: "107 2nd St SW, Twin Valley, MN 56584", phone: "218-584-8355", email: "twinvalley@larl.org", url: "https://larl.org/locations/twin-valley/", services: ["Curbside Delivery", "Wireless Printing (LINK Sites)", "Wireless Hotspots", "Chromebook Use"] },
    { name: "Ulen LINK Site", type: "link", county: "Clay", address: "13 First Street NW, Ulen, MN 56585", phone: "218-596-8800", email: "ulen@larl.org", url: "https://larl.org/locations/ulen/", services: ["Curbside Delivery", "Wireless Printing (LINK Sites)", "Wireless Hotspots", "Chromebook Use"] }
  ];

  const SHELVES = {
    featured: [
      { title: "Savoring the Seasons of the Northern Heartland", author: "Beth Dooley", formats: "Book · eBook", tag: "LARL Pick", color: "#1d5b5e" },
      { title: "Days at the Morisaki Bookshop", author: "Satoshi Yagisawa", formats: "Book · eBook · eAudiobook", tag: "Fiction", color: "#7c4a1d" },
      { title: "We Were the Lucky Ones", author: "Georgia Hunter", formats: "Book · eBook · eAudiobook", tag: "Historical", color: "#2d4a6e" },
      { title: "Stay for a Spell", author: "Amy Coombe", formats: "Book · eBook", tag: "Staff Spotlight", color: "#5b3b6e" },
      { title: "The Cold Dish (Walt Longmire)", author: "Craig Johnson", formats: "Book · eBook · eAudiobook", tag: "Mystery", color: "#3d5238" }
    ],
    heartland: [
      { title: "Savoring the Seasons of the Northern Heartland", author: "Beth Dooley", formats: "Book · eBook", tag: "Minnesota", color: "#1d5b5e" },
      { title: "Ordinary Grace", author: "William Kent Krueger", formats: "Book · eBook · eAudiobook", tag: "MN Author", color: "#2c4c3b" },
      { title: "The Birchbark House", author: "Louise Erdrich", formats: "Book · eBook · eAudiobook", tag: "Indigenous Lit", color: "#80431c" },
      { title: "Braiding Sweetgrass", author: "Robin Wall Kimmerer", formats: "Book · eBook · eAudiobook", tag: "Nature", color: "#1b4d3e" },
      { title: "This Tender Land", author: "William Kent Krueger", formats: "Book · eBook · eAudiobook", tag: "MN Fiction", color: "#34495e" }
    ],
    family: [
      { title: "The Wild Robot", author: "Peter Brown", formats: "Book · eBook · eAudiobook", tag: "Kids", color: "#1e6068" },
      { title: "Dog Man", author: "Dav Pilkey", formats: "Book · Graphic Novel", tag: "Graphic Novel", color: "#8a4b14" },
      { title: "The Birchbark House", author: "Louise Erdrich", formats: "Book · eBook", tag: "Middle Grade", color: "#5c3d2e" },
      { title: "Goodnight, Goodnight, Construction Site", author: "Sherri Duskey Rinker", formats: "Picture Book · Board Book", tag: "Storytime", color: "#2b4d70" },
      { title: "Percy Jackson: The Lightning Thief", author: "Rick Riordan", formats: "Book · eBook · eAudiobook", tag: "Tweens", color: "#4a3b69" }
    ]
  };

  const EVENTS = [
    { title: "Preschool Storytime [Sample Communico Preview]", branch: "Moorhead", audience: "Kids & Families", date: "Tue · 10:30 AM", desc: "Stories, songs, and early literacy activities for preschoolers and caregivers in the children's area." },
    { title: "One-on-One Libby & Device Tech Help [Sample Communico Preview]", branch: "Detroit Lakes", audience: "Tech Help", date: "Wed · 1:00 PM", desc: "Bring your phone, tablet, or e-reader for friendly help setting up Libby, eMagazines, or wireless printing." },
    { title: "Northern Heartland Book Club [Sample Communico Preview]", branch: "Crookston", audience: "Adults", date: "Thu · 6:00 PM", desc: "Monthly community book discussion. Book Club Kits are available to reserve through the Aspen catalog." },
    { title: "After-School Teen Makerspace [Sample Communico Preview]", branch: "Moorhead", audience: "Teens", date: "Thu · 4:00 PM", desc: "Drop-in creative workshop with crafts, board games, and study tables for grades 6–12." },
    { title: "Family Storytime & Craft [Sample Communico Preview]", branch: "Ada", audience: "Kids & Families", date: "Fri · 10:00 AM", desc: "Read-aloud stories and a simple take-home craft for young readers and families." },
    { title: "Coffee & Current Reads [Sample Communico Preview]", branch: "Barnesville", audience: "Adults", date: "Sat · 10:30 AM", desc: "Casual morning meetup to share recent favorites and discover new arrivals from LARL's collection." }
  ];

  // Unified Header Context Switcher
  const contextTabs = document.querySelectorAll(".context-tab");
  const contextStatus = document.getElementById("context-status");
  const platformMessages = {
    web: "Unified Header Preview: Viewing <strong>larl.org</strong> (Main Website)",
    aspen: "Unified Header Preview: Same lightweight CSS header applied on <strong>catalog.larl.org</strong> (Aspen Catalog)",
    communico: "Unified Header Preview: Same lightweight CSS header applied on <strong>larl.libnet.info</strong> (Communico Events)"
  };
  contextTabs.forEach(btn => {
    btn.addEventListener("click", () => {
      const p = btn.getAttribute("data-platform") || "web";
      contextTabs.forEach(t => t.setAttribute("aria-pressed", String(t === btn)));
      if (contextStatus) contextStatus.innerHTML = platformMessages[p] || platformMessages.web;
    });
  });

  // Alert Banner Preview & Dismiss
  const alertBanner = document.getElementById("alert-banner");
  const previewAlertBtn = document.getElementById("preview-alert-btn");
  const dismissAlertBtn = document.getElementById("dismiss-alert-btn");
  if (previewAlertBtn && alertBanner) {
    previewAlertBtn.addEventListener("click", () => {
      const isHidden = alertBanner.hasAttribute("hidden");
      if (isHidden) {
        alertBanner.removeAttribute("hidden");
        previewAlertBtn.textContent = "Hide Alert Banner";
      } else {
        alertBanner.setAttribute("hidden", "");
        previewAlertBtn.textContent = "Preview Alert Banner";
      }
    });
  }
  if (dismissAlertBtn && alertBanner && previewAlertBtn) {
    dismissAlertBtn.addEventListener("click", () => {
      alertBanner.setAttribute("hidden", "");
      previewAlertBtn.textContent = "Preview Alert Banner";
      previewAlertBtn.focus();
    });
  }

  // Mobile Nav Drawer
  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const primaryNav = document.getElementById("primary-nav");
  if (mobileMenuBtn && primaryNav) {
    mobileMenuBtn.addEventListener("click", () => {
      const expanded = mobileMenuBtn.getAttribute("aria-expanded") === "true";
      mobileMenuBtn.setAttribute("aria-expanded", String(!expanded));
      primaryNav.classList.toggle("open", !expanded);
    });
    primaryNav.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        primaryNav.classList.remove("open");
        mobileMenuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Unified Search Bar
  let searchMode = "catalog";
  const modeBtns = document.querySelectorAll(".search-mode-btn");
  const searchForm = document.getElementById("unified-search-form");
  const searchInput = document.getElementById("unified-search-input");
  const searchSubmit = document.getElementById("unified-search-submit");
  const searchHelper = document.getElementById("search-helper");
  const resultsPanel = document.getElementById("search-results-panel");
  const resultsHeading = document.getElementById("search-results-heading");
  const resultsList = document.getElementById("search-results-list");
  const clearSearchBtn = document.getElementById("clear-search-btn");

  const modeConfig = {
    catalog: {
      action: "https://catalog.larl.org/Search/Results",
      param: "lookfor",
      placeholder: "Search books, audiobooks, DVDs, or authors in Aspen...",
      button: "Search Catalog",
      helper: "Searches live in LARL's Aspen catalog (<code>catalog.larl.org</code>). Switch tabs to search Communico events or this site."
    },
    events: {
      action: "https://larl.libnet.info/events",
      param: "term",
      placeholder: "Search storytimes, book clubs, or branch events...",
      button: "Search Events",
      helper: "Searches live in LARL's Communico event calendar (<code>larl.libnet.info</code>) and previews matching programs below."
    },
    website: {
      action: "#locations",
      param: "q",
      placeholder: "Search 22 locations, Libby, State Park Passes, policies...",
      button: "Search Website",
      helper: "Instantly searches LARL locations, services, digital resources, and news on this page."
    }
  };

  function setSearchMode(mode) {
    searchMode = mode;
    const cfg = modeConfig[mode];
    modeBtns.forEach(b => b.setAttribute("aria-selected", String(b.getAttribute("data-mode") === mode)));
    if (searchForm) searchForm.setAttribute("action", cfg.action);
    if (searchInput) {
      searchInput.setAttribute("name", cfg.param);
      searchInput.setAttribute("placeholder", cfg.placeholder);
    }
    if (searchSubmit) searchSubmit.textContent = cfg.button;
    if (searchHelper) searchHelper.innerHTML = cfg.helper;
    if (resultsPanel) resultsPanel.setAttribute("hidden", "");
  }

  modeBtns.forEach(btn => {
    btn.addEventListener("click", () => setSearchMode(btn.getAttribute("data-mode") || "catalog"));
  });

  const SITE_INDEX = [
    ...LOCATIONS.map(l => ({ title: l.name, meta: l.county + " County · " + l.phone, href: l.url, external: true, keywords: l.address + " " + l.services.join(" ") })),
    { title: "Libby by OverDrive (eBooks & Audiobooks)", meta: "Digital Library", href: "https://larl.overdrive.com/", external: true, keywords: "ebooks audiobooks magazines libby overdrive digital" },
    { title: "Get a Free Library Card", meta: "7-County Eligibility", href: "https://larl.org/get-a-library-card/", external: true, keywords: "library card register apply free" },
    { title: "MNLINK Interlibrary Loan", meta: "Statewide Borrowing", href: "https://mnlink.org/", external: true, keywords: "interlibrary loan mnlink borrow statewide" },
    { title: "eLibrary MN Research Databases", meta: "Digital Library", href: "https://elibrarymn.org/", external: true, keywords: "research database homework encyclopedia" },
    { title: "Meeting Room Policy", meta: "Library Services", href: "https://larl.org/policies/meeting-room-policy/", external: true, keywords: "meeting room reserve policy" },
    { title: "Board of Trustees", meta: "About LARL", href: "https://larl.org/trustees/", external: true, keywords: "board trustees meetings agendas minutes" }
  ];

  function renderInstantResults(query) {
    if (!resultsPanel || !resultsList || !resultsHeading) return;
    const q = query.trim().toLowerCase();
    if (!q) {
      resultsPanel.setAttribute("hidden", "");
      return;
    }
    let items = [];
    if (searchMode === "website") {
      items = SITE_INDEX.filter(item =>
        (item.title + " " + item.meta + " " + item.keywords).toLowerCase().includes(q)
      ).slice(0, 8);
    } else if (searchMode === "events") {
      items = EVENTS.filter(ev =>
        (ev.title + " " + ev.branch + " " + ev.audience + " " + ev.desc).toLowerCase().includes(q)
      ).map(ev => ({
        title: ev.title,
        meta: ev.branch + " · " + ev.date,
        href: "https://larl.libnet.info/events?term=" + encodeURIComponent(query),
        external: true
      }));
    }

    resultsList.innerHTML = "";
    if (items.length === 0) {
      resultsHeading.textContent = searchMode === "events"
        ? "No local preview matches — press Search Events for live Communico results"
        : "No instant matches for \"" + query + "\"";
    } else {
      resultsHeading.textContent = items.length + " match" + (items.length === 1 ? "" : "es") + " for \"" + query + "\"";
      items.forEach(item => {
        const li = document.createElement("li");
        li.className = "search-result-item";
        const left = document.createElement("div");
        const title = document.createElement("strong");
        title.textContent = item.title;
        const meta = document.createElement("div");
        meta.className = "search-result-meta";
        meta.textContent = item.meta;
        left.appendChild(title);
        left.appendChild(meta);
        const link = document.createElement("a");
        link.href = item.href;
        link.textContent = "Open →";
        if (item.external) {
          link.target = "_blank";
          link.rel = "noopener";
        }
        li.appendChild(left);
        li.appendChild(link);
        resultsList.appendChild(li);
      });
    }
    resultsPanel.removeAttribute("hidden");
  }

  if (searchForm && searchInput) {
    searchForm.addEventListener("submit", (e) => {
      if (searchMode === "website") {
        e.preventDefault();
        renderInstantResults(searchInput.value);
      }
    });
    searchInput.addEventListener("input", () => {
      if (searchMode === "website" || searchMode === "events") {
        renderInstantResults(searchInput.value);
      }
    });
  }
  if (clearSearchBtn && searchInput && resultsPanel) {
    clearSearchBtn.addEventListener("click", () => {
      searchInput.value = "";
      resultsPanel.setAttribute("hidden", "");
      searchInput.focus();
    });
  }

  // Book Carousel
  const carouselEl = document.getElementById("book-carousel");
  const shelfTabs = document.querySelectorAll("[data-shelf]");
  const prevBtn = document.getElementById("carousel-prev");
  const nextBtn = document.getElementById("carousel-next");

  function renderShelf(shelfKey) {
    if (!carouselEl) return;
    const books = SHELVES[shelfKey] || SHELVES.featured;
    carouselEl.innerHTML = "";
    books.forEach(b => {
      const card = document.createElement("article");
      card.className = "book-card";
      const aspenUrl = "https://catalog.larl.org/Search/Results?lookfor=" + encodeURIComponent(b.title);
      card.innerHTML = `
        <div>
          <div class="book-cover" style="background:${b.color};">
            <span class="book-cover-badge">${b.tag}</span>
            <span class="book-cover-title">${b.title}</span>
          </div>
          <h3 class="book-title">${b.title}</h3>
          <p class="book-author">by ${b.author}</p>
          <div class="book-formats">${b.formats}</div>
        </div>
        <a class="btn btn-secondary btn-sm" href="${aspenUrl}" target="_blank" rel="noopener">Find in Aspen Catalog</a>
      `;
      carouselEl.appendChild(card);
    });
  }

  shelfTabs.forEach(tab => {
    tab.addEventListener("click", () => {
      shelfTabs.forEach(t => t.setAttribute("aria-selected", String(t === tab)));
      renderShelf(tab.getAttribute("data-shelf") || "featured");
    });
  });

  if (prevBtn && carouselEl) {
    prevBtn.addEventListener("click", () => carouselEl.scrollBy({ left: -260, behavior: "smooth" }));
  }
  if (nextBtn && carouselEl) {
    nextBtn.addEventListener("click", () => carouselEl.scrollBy({ left: 260, behavior: "smooth" }));
  }
  renderShelf("featured");

  // Events Filter
  const eventsGrid = document.getElementById("events-grid");
  const eventBranchSel = document.getElementById("event-branch-filter");
  const eventAudSel = document.getElementById("event-audience-filter");
  const resetEventsBtn = document.getElementById("reset-events-btn");

  function renderEvents() {
    if (!eventsGrid) return;
    const branch = eventBranchSel ? eventBranchSel.value : "all";
    const aud = eventAudSel ? eventAudSel.value : "all";
    const filtered = EVENTS.filter(ev =>
      (branch === "all" || ev.branch === branch) &&
      (aud === "all" || ev.audience === aud)
    );
    eventsGrid.innerHTML = "";
    if (filtered.length === 0) {
      eventsGrid.innerHTML = '<p style="grid-column:1/-1;color:var(--ink-muted);">No sample preview events match that filter. Check the <a href="https://larl.libnet.info/events" target="_blank" rel="noopener">live Communico calendar</a> for the full schedule.</p>';
      return;
    }
    filtered.forEach(ev => {
      const card = document.createElement("article");
      card.className = "event-card";
      card.innerHTML = `
        <div class="event-top">
          <span class="event-date-badge">${ev.date}</span>
          <span class="tag">${ev.audience}</span>
        </div>
        <h3>${ev.title}</h3>
        <p class="event-meta"><strong>${ev.branch} Public Library</strong></p>
        <p class="event-desc">${ev.desc}</p>
        <a class="card-link" href="https://larl.libnet.info/events?term=${encodeURIComponent(ev.branch)}" target="_blank" rel="noopener">View on Communico →</a>
      `;
      eventsGrid.appendChild(card);
    });
  }

  if (eventBranchSel) eventBranchSel.addEventListener("change", renderEvents);
  if (eventAudSel) eventAudSel.addEventListener("change", renderEvents);
  if (resetEventsBtn) {
    resetEventsBtn.addEventListener("click", () => {
      if (eventBranchSel) eventBranchSel.value = "all";
      if (eventAudSel) eventAudSel.value = "all";
      renderEvents();
    });
  }
  renderEvents();

  // Locations Finder + Accessible Modal
  const locGrid = document.getElementById("locations-grid");
  const locCount = document.getElementById("locations-count");
  const locSearch = document.getElementById("loc-search");
  const locType = document.getElementById("loc-type");
  const locCounty = document.getElementById("loc-county");
  const locService = document.getElementById("loc-service");
  const resetLocBtn = document.getElementById("reset-loc-btn");

  const modalBackdrop = document.getElementById("location-modal");
  const modalTitle = document.getElementById("modal-loc-title");
  const modalBadge = document.getElementById("modal-loc-badge");
  const modalBody = document.getElementById("modal-loc-body");
  const modalCloseBtn = document.getElementById("modal-close-btn");
  let lastFocusedEl = null;

  function openLocationModal(loc, triggerEl) {
    if (!modalBackdrop || !modalTitle || !modalBody || !modalBadge) return;
    lastFocusedEl = triggerEl || document.activeElement;
    modalTitle.textContent = loc.name;
    modalBadge.textContent = loc.type === "branch" ? "Branch Library · " + loc.county + " County" : "LINK Site · " + loc.county + " County";
    const mapsUrl = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(loc.address);
    const chips = loc.services.map(s => '<span class="service-chip">' + s + '</span>').join("");
    modalBody.innerHTML = `
      <p><strong>Address:</strong> ${loc.address}</p>
      <p><strong>Phone:</strong> <a href="tel:${loc.phone.replace(/[^0-9]/g, "")}">${loc.phone}</a></p>
      <p><strong>Email:</strong> <a href="mailto:${loc.email}">${loc.email}</a></p>
      <p style="margin-bottom:0.4rem;"><strong>Verified Services:</strong></p>
      <div class="loc-services" style="margin-bottom:1.25rem;">${chips}</div>
      <div style="display:flex;flex-wrap:wrap;gap:0.6rem;">
        <a class="btn btn-primary btn-sm" href="${loc.url}" target="_blank" rel="noopener">Official Hours &amp; Page on larl.org</a>
        <a class="btn btn-secondary btn-sm" href="${mapsUrl}" target="_blank" rel="noopener">Directions (Google Maps)</a>
      </div>
    `;
    modalBackdrop.removeAttribute("hidden");
    if (modalCloseBtn) modalCloseBtn.focus();
  }

  function closeLocationModal() {
    if (!modalBackdrop) return;
    modalBackdrop.setAttribute("hidden", "");
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  }

  if (modalCloseBtn) modalCloseBtn.addEventListener("click", closeLocationModal);
  if (modalBackdrop) {
    modalBackdrop.addEventListener("click", (e) => {
      if (e.target === modalBackdrop) closeLocationModal();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modalBackdrop && !modalBackdrop.hasAttribute("hidden")) {
      closeLocationModal();
    }
  });

  function renderLocations() {
    if (!locGrid || !locCount) return;
    const q = (locSearch ? locSearch.value : "").trim().toLowerCase();
    const t = locType ? locType.value : "all";
    const c = locCounty ? locCounty.value : "all";
    const s = locService ? locService.value : "all";

    const filtered = LOCATIONS.filter(loc => {
      if (t !== "all" && loc.type !== t) return false;
      if (c !== "all" && loc.county !== c) return false;
      if (s !== "all" && !loc.services.some(sv => sv.toLowerCase().includes(s.toLowerCase()))) return false;
      if (q && !(loc.name + " " + loc.address + " " + loc.county + " " + loc.services.join(" ")).toLowerCase().includes(q)) return false;
      return true;
    });

    locCount.textContent = "Showing " + filtered.length + " of " + LOCATIONS.length + " locations";
    locGrid.innerHTML = "";
    if (filtered.length === 0) {
      locGrid.innerHTML = '<p style="grid-column:1/-1;color:var(--ink-muted);">No locations match your filters. Try clearing one or more filters.</p>';
      return;
    }

    filtered.forEach(loc => {
      const card = document.createElement("article");
      card.className = "loc-card";
      const badgeClass = loc.type === "branch" ? "tag tag-teal" : "tag";
      const badgeText = loc.type === "branch" ? "Branch" : "LINK Site";
      const topServices = loc.services.slice(0, 4).map(sv => '<span class="service-chip">' + sv + '</span>').join("");
      card.innerHTML = `
        <div class="loc-card-head">
          <h3>${loc.name}</h3>
          <span class="${badgeClass}">${badgeText}</span>
        </div>
        <p class="loc-addr">${loc.address} (${loc.county} County)</p>
        <p class="loc-phone"><a href="tel:${loc.phone.replace(/[^0-9]/g, "")}">${loc.phone}</a> · <a href="mailto:${loc.email}">${loc.email}</a></p>
        <div class="loc-services">${topServices}</div>
        <div class="loc-actions">
          <button type="button" class="btn btn-secondary btn-sm details-btn">Details &amp; Services</button>
          <a class="btn btn-ghost btn-sm" href="${loc.url}" target="_blank" rel="noopener">Hours →</a>
        </div>
      `;
      const detailsBtn = card.querySelector(".details-btn");
      if (detailsBtn) {
        detailsBtn.addEventListener("click", () => openLocationModal(loc, detailsBtn));
      }
      locGrid.appendChild(card);
    });
  }

  [locSearch, locType, locCounty, locService].forEach(el => {
    if (el) el.addEventListener(el.tagName === "INPUT" ? "input" : "change", renderLocations);
  });
  if (resetLocBtn) {
    resetLocBtn.addEventListener("click", () => {
      if (locSearch) locSearch.value = "";
      if (locType) locType.value = "all";
      if (locCounty) locCounty.value = "all";
      if (locService) locService.value = "all";
      renderLocations();
    });
  }
  renderLocations();
})();
