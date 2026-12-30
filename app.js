/* Lake Agassiz Regional Library — Editorial Public Library Concept Script
   Zero-dependency vanilla JS for unified header switcher, unified search,
   staff picks shelf, Communico event filters, and 22-location finder + modal. */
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
    { name: "Twin Valley LINK Site", type: "link", county: "Norman", address: "107 2nd St SW, Twin Valley, MN 56584", phone: "218-584-8355", email: "twinvalley@larl.org", url: "https://larl.org/locations/twin-valley/", services: ["Public Computers", "Curbside Delivery", "Wireless Printing (LINK Sites)", "Wireless Hotspots"] },
    { name: "Ulen LINK Site", type: "link", county: "Clay", address: "13 First Street NW, Ulen, MN 56585", phone: "218-596-8800", email: "ulen@larl.org", url: "https://larl.org/locations/ulen/", services: ["Curbside Delivery", "Wireless Printing (LINK Sites)", "Wireless Hotspots", "Chromebook Use"] }
  ];

  const SHELVES = {
    featured: [
      { title: "Savoring the Seasons of the Northern Heartland", author: "Beth Dooley", formats: "Book · eBook", tag: "LARL Pick", bg: "linear-gradient(155deg, #2D664E 0%, #1B3E2E 100%)" },
      { title: "Days at the Morisaki Bookshop", author: "Satoshi Yagisawa", formats: "Book · eBook · Audio", tag: "Fiction", bg: "linear-gradient(155deg, #A34724 0%, #6F2B13 100%)" },
      { title: "We Were the Lucky Ones", author: "Georgia Hunter", formats: "Book · eBook · Audio", tag: "Historical", bg: "linear-gradient(155deg, #1E4B7A 0%, #132E4D 100%)" },
      { title: "Stay for a Spell", author: "Amy Coombe", formats: "Book · eBook", tag: "Staff Pick", bg: "linear-gradient(155deg, #5F3B6E 0%, #3C2247 100%)" },
      { title: "The Cold Dish", author: "Craig Johnson", formats: "Book · eBook · Audio", tag: "Mystery", bg: "linear-gradient(155deg, #6B4F24 0%, #443114 100%)" }
    ],
    heartland: [
      { title: "Savoring the Seasons of the Northern Heartland", author: "Beth Dooley", formats: "Book · eBook", tag: "Minnesota", bg: "linear-gradient(155deg, #2D664E 0%, #1B3E2E 100%)" },
      { title: "Ordinary Grace", author: "William Kent Krueger", formats: "Book · eBook · Audio", tag: "MN Author", bg: "linear-gradient(155deg, #1E4B7A 0%, #132E4D 100%)" },
      { title: "The Birchbark House", author: "Louise Erdrich", formats: "Book · eBook · Audio", tag: "Indigenous Lit", bg: "linear-gradient(155deg, #9B411E 0%, #66270F 100%)" },
      { title: "Braiding Sweetgrass", author: "Robin Wall Kimmerer", formats: "Book · eBook · Audio", tag: "Nature", bg: "linear-gradient(155deg, #355E3B 0%, #1F3B24 100%)" },
      { title: "This Tender Land", author: "William Kent Krueger", formats: "Book · eBook · Audio", tag: "MN Fiction", bg: "linear-gradient(155deg, #4B5568 0%, #2A313D 100%)" }
    ],
    family: [
      { title: "The Wild Robot", author: "Peter Brown", formats: "Book · eBook · Audio", tag: "Kids", bg: "linear-gradient(155deg, #1D5B66 0%, #123B42 100%)" },
      { title: "Dog Man", author: "Dav Pilkey", formats: "Book · Graphic Novel", tag: "Graphic Novel", bg: "linear-gradient(155deg, #A34B16 0%, #6E300C 100%)" },
      { title: "The Birchbark House", author: "Louise Erdrich", formats: "Book · eBook", tag: "Middle Grade", bg: "linear-gradient(155deg, #6E3F2B 0%, #472719 100%)" },
      { title: "Goodnight, Goodnight, Construction Site", author: "Sherri Duskey Rinker", formats: "Picture Book · Board Book", tag: "Storytime", bg: "linear-gradient(155deg, #214B75 0%, #142F4A 100%)" },
      { title: "Percy Jackson: The Lightning Thief", author: "Rick Riordan", formats: "Book · eBook · Audio", tag: "Tweens", bg: "linear-gradient(155deg, #4E3B6E 0%, #302247 100%)" }
    ]
  };

  const EVENTS = [
    { title: "Preschool Storytime [Sample Communico Preview]", branch: "Moorhead", audience: "Kids & Families", day: "TUE", time: "10:30 AM", desc: "Stories, songs, and early literacy activities for preschoolers and caregivers in the children's room." },
    { title: "One-on-One Libby & Device Tech Help [Sample Communico Preview]", branch: "Detroit Lakes", audience: "Tech Help", day: "WED", time: "1:00 PM", desc: "Bring your phone, tablet, or eReader for friendly 30-minute help downloading Libby eBooks and audiobooks." },
    { title: "After-School Teen Makerspace [Sample Communico Preview]", branch: "Moorhead", audience: "Teens", day: "THU", time: "4:00 PM", desc: "Drop-in creative workshop with crafts, design challenges, and board games for grades 6–12." },
    { title: "Northern Heartland Book Club [Sample Communico Preview]", branch: "Crookston", audience: "Adults", day: "THU", time: "6:00 PM", desc: "Monthly community book discussion exploring Upper Midwest authors. Print and audio copies available at the desk." },
    { title: "Family Storytime & Craft [Sample Communico Preview]", branch: "Ada", audience: "Kids & Families", day: "FRI", time: "10:00 AM", desc: "Read-aloud stories and a simple take-home craft designed for young readers and families." },
    { title: "Coffee & Current Reads [Sample Communico Preview]", branch: "Barnesville", audience: "Adults", day: "SAT", time: "10:30 AM", desc: "Casual Saturday morning meetup to swap reading recommendations and preview new arrivals." }
  ];

  const SITE_RESOURCES = [
    { title: "Get a Free Library Card", meta: "Service · larl.org", href: "https://larl.org/get-a-library-card/", external: true },
    { title: "Renew Your Library Card", meta: "Service · larl.org", href: "https://larl.org/renew-your-library-card/", external: true },
    { title: "Student Cards (K–12 Access)", meta: "Service · larl.org", href: "https://larl.org/studentcard/", external: true },
    { title: "Libby / OverDrive eBooks & Audiobooks", meta: "Digital Library · 24/7", href: "https://larl.overdrive.com/", external: true },
    { title: "Ebooks Minnesota (No Waitlists)", meta: "Digital Library · Statewide", href: "https://ebooksmn.org/", external: true },
    { title: "MNLINK Statewide Interlibrary Loan", meta: "Digital Library · Statewide", href: "https://mnlink.org/", external: true },
    { title: "Meeting Room Policy & Reservations", meta: "Policy · larl.org", href: "https://larl.org/policies/meeting-room-policy/", external: true },
    { title: "All Library Services (Printing, Curbside, Hotspots)", meta: "Services · larl.org", href: "https://larl.org/services/", external: true },
    { title: "Board of Trustees & Governance", meta: "About · larl.org", href: "https://larl.org/trustees/", external: true }
  ];

  // 1. Unified Header Platform Switcher
  const siteHeader = document.getElementById("site-header");
  const contextTabs = document.querySelectorAll(".context-tab");
  const contextStatus = document.getElementById("context-status");
  const contextBadge = document.getElementById("context-badge");
  const navLinks = document.querySelectorAll(".main-nav a");

  const platformConfig = {
    web: {
      badge: "WordPress",
      html: "Unified Header Preview: Viewing <strong>larl.org</strong> (Main Website)",
      activeNav: ""
    },
    aspen: {
      badge: "Aspen Discovery",
      html: "Unified Header Preview: Matching lightweight CSS header on <strong>catalog.larl.org</strong> (Aspen Catalog)",
      activeNav: "catalog"
    },
    communico: {
      badge: "Communico",
      html: "Unified Header Preview: Matching lightweight CSS header on <strong>larl.libnet.info</strong> (Communico Events)",
      activeNav: "events"
    }
  };

  contextTabs.forEach(btn => {
    btn.addEventListener("click", () => {
      const p = btn.getAttribute("data-platform") || "web";
      const cfg = platformConfig[p] || platformConfig.web;
      contextTabs.forEach(t => t.setAttribute("aria-pressed", String(t === btn)));
      if (siteHeader) siteHeader.setAttribute("data-active-platform", p);
      if (contextStatus) contextStatus.innerHTML = cfg.html;
      if (contextBadge) {
        contextBadge.textContent = cfg.badge;
        contextBadge.setAttribute("data-platform", p);
      }
      navLinks.forEach(a => {
        a.classList.toggle("nav-active", a.getAttribute("data-nav") === cfg.activeNav);
      });
    });
  });

  // 2. Dismissible Alert Banner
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

  // 3. Mobile Nav Drawer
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

  // 4. Unified Search (Catalog / Website & Locations / Events)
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

  const searchConfigs = {
    catalog: {
      action: "https://catalog.larl.org/Search/Results",
      param: "lookfor",
      placeholder: "Search books, audiobooks, DVDs, or authors in Aspen...",
      button: "Search Catalog",
      helper: "Searches live in LARL's Aspen catalog (<code>catalog.larl.org</code>). Switch tabs for instant site search or Communico events."
    },
    website: {
      action: "#locations",
      param: "q",
      placeholder: "Search 22 branches, LINK sites, cards, printing, or policies...",
      button: "Search Site",
      helper: "Instant search across all 22 LARL locations, library services, and digital collections."
    },
    events: {
      action: "https://larl.libnet.info/events",
      param: "term",
      placeholder: "Search storytimes, book clubs, tech help, or branches...",
      button: "Search Events",
      helper: "Previews matching events immediately and submits live queries to LARL's Communico calendar (<code>larl.libnet.info</code>)."
    }
  };

  modeBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      searchMode = btn.getAttribute("data-mode") || "catalog";
      const cfg = searchConfigs[searchMode];
      modeBtns.forEach(b => b.setAttribute("aria-selected", String(b === btn)));
      if (searchForm) searchForm.setAttribute("action", cfg.action);
      if (searchInput) {
        searchInput.setAttribute("name", cfg.param);
        searchInput.setAttribute("placeholder", cfg.placeholder);
      }
      if (searchSubmit) searchSubmit.textContent = cfg.button;
      if (searchHelper) searchHelper.innerHTML = cfg.helper;
      if (searchMode === "catalog") {
        if (resultsPanel) resultsPanel.setAttribute("hidden", "");
      } else if (searchInput && searchInput.value.trim()) {
        renderInstantResults(searchInput.value);
      }
    });
  });

  function renderInstantResults(rawQuery) {
    if (!resultsPanel || !resultsList || !resultsHeading) return;
    const query = rawQuery.trim();
    if (!query) {
      resultsPanel.setAttribute("hidden", "");
      return;
    }
    const q = query.toLowerCase();
    let items = [];

    if (searchMode === "website") {
      const locMatches = LOCATIONS.filter(loc =>
        (loc.name + " " + loc.county + " " + loc.address + " " + loc.services.join(" ")).toLowerCase().includes(q)
      ).map(loc => ({
        title: loc.name,
        meta: (loc.type === "branch" ? "Branch Library" : "LINK Site") + " · " + loc.county + " County · " + loc.phone,
        href: loc.url,
        external: true
      }));
      const resMatches = SITE_RESOURCES.filter(r =>
        (r.title + " " + r.meta).toLowerCase().includes(q)
      );
      items = locMatches.concat(resMatches).slice(0, 8);
    } else if (searchMode === "events") {
      items = EVENTS.filter(ev =>
        (ev.title + " " + ev.branch + " " + ev.audience + " " + ev.desc).toLowerCase().includes(q)
      ).map(ev => ({
        title: ev.title,
        meta: ev.branch + " · " + ev.day + " " + ev.time + " · " + ev.audience,
        href: "https://larl.libnet.info/events?term=" + encodeURIComponent(query),
        external: true
      }));
    }

    resultsList.innerHTML = "";
    if (items.length === 0) {
      resultsHeading.textContent = searchMode === "events"
        ? "No preview matches — press Search Events for live Communico results"
        : 'No instant matches for "' + query + '"';
    } else {
      resultsHeading.textContent = items.length + " match" + (items.length === 1 ? "" : "es") + ' for "' + query + '"';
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
    searchForm.addEventListener("submit", e => {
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

  if (clearSearchBtn && resultsPanel && searchInput) {
    clearSearchBtn.addEventListener("click", () => {
      searchInput.value = "";
      resultsPanel.setAttribute("hidden", "");
      searchInput.focus();
    });
  }

  // 5. Staff Picks & New Arrivals Book-Cover Shelf
  const shelfEl = document.getElementById("book-shelf");
  const shelfTabs = document.querySelectorAll(".shelf-tab");
  const shelfPrev = document.getElementById("shelf-prev");
  const shelfNext = document.getElementById("shelf-next");

  function renderShelf(shelfKey) {
    if (!shelfEl) return;
    const books = SHELVES[shelfKey] || SHELVES.featured;
    shelfEl.innerHTML = "";
    books.forEach(book => {
      const card = document.createElement("article");
      card.className = "book-card";

      const art = document.createElement("div");
      art.className = "book-cover-art";
      art.style.background = book.bg;
      art.setAttribute("aria-hidden", "true");

      const spine = document.createElement("div");
      spine.className = "book-spine";

      const face = document.createElement("div");
      face.className = "book-face";

      const tag = document.createElement("span");
      tag.className = "book-tag";
      tag.textContent = book.tag;

      const cTitle = document.createElement("span");
      cTitle.className = "book-cover-title";
      cTitle.textContent = book.title;

      const cAuthor = document.createElement("span");
      cAuthor.className = "book-cover-author";
      cAuthor.textContent = book.author;

      face.appendChild(tag);
      face.appendChild(cTitle);
      face.appendChild(cAuthor);
      art.appendChild(spine);
      art.appendChild(face);

      const h3 = document.createElement("h3");
      h3.className = "book-meta-title";
      h3.textContent = book.title;

      const author = document.createElement("p");
      author.className = "book-meta-author";
      author.textContent = book.author;

      const formats = document.createElement("p");
      formats.className = "book-formats";
      formats.textContent = book.formats;

      const link = document.createElement("a");
      link.className = "text-link";
      link.href = "https://catalog.larl.org/Search/Results?lookfor=" + encodeURIComponent(book.title);
      link.target = "_blank";
      link.rel = "noopener";
      link.textContent = "Check Aspen Availability →";

      card.appendChild(art);
      card.appendChild(h3);
      card.appendChild(author);
      card.appendChild(formats);
      card.appendChild(link);
      shelfEl.appendChild(card);
    });
  }

  shelfTabs.forEach(tab => {
    tab.addEventListener("click", () => {
      shelfTabs.forEach(t => t.setAttribute("aria-selected", String(t === tab)));
      renderShelf(tab.getAttribute("data-shelf") || "featured");
      if (shelfEl) shelfEl.scrollLeft = 0;
    });
  });

  if (shelfPrev && shelfEl) {
    shelfPrev.addEventListener("click", () => {
      shelfEl.scrollBy({ left: -260, behavior: "smooth" });
    });
  }
  if (shelfNext && shelfEl) {
    shelfNext.addEventListener("click", () => {
      shelfEl.scrollBy({ left: 260, behavior: "smooth" });
    });
  }
  renderShelf("featured");

  // 6. Communico Events Strip (Audience Chips + Branch Select)
  const eventsListEl = document.getElementById("events-list");
  const audienceChips = document.querySelectorAll("#event-audience-chips .filter-chip");
  const eventBranchSelect = document.getElementById("event-branch-filter");
  let activeAudience = "all";
  let activeEventBranch = "all";

  function renderEvents() {
    if (!eventsListEl) return;
    const filtered = EVENTS.filter(ev => {
      const okAudience = activeAudience === "all" || ev.audience === activeAudience;
      const okBranch = activeEventBranch === "all" || ev.branch === activeEventBranch;
      return okAudience && okBranch;
    });

    eventsListEl.innerHTML = "";
    if (filtered.length === 0) {
      const empty = document.createElement("div");
      empty.className = "empty-state";
      empty.innerHTML = "No sample programs match those filters. <a href='https://larl.libnet.info/events' target='_blank' rel='noopener'>Browse the live Communico calendar →</a>";
      eventsListEl.appendChild(empty);
      return;
    }

    filtered.forEach(ev => {
      const card = document.createElement("article");
      card.className = "event-row-card";

      const badge = document.createElement("div");
      badge.className = "event-date-badge";
      badge.innerHTML = "<span class='event-day'>" + ev.day + "</span><span class='event-time'>" + ev.time + "</span>";

      const content = document.createElement("div");
      const pills = document.createElement("div");
      pills.className = "event-meta-pills";
      pills.innerHTML = "<span class='event-pill branch'>" + ev.branch + " Branch</span><span class='event-pill'>" + ev.audience + "</span>";

      const h3 = document.createElement("h3");
      h3.textContent = ev.title;

      const p = document.createElement("p");
      p.textContent = ev.desc;

      const link = document.createElement("a");
      link.className = "text-link";
      link.href = "https://larl.libnet.info/events?term=" + encodeURIComponent(ev.branch);
      link.target = "_blank";
      link.rel = "noopener";
      link.textContent = "View in Communico Calendar →";

      content.appendChild(pills);
      content.appendChild(h3);
      content.appendChild(p);
      content.appendChild(link);

      card.appendChild(badge);
      card.appendChild(content);
      eventsListEl.appendChild(card);
    });
  }

  audienceChips.forEach(chip => {
    chip.addEventListener("click", () => {
      activeAudience = chip.getAttribute("data-audience") || "all";
      audienceChips.forEach(c => c.setAttribute("aria-pressed", String(c === chip)));
      renderEvents();
    });
  });

  if (eventBranchSelect) {
    eventBranchSelect.addEventListener("change", () => {
      activeEventBranch = eventBranchSelect.value;
      renderEvents();
    });
  }
  renderEvents();

  // 7. Interactive 7-County / 22-Location Finder + Accessible Modal
  const locationsGrid = document.getElementById("locations-grid");
  const locationsCount = document.getElementById("locations-count");
  const countyChips = document.querySelectorAll("#county-chips .filter-chip");
  const typeBtns = document.querySelectorAll(".type-btn");
  const locSearchInput = document.getElementById("location-search");
  const locServiceSelect = document.getElementById("location-service");

  let activeCounty = "all";
  let activeType = "all";
  let activeService = "all";
  let locQuery = "";

  const modalBackdrop = document.getElementById("location-modal");
  const modalDialog = modalBackdrop ? modalBackdrop.querySelector(".modal-dialog") : null;
  const modalCloseBtn = document.getElementById("modal-close-btn");
  const modalTypeBadge = document.getElementById("modal-type-badge");
  const modalTitle = document.getElementById("modal-title");
  const modalCounty = document.getElementById("modal-county");
  const modalAddress = document.getElementById("modal-address");
  const modalContact = document.getElementById("modal-contact");
  const modalServices = document.getElementById("modal-services");
  const modalOfficialLink = document.getElementById("modal-official-link");
  const modalMapLink = document.getElementById("modal-map-link");
  let lastFocusedEl = null;

  function openLocationModal(loc, triggerBtn) {
    if (!modalBackdrop) return;
    lastFocusedEl = triggerBtn || document.activeElement;
    if (modalTypeBadge) {
      modalTypeBadge.textContent = loc.type === "branch" ? "Branch Library" : "LINK Site";
      modalTypeBadge.className = "loc-badge" + (loc.type === "link" ? " link-site" : "");
    }
    if (modalTitle) modalTitle.textContent = loc.name;
    if (modalCounty) modalCounty.textContent = loc.county + " County · Lake Agassiz Regional Library";
    if (modalAddress) modalAddress.textContent = "Address: " + loc.address;
    if (modalContact) {
      modalContact.innerHTML = "Phone: <a href='tel:" + loc.phone.replace(/[^0-9]/g, "") + "'>" + loc.phone + "</a> · Email: <a href='mailto:" + loc.email + "'>" + loc.email + "</a>";
    }
    if (modalServices) {
      modalServices.innerHTML = "";
      loc.services.forEach(s => {
        const li = document.createElement("li");
        li.textContent = s;
        modalServices.appendChild(li);
      });
    }
    if (modalOfficialLink) modalOfficialLink.href = loc.url;
    if (modalMapLink) modalMapLink.href = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(loc.name + " " + loc.address);

    modalBackdrop.removeAttribute("hidden");
    if (modalCloseBtn) modalCloseBtn.focus();
  }

  function closeLocationModal() {
    if (!modalBackdrop || modalBackdrop.hasAttribute("hidden")) return;
    modalBackdrop.setAttribute("hidden", "");
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  }

  if (modalCloseBtn) modalCloseBtn.addEventListener("click", closeLocationModal);
  if (modalBackdrop) {
    modalBackdrop.addEventListener("click", e => {
      if (e.target === modalBackdrop) closeLocationModal();
    });
  }
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") closeLocationModal();
  });

  function renderLocations() {
    if (!locationsGrid) return;
    const q = locQuery.trim().toLowerCase();
    const filtered = LOCATIONS.filter(loc => {
      const okCounty = activeCounty === "all" || loc.county === activeCounty;
      const okType = activeType === "all" || loc.type === activeType;
      const okService = activeService === "all" || loc.services.some(s => s.toLowerCase().includes(activeService.toLowerCase()));
      const okQuery = !q || (loc.name + " " + loc.county + " " + loc.address + " " + loc.services.join(" ")).toLowerCase().includes(q);
      return okCounty && okType && okService && okQuery;
    });

    if (locationsCount) {
      const bCount = filtered.filter(l => l.type === "branch").length;
      const lCount = filtered.filter(l => l.type === "link").length;
      locationsCount.textContent = "Showing " + filtered.length + " of " + LOCATIONS.length + " locations (" + bCount + " branches, " + lCount + " LINK sites)";
    }

    locationsGrid.innerHTML = "";
    if (filtered.length === 0) {
      const empty = document.createElement("div");
      empty.className = "empty-state";
      empty.style.gridColumn = "1 / -1";
      empty.textContent = "No LARL locations match your current filters. Try selecting All 7 Counties or clearing your search.";
      locationsGrid.appendChild(empty);
      return;
    }

    filtered.forEach(loc => {
      const card = document.createElement("article");
      card.className = "loc-card type-" + loc.type;

      const top = document.createElement("div");
      top.className = "loc-card-top";
      top.innerHTML = "<span class='loc-badge" + (loc.type === "link" ? " link-site" : "") + "'>" + (loc.type === "branch" ? "Branch Library" : "LINK Site") + "</span><span class='loc-county'>" + loc.county + " County</span>";

      const h3 = document.createElement("h3");
      h3.textContent = loc.name;

      const addr = document.createElement("p");
      addr.className = "loc-address";
      addr.textContent = loc.address;

      const phone = document.createElement("p");
      phone.className = "loc-phone";
      phone.innerHTML = "<a href='tel:" + loc.phone.replace(/[^0-9]/g, "") + "'>" + loc.phone + "</a>";

      const tags = document.createElement("div");
      tags.className = "loc-tags";
      loc.services.slice(0, 3).forEach(s => {
        const span = document.createElement("span");
        span.className = "loc-tag";
        span.textContent = s;
        tags.appendChild(span);
      });
      if (loc.services.length > 3) {
        const more = document.createElement("span");
        more.className = "loc-tag";
        more.textContent = "+" + (loc.services.length - 3) + " more";
        tags.appendChild(more);
      }

      const actions = document.createElement("div");
      actions.className = "loc-actions";

      const detailsBtn = document.createElement("button");
      detailsBtn.type = "button";
      detailsBtn.className = "loc-details-btn";
      detailsBtn.textContent = "Details & Map";
      detailsBtn.addEventListener("click", () => openLocationModal(loc, detailsBtn));

      const pageLink = document.createElement("a");
      pageLink.className = "text-link";
      pageLink.href = loc.url;
      pageLink.target = "_blank";
      pageLink.rel = "noopener";
      pageLink.textContent = "Branch Page →";

      actions.appendChild(detailsBtn);
      actions.appendChild(pageLink);

      card.appendChild(top);
      card.appendChild(h3);
      card.appendChild(addr);
      card.appendChild(phone);
      card.appendChild(tags);
      card.appendChild(actions);
      locationsGrid.appendChild(card);
    });
  }

  countyChips.forEach(chip => {
    chip.addEventListener("click", () => {
      activeCounty = chip.getAttribute("data-county") || "all";
      countyChips.forEach(c => c.setAttribute("aria-pressed", String(c === chip)));
      renderLocations();
    });
  });

  typeBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      activeType = btn.getAttribute("data-type") || "all";
      typeBtns.forEach(b => b.setAttribute("aria-pressed", String(b === btn)));
      renderLocations();
    });
  });

  if (locSearchInput) {
    locSearchInput.addEventListener("input", () => {
      locQuery = locSearchInput.value;
      renderLocations();
    });
  }

  if (locServiceSelect) {
    locServiceSelect.addEventListener("change", () => {
      activeService = locServiceSelect.value;
      renderLocations();
    });
  }

  renderLocations();
})();


// --- Quality-bar polish: keyboard tabs, accessible form validation, dialog focus trap ---
(function initRfpQualityPolish() {
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[role="tablist"] [role="tab"]'));
  tabs.forEach(function (tab, idx) {
    tab.addEventListener('keydown', function (e) {
      var next = null;
      if (e.key === 'ArrowRight') next = tabs[(idx + 1) % tabs.length];
      else if (e.key === 'ArrowLeft') next = tabs[(idx - 1 + tabs.length) % tabs.length];
      else if (e.key === 'Home') next = tabs[0];
      else if (e.key === 'End') next = tabs[tabs.length - 1];
      if (next) { e.preventDefault(); next.click(); next.focus(); }
    });
  });

  var emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  document.querySelectorAll('form').forEach(function (form) {
    if (form.querySelector('[required]') && !form.hasAttribute('data-qb-bound')) {
      form.setAttribute('novalidate', '');
      form.setAttribute('data-qb-bound', '1');
      var sum = document.createElement('div');
      sum.className = 'form-error-summary';
      sum.setAttribute('role', 'alert');
      sum.setAttribute('tabindex', '-1');
      sum.hidden = true;
      form.insertBefore(sum, form.firstChild);
      form.addEventListener('submit', function (e) {
        var isEs = document.documentElement.lang === 'es';
        var req = Array.prototype.slice.call(form.querySelectorAll('[required]'));
        var errs = [];
        form.querySelectorAll('.field-error-msg').forEach(function (el) { el.remove(); });
        req.forEach(function (field) {
          field.removeAttribute('aria-invalid');
          var val = (field.value || '').trim();
          var invalid = !val || (field.type === 'email' && !emailRe.test(val));
          if (invalid) {
            field.setAttribute('aria-invalid', 'true');
            var errId = (field.id || 'f') + '-err';
            var lbl = field.id ? form.querySelector('label[for="' + field.id + '"]') : null;
            var name = lbl ? lbl.textContent.replace(/\*/g, '').trim() : (field.name || (isEs ? 'Este campo' : 'This field'));
            var msg = isEs ? (name + ' es obligatorio.') : (name + ' is required.');
            var sp = document.createElement('span');
            sp.id = errId; sp.className = 'field-error-msg'; sp.textContent = msg;
            field.setAttribute('aria-describedby', errId);
            field.insertAdjacentElement('afterend', sp);
            errs.push({ id: field.id, msg: msg });
          }
        });
        if (errs.length) {
          e.preventDefault(); e.stopImmediatePropagation();
          var head = isEs ? ('Por favor complete ' + errs.length + ' campo(s) obligatorio(s):') : ('Please fix ' + errs.length + ' required field(s):');
          sum.innerHTML = '<strong>' + head + '</strong><ul>' + errs.map(function (er) { return '<li><a href="#' + er.id + '">' + er.msg + '</a></li>'; }).join('') + '</ul>';
          sum.hidden = false; sum.focus();
        } else { sum.hidden = true; sum.innerHTML = ''; }
      }, true);
    }
  });

  document.addEventListener('keydown', function (e) {
    var dlg = document.querySelector('[role="dialog"]:not([hidden])');
    if (!dlg || getComputedStyle(dlg).display === 'none') return;
    if (e.key === 'Tab') {
      var focusables = Array.prototype.slice.call(dlg.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'))
        .filter(function (el) { return el.offsetParent !== null; });
      if (!focusables.length) return;
      var first = focusables[0], last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
})();
