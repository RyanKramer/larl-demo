/* Lake Agassiz Regional Library — Editorial Public Library Concept Script
   Zero-dependency vanilla JS for unified header switcher, unified catalog/site/events search,
   staff picks & YA shelf, Communico events + sample RSVP, Kids & Teens hub,
   22-location finder + hours + modal, and Sample Patron Account & Holds drawer. */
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

  // Branches with updated hours beginning January 2, 2027 (verified via larl.org/news/)
  const JAN2_UPDATED_HOURS = new Set([
    "Breckenridge Public Library",
    "Fertile Public Library",
    "Fosston Public Library",
    "Mahnomen Public Library",
    "McIntosh Public Library"
  ]);

  function getSampleHours(loc) {
    if (loc.name === "Moorhead Public Library") return "Mon–Thu 9am–8pm · Fri–Sat 9am–5pm (Sample — verify on larl.org)";
    if (loc.name === "Detroit Lakes Public Library" || loc.name === "Crookston Public Library") return "Mon–Thu 9:30am–7pm · Fri–Sat 9:30am–5pm (Sample — verify on larl.org)";
    if (JAN2_UPDATED_HOURS.has(loc.name)) return "Updated hours effective Jan 2, 2027 — check official page for new schedule";
    if (loc.type === "link") return "Tue & Thu 1pm–6pm · Sat 9am–1pm (Sample LINK schedule — verify on larl.org)";
    return "Mon–Fri 10am–5:30pm · Sat 10am–2pm (Sample — verify on larl.org)";
  }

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

  // Add verified LARL YA Staff Recommendations (from larl.org/teens/)
  SHELVES.teens = [
    { title: "When Devils Sing", author: "Xan Kaur", tag: "LARL YA Pick", formats: "Print · eBook", call: "Y KAU", avail: "Sample: 2 copies on shelf", bg: "linear-gradient(145deg, #2D1E3E 0%, #5B3766 100%)" },
    { title: "Dark Rise", author: "C.S. Pacat", tag: "YA Fantasy", formats: "Print · eAudiobook", call: "Y PAC", avail: "Sample: 1 copy on shelf", bg: "linear-gradient(145deg, #1B2838 0%, #374F6B 100%)" },
    { title: "Better Than the Movies", author: "Lynn Painter", tag: "YA Contemporary", formats: "Print · eBook · eAudiobook", call: "Y PAI", avail: "Sample: 3 copies on shelf", bg: "linear-gradient(145deg, #8F3015 0%, #C75D38 100%)" },
    { title: "Loveless", author: "Alice Oseman", tag: "YA Staff Pick", formats: "Print · eBook", call: "Y OSE", avail: "Sample: 2 copies on shelf", bg: "linear-gradient(145deg, #1F4E5F 0%, #3B7A8C 100%)" },
    { title: "A Time Traveler's History of Tomorrow", author: "Kendall Kulper", tag: "New YA", formats: "Print · Large Print", call: "Y KUL", avail: "Sample: On shelf at Breckenridge", bg: "linear-gradient(145deg, #2B4C3B 0%, #4A7A61 100%)" }
  ];

  // Unified catalog index for instant search previews (verified LARL titles + sample shelf status)
  const CATALOG_INDEX = [
    { title: "The Ministry of Time", author: "Kaliane Bradley", formats: ["Print", "eBook", "eAudiobook"], audience: "Adult", call: "FIC BRA", avail: "Sample: 2 copies available (Moorhead, Detroit Lakes)" },
    { title: "Savoring the Seasons of the Northern Heartland", author: "Beth Dooley", formats: ["Print", "eBook"], audience: "Adult", call: "641.5977 DOO", avail: "Sample: 3 copies available (Moorhead, Crookston, Ada)" },
    { title: "Days at the Morisaki Bookshop", author: "Satoshi Yagisawa", formats: ["Print", "eBook", "eAudiobook", "Large Print"], audience: "Adult", call: "FIC YAG", avail: "Sample: Available now at Moorhead & Libby" },
    { title: "We Were the Lucky Ones", author: "Georgia Hunter", formats: ["Print", "eBook", "eAudiobook", "Large Print"], audience: "Adult", call: "FIC HUN", avail: "Sample: 1 copy on shelf · 3 holds" },
    { title: "Stay for a Spell", author: "Amy Coombe", formats: ["Print", "eBook"], audience: "Adult", call: "FIC COO", avail: "Sample: Available on shelf at Barnesville" },
    { title: "When Devils Sing", author: "Xan Kaur", formats: ["Print", "eBook"], audience: "Teen", call: "Y KAU", avail: "Sample: 2 copies available" },
    { title: "Dark Rise", author: "C.S. Pacat", formats: ["Print", "eAudiobook"], audience: "Teen", call: "Y PAC", avail: "Sample: 1 copy available (Detroit Lakes)" },
    { title: "Better Than the Movies", author: "Lynn Painter", formats: ["Print", "eBook", "eAudiobook"], audience: "Teen", call: "Y PAI", avail: "Sample: 3 copies available" },
    { title: "Loveless", author: "Alice Oseman", formats: ["Print", "eBook"], audience: "Teen", call: "Y OSE", avail: "Sample: 2 copies available" },
    { title: "Blast from the Past", author: "Geronimo Stilton", formats: ["Print"], audience: "Kids", call: "J STI", avail: "Sample: On shelf at Breckenridge & Fertile" },
    { title: "Blood on the Plains (Bravelands)", author: "Erin Hunter", formats: ["Print", "eBook"], audience: "Kids", call: "J HUN", avail: "Sample: On shelf at Fertile & Libby" },
    { title: "Through Each Tomorrow", author: "Gabrielle Meyer", formats: ["Print", "Large Print", "eBook"], audience: "Adult", call: "C MEY", avail: "Sample: On shelf at Fosston & Hawley" }
  ];

  // Real Jan 2027 LARL events (verified on larl.org) + clearly labeled Sample recurring programs
  const EVENTS = [
    { id: "ev-book-blizzard", day: "Winter 2027", time: "All Month", branch: "All Locations", audience: "Adults", verified: true, title: "Book Blizzard: Adult Winter Reading Challenge", desc: "Keep your 2027 reading resolutions with Lake Agassiz Regional Library's annual winter reading challenge for adults across all 22 locations.", url: "https://larl.org/" },
    { id: "ev-healthy-eating", day: "Mon, Jan 4", time: "Workshop", branch: "Moorhead", audience: "Adults", verified: true, title: "Healthy Eating on a Budget (Clay County Public Health)", desc: "Kick off a healthy 2027 with Clay County Public Health! Free workshop at the Moorhead Public Library on nutritious meals on a budget.", url: "https://larl.org/" },
    { id: "ev-pressbooks", day: "Wed, Jan 6", time: "Workshop", branch: "Fertile", audience: "Tech Help", verified: true, title: "Intro to Pressbooks: Free Book Publishing Resource", desc: "Have an idea for a great book? Join the Fertile Public Library to learn about Pressbooks, a free library resource for formatting and publishing books.", url: "https://larl.org/" },
    { id: "ev-goodreads", day: "Thu, Jan 7", time: "Workshop", branch: "Barnesville", audience: "Adults", verified: true, title: "Goodreads 101: Tackle Your TBR List", desc: "Organize your 'To-Be-Read' list, track 2027 reading goals, and discover new authors in this free workshop at the Barnesville Public Library.", url: "https://larl.org/" },
    { id: "ev-storytime-dl", day: "Tue (Sample)", time: "10:30 AM", branch: "Detroit Lakes", audience: "Kids & Families", verified: false, title: "Preschool Storytime & Baby Bounce (Sample)", desc: "Songs, picture books, and early literacy activities for preschoolers and caregivers. Check Communico for exact weekly dates.", url: "https://larl.libnet.info/events?term=Detroit+Lakes" },
    { id: "ev-teen-club", day: "Thu (Sample)", time: "3:45 PM", branch: "Crookston", audience: "Teens", verified: false, title: "Teen Book Talk & Makerspace Hangout (Sample)", desc: "Swap YA recommendations, try hands-on crafts, and grab snacks after school. Illustrative sample schedule.", url: "https://larl.libnet.info/events?term=Crookston" },
    { id: "ev-tech-help", day: "Wed (Sample)", time: "2:00 PM", branch: "Breckenridge", audience: "Tech Help", verified: false, title: "One-on-One Libby & Device Help (Sample)", desc: "Bring your phone, tablet, or Kindle for patient one-on-one help downloading free eBooks and audiobooks.", url: "https://larl.libnet.info/events?term=Breckenridge" },
    { id: "ev-storytime-ada", day: "Fri (Sample)", time: "10:00 AM", branch: "Ada", audience: "Kids & Families", verified: false, title: "1,000 Books Before Kindergarten Kickoff (Sample)", desc: "Pick up your free reading log, meet other families, and enjoy a cozy morning storytime.", url: "https://larl.libnet.info/events?term=Ada" }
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

  // === Sample Patron Account State (Clearly labeled as Sample) ===
  const patronState = {
    homeBranch: "Moorhead Public Library",
    holds: [
      { id: "h-1", title: "The Ministry of Time", author: "Kaliane Bradley", format: "Print · FIC BRA", pickup: "Moorhead Public Library", status: "Ready for Pickup (Sample)", paused: false },
      { id: "h-2", title: "We Were the Lucky Ones", author: "Georgia Hunter", format: "Large Print · FIC HUN", pickup: "Moorhead Public Library", status: "#3 in Queue (Sample)", paused: false }
    ],
    checkouts: [
      { id: "c-1", title: "Savoring the Seasons of the Northern Heartland", author: "Beth Dooley", due: "Jan 18, 2027 (Sample)", renewals: 0 },
      { id: "c-2", title: "Days at the Morisaki Bookshop", author: "Satoshi Yagisawa", due: "Jan 22, 2027 (Sample)", renewals: 0 },
      { id: "c-3", title: "Stay for a Spell", author: "Amy Coombe", due: "Jan 25, 2027 (Sample)", renewals: 1 }
    ],
    savedEvents: [
      { id: "ev-healthy-eating", title: "Healthy Eating on a Budget (Clay County Public Health)", meta: "Mon, Jan 4 · Moorhead Public Library · 1 attendee (Sample)" }
    ]
  };

  // Toast helper
  const toastEl = document.getElementById("demo-toast");
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.removeAttribute("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.setAttribute("hidden", ""), 3800);
  }

  // 1. Unified Header Platform Switcher
  const contextTabs = document.querySelectorAll(".context-tab");
  const siteHeader = document.getElementById("site-header");
  const contextStatus = document.getElementById("context-status");
  const contextBadge = document.getElementById("context-badge");
  const navLinks = document.querySelectorAll(".main-nav a");

  const platformConfig = {
    web: { badge: "WordPress", html: "Unified Header Preview: Viewing <strong>larl.org</strong> (Main Website)", activeNav: "locations" },
    aspen: { badge: "Aspen Catalog", html: "Unified Header Preview: Shared header CSS on <strong>catalog.larl.org</strong> (Aspen Discovery)", activeNav: "catalog" },
    communico: { badge: "Communico", html: "Unified Header Preview: Shared header CSS on <strong>larl.libnet.info</strong> (Communico Events)", activeNav: "events" }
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
      navLinks.forEach(a => a.classList.toggle("nav-active", a.getAttribute("data-nav") === cfg.activeNav));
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
      primaryNav.classList.toggle("is-open", !expanded);
    });
    primaryNav.querySelectorAll("a").forEach(a => {
      a.addEventListener("click", () => {
        mobileMenuBtn.setAttribute("aria-expanded", "false");
        primaryNav.classList.remove("is-open");
      });
    });
  }

  // === Sample Account & Holds Logic ===
  const headerHoldsCount = document.getElementById("header-holds-count");
  const tabHoldsCount = document.getElementById("tab-holds-count");
  const tabCheckoutsCount = document.getElementById("tab-checkouts-count");
  const tabEventsCount = document.getElementById("tab-events-count");
  const accountHomeBranchLabel = document.getElementById("account-home-branch-label");
  const accountLiveMsg = document.getElementById("account-live-msg");
  const holdsListEl = document.getElementById("account-holds-list");
  const checkoutsListEl = document.getElementById("account-checkouts-list");
  const savedEventsListEl = document.getElementById("account-events-list");
  const accountBranchSelect = document.getElementById("account-branch-select");

  if (accountBranchSelect) {
    LOCATIONS.forEach(loc => {
      const opt = document.createElement("option");
      opt.value = loc.name;
      opt.textContent = loc.name + " (" + loc.county + " Co.)";
      if (loc.name === patronState.homeBranch) opt.selected = true;
      accountBranchSelect.appendChild(opt);
    });
    accountBranchSelect.addEventListener("change", () => {
      patronState.homeBranch = accountBranchSelect.value;
      renderAccount();
      announceAccount("Sample home pickup branch updated to " + patronState.homeBranch + ".");
    });
  }

  function announceAccount(msg) {
    if (accountLiveMsg) accountLiveMsg.textContent = msg;
  }

  function placeSampleHold(title, author, format, call) {
    const exists = patronState.holds.some(h => h.title.toLowerCase() === title.toLowerCase());
    if (exists) {
      showToast('"' + title + '" is already in your Sample Holds.');
      return;
    }
    patronState.holds.unshift({
      id: "h-" + Date.now(),
      title: title,
      author: author || "LARL Collection",
      format: (format || "Print") + (call ? " · " + call : ""),
      pickup: patronState.homeBranch,
      status: "In Transit / Requested (Sample)",
      paused: false
    });
    renderAccount();
    showToast('Sample hold placed for "' + title + '" at ' + patronState.homeBranch + '.');
  }

  function renderAccount() {
    if (headerHoldsCount) headerHoldsCount.textContent = String(patronState.holds.length);
    if (tabHoldsCount) tabHoldsCount.textContent = String(patronState.holds.length);
    if (tabCheckoutsCount) tabCheckoutsCount.textContent = String(patronState.checkouts.length);
    if (tabEventsCount) tabEventsCount.textContent = String(patronState.savedEvents.length);
    if (accountHomeBranchLabel) accountHomeBranchLabel.textContent = "Home Branch: " + patronState.homeBranch;
    if (accountBranchSelect) accountBranchSelect.value = patronState.homeBranch;

    if (holdsListEl) {
      holdsListEl.innerHTML = "";
      if (patronState.holds.length === 0) {
        holdsListEl.innerHTML = "<li class='account-item'><div class='account-item-info'><strong>No sample holds yet</strong><div class='account-item-meta'>Click 'Place Hold (Sample)' on any book in the catalog or shelf to test the hold queue.</div></div></li>";
      } else {
        patronState.holds.forEach(h => {
          const li = document.createElement("li");
          li.className = "account-item";
          const info = document.createElement("div");
          info.className = "account-item-info";
          info.innerHTML = "<strong>" + h.title + "</strong><div class='account-item-meta'>" + h.author + " · " + h.format + " · Pickup: " + h.pickup + "</div><span class='account-item-status" + (h.paused ? " is-paused" : "") + "'>" + (h.paused ? "Hold Paused (Sample)" : h.status) + "</span>";
          const actions = document.createElement("div");
          actions.className = "account-item-actions";

          const pauseBtn = document.createElement("button");
          pauseBtn.type = "button";
          pauseBtn.className = "btn-xs";
          pauseBtn.textContent = h.paused ? "Resume Hold" : "Pause Hold";
          pauseBtn.addEventListener("click", () => {
            h.paused = !h.paused;
            renderAccount();
            announceAccount((h.paused ? "Paused" : "Resumed") + ' sample hold for "' + h.title + '".');
          });

          const cancelBtn = document.createElement("button");
          cancelBtn.type = "button";
          cancelBtn.className = "btn-xs btn-xs-danger";
          cancelBtn.textContent = "Cancel Hold";
          cancelBtn.addEventListener("click", () => {
            patronState.holds = patronState.holds.filter(item => item.id !== h.id);
            renderAccount();
            announceAccount('Canceled sample hold for "' + h.title + '".');
          });

          actions.appendChild(pauseBtn);
          actions.appendChild(cancelBtn);
          li.appendChild(info);
          li.appendChild(actions);
          holdsListEl.appendChild(li);
        });
      }
    }

    if (checkoutsListEl) {
      checkoutsListEl.innerHTML = "";
      patronState.checkouts.forEach(c => {
        const li = document.createElement("li");
        li.className = "account-item";
        const info = document.createElement("div");
        info.className = "account-item-info";
        info.innerHTML = "<strong>" + c.title + "</strong><div class='account-item-meta'>" + c.author + " · Due: " + c.due + " · Renewals used: " + c.renewals + "</div>";
        const actions = document.createElement("div");
        actions.className = "account-item-actions";
        const renewBtn = document.createElement("button");
        renewBtn.type = "button";
        renewBtn.className = "btn-xs";
        renewBtn.textContent = c.renewals >= 2 ? "Max Renewals (Sample)" : "Renew +21 Days (Sample)";
        renewBtn.disabled = c.renewals >= 2;
        renewBtn.addEventListener("click", () => {
          c.renewals += 1;
          c.due = "Feb " + (8 + c.renewals * 7) + ", 2027 (Renewed · Sample)";
          renderAccount();
          announceAccount('Renewed "' + c.title + '" (Sample).');
        });
        actions.appendChild(renewBtn);
        li.appendChild(info);
        li.appendChild(actions);
        checkoutsListEl.appendChild(li);
      });
    }

    if (savedEventsListEl) {
      savedEventsListEl.innerHTML = "";
      if (patronState.savedEvents.length === 0) {
        savedEventsListEl.innerHTML = "<li class='account-item'><div class='account-item-info'><strong>No saved events yet</strong><div class='account-item-meta'>Use 'Register / RSVP (Sample)' on any program under This Week at LARL.</div></div></li>";
      } else {
        patronState.savedEvents.forEach(ev => {
          const li = document.createElement("li");
          li.className = "account-item";
          const info = document.createElement("div");
          info.className = "account-item-info";
          info.innerHTML = "<strong>" + ev.title + "</strong><div class='account-item-meta'>" + ev.meta + "</div>";
          const actions = document.createElement("div");
          actions.className = "account-item-actions";
          const remBtn = document.createElement("button");
          remBtn.type = "button";
          remBtn.className = "btn-xs btn-xs-danger";
          remBtn.textContent = "Remove";
          remBtn.addEventListener("click", () => {
            patronState.savedEvents = patronState.savedEvents.filter(x => x.id !== ev.id);
            renderAccount();
            announceAccount('Removed "' + ev.title + '" from saved events.');
          });
          actions.appendChild(remBtn);
          li.appendChild(info);
          li.appendChild(actions);
          savedEventsListEl.appendChild(li);
        });
      }
    }
  }

  // Account Modal open/close & tabs
  const accountModal = document.getElementById("account-modal");
  const openAccountBtn = document.getElementById("open-account-btn");
  const accountCloseBtn = document.getElementById("account-close-btn");
  let lastAccountTrigger = null;

  function openAccountModal(trigger) {
    if (!accountModal) return;
    lastAccountTrigger = trigger || document.activeElement;
    renderAccount();
    accountModal.removeAttribute("hidden");
    if (accountCloseBtn) accountCloseBtn.focus();
  }
  function closeAccountModal() {
    if (!accountModal || accountModal.hasAttribute("hidden")) return;
    accountModal.setAttribute("hidden", "");
    if (lastAccountTrigger && typeof lastAccountTrigger.focus === "function") lastAccountTrigger.focus();
  }
  if (openAccountBtn) openAccountBtn.addEventListener("click", () => openAccountModal(openAccountBtn));
  const mobileAccountBtn = document.getElementById("mobile-account-btn");
  if (mobileAccountBtn) mobileAccountBtn.addEventListener("click", () => {
    if (mobileMenuBtn && primaryNav) {
      mobileMenuBtn.setAttribute("aria-expanded", "false");
      primaryNav.classList.remove("is-open");
    }
    openAccountModal(mobileAccountBtn);
  });
  if (accountCloseBtn) accountCloseBtn.addEventListener("click", closeAccountModal);
  if (accountModal) accountModal.addEventListener("click", e => { if (e.target === accountModal) closeAccountModal(); });

  const accountTabs = document.querySelectorAll(".account-tab");
  accountTabs.forEach(tab => {
    tab.addEventListener("click", () => {
      const target = tab.getAttribute("data-acct");
      accountTabs.forEach(t => t.setAttribute("aria-selected", String(t === tab)));
      document.querySelectorAll(".account-panel").forEach(panel => {
        panel.hidden = panel.id !== "acct-panel-" + target;
      });
    });
  });

  // Delegate Place Hold buttons in Kids & Teens section
  document.querySelectorAll(".hold-action-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      placeSampleHold(
        btn.getAttribute("data-title") || "Library Item",
        btn.getAttribute("data-author") || "",
        btn.getAttribute("data-format") || "Print",
        btn.getAttribute("data-call") || ""
      );
    });
  });

  // 4. Unified Search (Catalog + Format Chips / Website & Locations / Events)
  let searchMode = "catalog";
  let activeFormat = "all";
  const modeBtns = document.querySelectorAll(".search-mode-btn");
  const fmtChips = document.querySelectorAll(".fmt-chip");
  const formatBar = document.getElementById("catalog-format-bar");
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
      placeholder: "Search books, audiobooks, authors (e.g., Dooley, Ministry, Stilton)...",
      button: "Search Catalog",
      helper: "Type for instant catalog matches &amp; Sample holds, or submit to search live in LARL's Aspen catalog (<code>catalog.larl.org</code>)."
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
      placeholder: "Search Book Blizzard, Pressbooks, Goodreads, storytimes, or branches...",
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
      if (formatBar) formatBar.hidden = searchMode !== "catalog";
      if (searchInput && searchInput.value.trim()) {
        renderInstantResults(searchInput.value);
      } else if (resultsPanel) {
        resultsPanel.setAttribute("hidden", "");
      }
    });
  });

  fmtChips.forEach(chip => {
    chip.addEventListener("click", () => {
      activeFormat = chip.getAttribute("data-format") || "all";
      fmtChips.forEach(c => c.setAttribute("aria-pressed", String(c === chip)));
      renderInstantResults((searchInput && searchInput.value.trim()) || (activeFormat === "all" ? "" : " "));
    });
  });

  function renderInstantResults(rawQuery) {
    if (!resultsPanel || !resultsList || !resultsHeading) return;
    const query = rawQuery.trim();
    if (!query && (searchMode !== "catalog" || activeFormat === "all")) {
      resultsPanel.setAttribute("hidden", "");
      return;
    }
    const q = query.toLowerCase();
    let items = [];

    if (searchMode === "catalog") {
      items = CATALOG_INDEX.filter(b => {
        const okFmt = activeFormat === "all" || b.formats.includes(activeFormat);
        const okQ = !q || (b.title + " " + b.author + " " + b.audience + " " + b.formats.join(" ") + " " + b.call).toLowerCase().includes(q);
        return okFmt && okQ;
      }).slice(0, 6).map(b => ({
        title: b.title + " — " + b.author,
        meta: b.formats.join(" · ") + " · " + b.call + " · " + b.avail,
        href: "https://catalog.larl.org/Search/Results?lookfor=" + encodeURIComponent(b.title),
        external: true,
        canHold: true,
        book: b
      }));
    } else if (searchMode === "website") {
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
        href: ev.url || ("https://larl.libnet.info/events?term=" + encodeURIComponent(query)),
        external: true
      }));
    }

    resultsList.innerHTML = "";
    if (items.length === 0) {
      resultsHeading.textContent = searchMode === "catalog"
        ? 'No instant preview matches — press Search Catalog to query live Aspen for "' + query + '"'
        : searchMode === "events"
        ? "No preview matches — press Search Events for live Communico results"
        : 'No instant matches for "' + query + '"';
    } else {
      const label = query ? ' for "' + query + '"' : (" in " + activeFormat);
      resultsHeading.textContent = items.length + " preview match" + (items.length === 1 ? "" : "es") + label;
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

        const right = document.createElement("div");
        right.style.display = "flex";
        right.style.gap = "0.5rem";
        right.style.alignItems = "center";
        right.style.flexShrink = "0";

        if (item.canHold && item.book) {
          const holdBtn = document.createElement("button");
          holdBtn.type = "button";
          holdBtn.className = "hold-btn-inline";
          holdBtn.textContent = "Hold (Sample)";
          holdBtn.addEventListener("click", () => {
            placeSampleHold(item.book.title, item.book.author, item.book.formats[0], item.book.call);
          });
          right.appendChild(holdBtn);
        }

        const link = document.createElement("a");
        link.href = item.href;
        link.textContent = "Aspen →";
        if (!item.canHold) link.textContent = "Open →";
        if (item.external) {
          link.target = "_blank";
          link.rel = "noopener";
        }
        right.appendChild(link);
        li.appendChild(left);
        li.appendChild(right);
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
      renderInstantResults(searchInput.value);
    });
  }

  if (clearSearchBtn && resultsPanel && searchInput) {
    clearSearchBtn.addEventListener("click", () => {
      searchInput.value = "";
      activeFormat = "all";
      fmtChips.forEach(c => c.setAttribute("aria-pressed", String(c.getAttribute("data-format") === "all")));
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

      const avail = document.createElement("p");
      avail.className = "book-avail-note";
      avail.textContent = book.avail || "Sample: Available at LARL branches";

      const actions = document.createElement("div");
      actions.className = "book-card-actions";

      const holdBtn = document.createElement("button");
      holdBtn.type = "button";
      holdBtn.className = "hold-btn-inline";
      holdBtn.textContent = "Place Hold (Sample)";
      holdBtn.addEventListener("click", () => {
        placeSampleHold(book.title, book.author, book.formats, book.call || "");
      });

      const link = document.createElement("a");
      link.className = "text-link";
      link.href = "https://catalog.larl.org/Search/Results?lookfor=" + encodeURIComponent(book.title);
      link.target = "_blank";
      link.rel = "noopener";
      link.textContent = "Aspen →";

      actions.appendChild(holdBtn);
      actions.appendChild(link);

      card.appendChild(art);
      card.appendChild(h3);
      card.appendChild(author);
      card.appendChild(formats);
      card.appendChild(avail);
      card.appendChild(actions);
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

  if (shelfPrev && shelfEl) shelfPrev.addEventListener("click", () => shelfEl.scrollBy({ left: -260, behavior: "smooth" }));
  if (shelfNext && shelfEl) shelfNext.addEventListener("click", () => shelfEl.scrollBy({ left: 260, behavior: "smooth" }));
  renderShelf("featured");

  // 6. Communico Events Strip (Audience Chips + Branch Select + Keyword Search + Accessible RSVP Modal)
  const eventsListEl = document.getElementById("events-list");
  const audienceChips = document.querySelectorAll("#event-audience-chips .filter-chip");
  const eventBranchSelect = document.getElementById("event-branch-filter");
  const eventSearchInput = document.getElementById("event-search-input");
  let activeAudience = "all";
  let activeEventBranch = "all";
  let activeEventQuery = "";

  // RSVP Modal
  const rsvpModal = document.getElementById("rsvp-modal");
  const rsvpCloseBtn = document.getElementById("rsvp-close-btn");
  const rsvpTitle = document.getElementById("rsvp-modal-title");
  const rsvpMeta = document.getElementById("rsvp-event-meta");
  const rsvpOfficialLink = document.getElementById("rsvp-official-link");
  const rsvpForm = document.getElementById("rsvp-form");
  const rsvpName = document.getElementById("rsvp-name");
  const rsvpEmail = document.getElementById("rsvp-email");
  const rsvpSeats = document.getElementById("rsvp-seats");
  const rsvpNameErr = document.getElementById("rsvp-name-err");
  const rsvpEmailErr = document.getElementById("rsvp-email-err");
  const rsvpSuccess = document.getElementById("rsvp-success");
  let currentRsvpEvent = null;
  let lastRsvpTrigger = null;

  if (rsvpForm) rsvpForm.setAttribute("data-qb-bound", "1");

  function openRsvpModal(ev, trigger) {
    if (!rsvpModal) return;
    currentRsvpEvent = ev;
    lastRsvpTrigger = trigger || document.activeElement;
    if (rsvpTitle) rsvpTitle.textContent = "Register: " + ev.title;
    if (rsvpMeta) rsvpMeta.textContent = ev.day + " · " + ev.time + " · " + ev.branch + (ev.branch === "All Locations" ? "" : " Branch");
    if (rsvpOfficialLink) rsvpOfficialLink.href = ev.url || "https://larl.libnet.info/events";
    if (rsvpNameErr) { rsvpNameErr.hidden = true; rsvpNameErr.textContent = ""; }
    if (rsvpEmailErr) { rsvpEmailErr.hidden = true; rsvpEmailErr.textContent = ""; }
    if (rsvpName) rsvpName.removeAttribute("aria-invalid");
    if (rsvpEmail) rsvpEmail.removeAttribute("aria-invalid");
    if (rsvpSuccess) { rsvpSuccess.hidden = true; rsvpSuccess.textContent = ""; }
    rsvpModal.removeAttribute("hidden");
    if (rsvpName) rsvpName.focus();
  }
  function closeRsvpModal() {
    if (!rsvpModal || rsvpModal.hasAttribute("hidden")) return;
    rsvpModal.setAttribute("hidden", "");
    if (lastRsvpTrigger && typeof lastRsvpTrigger.focus === "function") lastRsvpTrigger.focus();
  }
  if (rsvpCloseBtn) rsvpCloseBtn.addEventListener("click", closeRsvpModal);
  if (rsvpModal) rsvpModal.addEventListener("click", e => { if (e.target === rsvpModal) closeRsvpModal(); });

  if (rsvpForm) {
    rsvpForm.addEventListener("submit", e => {
      e.preventDefault();
      let valid = true;
      const nameVal = (rsvpName && rsvpName.value || "").trim();
      const emailVal = (rsvpEmail && rsvpEmail.value || "").trim();
      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal);

      if (!nameVal) {
        valid = false;
        if (rsvpName) rsvpName.setAttribute("aria-invalid", "true");
        if (rsvpNameErr) { rsvpNameErr.textContent = "Please enter your full name."; rsvpNameErr.hidden = false; }
      } else {
        if (rsvpName) rsvpName.removeAttribute("aria-invalid");
        if (rsvpNameErr) { rsvpNameErr.hidden = true; rsvpNameErr.textContent = ""; }
      }

      if (!emailVal || !emailOk) {
        valid = false;
        if (rsvpEmail) rsvpEmail.setAttribute("aria-invalid", "true");
        if (rsvpEmailErr) { rsvpEmailErr.textContent = "Please enter a valid email address (e.g., patron@example.com)."; rsvpEmailErr.hidden = false; }
      } else {
        if (rsvpEmail) rsvpEmail.removeAttribute("aria-invalid");
        if (rsvpEmailErr) { rsvpEmailErr.hidden = true; rsvpEmailErr.textContent = ""; }
      }

      if (!valid) {
        if (!nameVal && rsvpName) rsvpName.focus();
        else if (rsvpEmail) rsvpEmail.focus();
        return;
      }

      const seats = rsvpSeats ? rsvpSeats.value : "1";
      if (currentRsvpEvent) {
        if (!patronState.savedEvents.some(x => x.id === currentRsvpEvent.id)) {
          patronState.savedEvents.unshift({
            id: currentRsvpEvent.id,
            title: currentRsvpEvent.title,
            meta: currentRsvpEvent.day + " · " + currentRsvpEvent.branch + " · " + seats + " attendee(s) (Sample)"
          });
          renderAccount();
        }
      }
      if (rsvpSuccess) {
        rsvpSuccess.textContent = "Sample RSVP confirmed for " + nameVal + " (" + seats + " attendee" + (seats === "1" ? "" : "s") + "). Saved in My Account → Saved Events (Sample).";
        rsvpSuccess.hidden = false;
      }
      showToast("Sample RSVP saved to My Account.");
    });
  }

  function renderEvents() {
    if (!eventsListEl) return;
    const q = activeEventQuery.trim().toLowerCase();
    const filtered = EVENTS.filter(ev => {
      const okAudience = activeAudience === "all" || ev.audience === activeAudience;
      const okBranch = activeEventBranch === "all" || ev.branch === activeEventBranch;
      const okQ = !q || (ev.title + " " + ev.branch + " " + ev.audience + " " + ev.desc).toLowerCase().includes(q);
      return okAudience && okBranch && okQ;
    });

    eventsListEl.innerHTML = "";
    if (filtered.length === 0) {
      const empty = document.createElement("div");
      empty.className = "empty-state";
      empty.innerHTML = "No events match those filters. <a href='https://larl.libnet.info/events' target='_blank' rel='noopener'>Browse the live Communico calendar →</a>";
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
      const tagHtml = ev.verified
        ? "<span class='event-badge-verified'>Verified on larl.org</span>"
        : "<span class='event-badge-sample'>Sample schedule</span>";
      pills.innerHTML = "<span class='event-pill branch'>" + ev.branch + (ev.branch === "All Locations" ? "" : " Branch") + "</span><span class='event-pill'>" + ev.audience + "</span>" + tagHtml;

      const h3 = document.createElement("h3");
      h3.textContent = ev.title;

      const p = document.createElement("p");
      p.textContent = ev.desc;

      const actions = document.createElement("div");
      actions.className = "event-card-actions";

      const rsvpBtn = document.createElement("button");
      rsvpBtn.type = "button";
      rsvpBtn.className = "hold-btn-inline";
      rsvpBtn.textContent = "Register / RSVP (Sample)";
      rsvpBtn.addEventListener("click", () => openRsvpModal(ev, rsvpBtn));

      const link = document.createElement("a");
      link.className = "text-link";
      link.href = ev.url || ("https://larl.libnet.info/events?term=" + encodeURIComponent(ev.branch));
      link.target = "_blank";
      link.rel = "noopener";
      link.textContent = "Details on LARL →";

      actions.appendChild(rsvpBtn);
      actions.appendChild(link);

      content.appendChild(pills);
      content.appendChild(h3);
      content.appendChild(p);
      content.appendChild(actions);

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
  if (eventSearchInput) {
    eventSearchInput.addEventListener("input", () => {
      activeEventQuery = eventSearchInput.value;
      renderEvents();
    });
  }
  renderEvents();

  // Kids & Teens Tabs
  const ktTabs = document.querySelectorAll(".kids-tab");
  ktTabs.forEach(tab => {
    tab.addEventListener("click", () => {
      const target = tab.getAttribute("data-kt");
      ktTabs.forEach(t => t.setAttribute("aria-selected", String(t === tab)));
      document.querySelectorAll(".kids-panel").forEach(p => {
        p.hidden = p.id !== "kt-panel-" + target;
      });
    });
  });

  // 7. Interactive 7-County / 22-Location Finder + Hours + Accessible Modal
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
  const modalCloseBtn = document.getElementById("modal-close-btn");
  const modalTypeBadge = document.getElementById("modal-type-badge");
  const modalTitle = document.getElementById("modal-title");
  const modalCounty = document.getElementById("modal-county");
  const modalAddress = document.getElementById("modal-address");
  const modalContact = document.getElementById("modal-contact");
  const modalHoursBox = document.getElementById("modal-hours-box");
  const modalServices = document.getElementById("modal-services");
  const modalOfficialLink = document.getElementById("modal-official-link");
  const modalMapLink = document.getElementById("modal-map-link");
  const modalHomeBranchBtn = document.getElementById("modal-home-branch-btn");
  let lastFocusedEl = null;
  let activeModalLoc = null;

  function openLocationModal(loc, triggerBtn) {
    if (!modalBackdrop) return;
    activeModalLoc = loc;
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
    if (modalHoursBox) {
      const updated = JAN2_UPDATED_HOURS.has(loc.name);
      modalHoursBox.innerHTML = "<strong>Hours:</strong> " + getSampleHours(loc) + (updated ? " <span class='loc-hours-badge'>Jan 2, 2027 Update</span>" : "");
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
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") lastFocusedEl.focus();
  }

  if (modalHomeBranchBtn) {
    modalHomeBranchBtn.addEventListener("click", () => {
      if (!activeModalLoc) return;
      patronState.homeBranch = activeModalLoc.name;
      renderAccount();
      showToast("Sample Home Branch set to " + activeModalLoc.name + ".");
    });
  }

  if (modalCloseBtn) modalCloseBtn.addEventListener("click", closeLocationModal);
  if (modalBackdrop) modalBackdrop.addEventListener("click", e => { if (e.target === modalBackdrop) closeLocationModal(); });

  document.addEventListener("keydown", e => {
    if (e.key === "Escape") {
      closeLocationModal();
      closeAccountModal();
      closeRsvpModal();
    }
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

      const hours = document.createElement("p");
      hours.className = "loc-hours-line";
      hours.innerHTML = getSampleHours(loc) + (JAN2_UPDATED_HOURS.has(loc.name) ? "<span class='loc-hours-badge'>New Jan 2 Hours</span>" : "");

      const tags = document.createElement("div");
      tags.className = "loc-service-tags";
      loc.services.slice(0, 3).forEach(s => {
        const sp = document.createElement("span");
        sp.className = "loc-service-tag";
        sp.textContent = s;
        tags.appendChild(sp);
      });
      if (loc.services.length > 3) {
        const more = document.createElement("span");
        more.className = "loc-service-tag";
        more.textContent = "+" + (loc.services.length - 3) + " more";
        tags.appendChild(more);
      }

      const actions = document.createElement("div");
      actions.className = "loc-card-actions";

      const detailsBtn = document.createElement("button");
      detailsBtn.type = "button";
      detailsBtn.className = "loc-details-btn";
      detailsBtn.textContent = "Hours & Services";
      detailsBtn.addEventListener("click", () => openLocationModal(loc, detailsBtn));

      const ext = document.createElement("a");
      ext.className = "text-link";
      ext.href = loc.url;
      ext.target = "_blank";
      ext.rel = "noopener";
      ext.textContent = "Official Page →";

      actions.appendChild(detailsBtn);
      actions.appendChild(ext);

      card.appendChild(top);
      card.appendChild(h3);
      card.appendChild(addr);
      card.appendChild(phone);
      card.appendChild(hours);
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

  if (locSearchInput) locSearchInput.addEventListener("input", () => { locQuery = locSearchInput.value; renderLocations(); });
  if (locServiceSelect) locServiceSelect.addEventListener("change", () => { activeService = locServiceSelect.value; renderLocations(); });

  renderAccount();
  renderLocations();
})();

// --- Quality-bar polish: per-tablist keyboard navigation + dialog focus trap ---
(function initRfpQualityPolish() {
  document.querySelectorAll('[role="tablist"]').forEach(function (list) {
    var tabs = Array.prototype.slice.call(list.querySelectorAll('[role="tab"]'));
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
