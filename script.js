const DATA = [
  { emoji: "👉", title: "Start", items: [
    "Do I have a solid understanding of the human problem I'm solving with this interface?",
    "Is this low, medium, or high complexity — has that driven my decision on low-fidelity first?",
    "If using reference material, would I be comfortable placing my design next to it without it looking copied?",
    "Have I discussed business/technological constraints with stakeholders or developers?"
  ]},
  { emoji: "🅰️", title: "Typography", items: [
    "Have I chosen font sizes deliberately (ideally 2–4 per screen/section)?",
    "Is there a straggling font size that could be matched with another?",
    "Are there areas where font weight would work better than a size change?",
    "Are there areas where font case (UPPERCASE/Title/Sentence) would work better than a size change?",
    "Does the visual hierarchy of my typography match my intentions?",
    "Do titles and body copy feel right together — is the type scale dynamic and intentional?",
    "Have I defined usage rules for certain sizes/colors, even just in my head?",
    "Are typographic color choices well defined for links/actions/buttons vs. read-only text?",
    "Are there opportunities to add visual interest to typography with decorative/informational elements?",
    "Have I intentionally chosen a specific typeface for specific reasons?",
    "If not using system/open-source fonts, have I checked licensing and dev/stakeholder approval?",
    "Does the typeface convey the right personality or feeling?",
    "Have I considered user-adjustable type size, and is the most important content at least 16px?"
  ]},
  { emoji: "📐", title: "Layout", items: [
    "Have I used the box model concept consistently across every element?",
    "Have I used a clear grid structure (12-column etc.) with properly aligned elements?",
    "Have I used an intentional implicit grid for the negative space around content?",
    "Does my design have enough negative space?",
    "Could negative space double up to create a simpler layout somewhere?",
    "Does anything feel cramped — could info be layered instead?",
    "Is text left/right-aligned and scannable where applicable?",
    "Is there a clear line of continuation, or does the eye dart around the screen?",
    "Are interface elements compositionally balanced with layout anchors?",
    "Are there areas that are mathematically aligned but still feel off — need optical alignment?",
    "Is the density of my design appropriate for the volume of information?",
    "Are there areas to prioritize content more clearly using scale/weight/background color?",
    "Is there appropriate affordance for interactive elements (scrollable, tappable, swipeable)?",
    "Have I considered expandable/collapsible alternatives instead of cramming everything on screen?"
  ]},
  { emoji: "🎨", title: "Color", items: [
    "Have I made a conscious choice between HEX/RGB/HSB, leveraging HSB for a full color scheme?",
    "Have I checked that all elements meet at least WCAG 2.1 AA contrast standards?",
    "Have I made a conscious decision about structural vs. interactive colors?",
    "Have I clearly defined a primary, secondary, and tertiary CTA color and used them accordingly?",
    "Could secondary styles/colors be tweaked to better complement the primary CTA?",
    "Have I strategically defined color usage as an understandable framework?",
    "Does my palette follow a systematic, intentional method based on a base hue?",
    "Is there room for a secondary hue for structural/interactive colors, or is one adequate?",
    "Is there an opportunity for a well-placed gradient — and is any text on it still accessible?",
    "Have I chosen a strict, specific set of greys for the entire project?",
    "Are there greys close in color that could be combined and simplified?",
    "Have I revised the full color palette to include every color and its usage?",
    "Have I considered the Z-axis — are objects closest to the foreground the lightest in color?",
    "If dark UI, have I been extremely conscious with overall contrast?",
    "If dark UI, have I reserved absolute white/black for specific pieces, using near-black/near-white elsewhere?"
  ]},
  { emoji: "💅", title: "Style", items: [
    "Have I consciously decided on a specific design direction?",
    "Can I intentionally describe my designs with specific adjectives?",
    "Have I considered the constraints of the medium I'm designing for?",
    "Have I consciously chosen a corner radius style (hard, slightly rounded, very rounded, pill)?",
    "Have I explored alternatives to my chosen corner radius style?",
    "Have I specifically chosen a certain type of border or divider for my content?",
    "Have I considered using negative space alone instead of a literal line or divider?",
    "Have I made sure borders/dividers don't overpower the actual content?",
    "Have I considered depth, lighting, and shadow intentionally (darkest = back, brightest = forward)?",
    "Have I strongly considered button interaction states — hover, tap, and any fun animations?",
    "Are my buttons working hard enough to create focus on the most important actions?"
  ]},
  { emoji: "🌆", title: "Imagery", items: [
    "Have I intentionally chosen, sourced, or created the best possible imagery for my designs?",
    "Does the imagery make my designs better, or is it distracting?",
    "Am I using a static image where something more dynamic (event/user-driven) could work?",
    "Are there places I could use emoji to create a more unique design?",
    "Am I using a raster bitmap image where CSS or SVG could be used instead?",
    "If using dynamic imagery, have I stress-tested for all-black or all-white images?",
    "For user-generated content, have I considered empty states and the ability to edit/upload?",
    "Are there smart defaults that look nice when no user-generated content has been added?",
    "Is there any imagery that's only 'so-so' and not adding real value?",
    "Have I paid special attention to any icons used in the project?",
    "Are my icons following a strong, consistent pattern of size, color, stroke, and fill?",
    "Are my icons clearly decorative or interactive, with that distinction made obvious?",
    "Are there opportunities to create simple custom illustration to add visual interest?",
    "Have I considered how the product's marketing site or branding should impact the interface?",
    "Is there an app store icon needed, with a fun branded experience across icon/splash/first launch?",
    "If designing a website, have I designed a custom favicon?"
  ]},
  { emoji: "🖥", title: "Elements", items: [
    "Does my project have a clear navigation structure, ideally 5 or fewer top-level items?",
    "Have I designed all input field states (default, hover, focused, disabled, error)?",
    "Do my input fields match the overall style and direction of the project?",
    "Are the forms I've designed absolutely necessary, requiring only the most critical information?",
    "Have I clearly communicated the reasons for requiring certain information?",
    "Is it clear which pieces of information are required for the user to proceed?",
    "Have I considered all error states if information isn't gathered properly?",
    "For user profiles, have I designed both the first-use empty state and the populated state?",
    "Have I carefully considered the implications of a settings screen?",
    "Have I created smart defaults instead of using settings as a dumping ground?",
    "Have I chosen lists vs. card-based layouts based on the actual volume of information?",
    "Are there missing components that might be needed later (e.g. table designs)?",
    "Have I considered the states and function of all components in a well-organized file system?",
    "Is there a need to turn this into an actual documented design system?",
    "Should more stakeholders/developers weigh in on naming and component decisions?"
  ]},
  { emoji: "💪", title: "Tactics", items: [
    "Have I explored lots of alternative versions before deciding by elimination?",
    "For complex projects, have I used low-fidelity design to align the team first?",
    "For web projects, have I fully considered the mobile version to force prioritization?",
    "For applications, have I used a mobile-first approach for simplicity?",
    "For marketing sites, have I explored strong desktop versions before constraining to mobile?",
    "For iOS apps, have I made intentional decisions about following or deviating from Apple HIG?",
    "For Android apps, have I decided to use Material Design, or have strong reasons not to?",
    "Have I used intentional placeholder copy/images that support specific target users?",
    "Have I told a story with my designs that I could effectively present?",
    "Are my designs organized clearly to showcase specific features and flows?",
    "Have I created the necessary prototypes to experiment with animations and interactions?",
    "Do I need separate prototype flows to describe functionality to stakeholders or developers?",
    "Have I been an excellent communicator, so my developer already knows what they need at handoff?"
  ]}
];

const answers = {}; // key: "s{sectionIdx}-i{itemIdx}" -> {val, note}
let currentSection = 0;
let totalItems = 0;
DATA.forEach(s => totalItems += s.items.length);

function keyFor(si, ii) { return "s" + si + "-i" + ii; }

// --- Themes, LocalStorage, and Init Setup ---

// Immediate theme loading (prevent flash)
(function loadTheme() {
  const savedTheme = localStorage.getItem("ui_checklist_theme");
  if (savedTheme === "dark" || (!savedTheme && window.matchMedia("(prefers-color-scheme: dark)").matches)) {
    document.body.classList.add("dark-mode");
  }
})();

// Restore Answers & Meta on start
const savedAnswers = localStorage.getItem("ui_checklist_answers");
if (savedAnswers) {
  try {
    Object.assign(answers, JSON.parse(savedAnswers));
  } catch(e) {
    console.error("Error loading saved answers", e);
  }
}

const savedActiveSection = localStorage.getItem("ui_checklist_active_section");
if (savedActiveSection !== null) {
  if (savedActiveSection === "summary") {
    currentSection = "summary";
  } else {
    const parsed = parseInt(savedActiveSection, 10);
    if (!isNaN(parsed) && parsed >= 0 && parsed < DATA.length) {
      currentSection = parsed;
    }
  }
}

document.addEventListener("DOMContentLoaded", () => {
  // Theme Toggle listener
  const themeToggle = document.getElementById("theme-toggle");
  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const isDark = document.body.classList.toggle("dark-mode");
      localStorage.setItem("ui_checklist_theme", isDark ? "dark" : "light");
    });
  }
  
  // Meta Details Form saving/loading
  const metaProject = document.getElementById("meta-project");
  const metaReviewer = document.getElementById("meta-reviewer");
  const metaDate = document.getElementById("meta-date");
  
  function saveMeta() {
    const meta = {
      project: metaProject.value,
      reviewer: metaReviewer.value,
      date: metaDate.value
    };
    localStorage.setItem("ui_checklist_meta", JSON.stringify(meta));
  }
  
  if (metaProject && metaReviewer && metaDate) {
    metaProject.addEventListener("input", saveMeta);
    metaReviewer.addEventListener("input", saveMeta);
    metaDate.addEventListener("change", saveMeta);
    
    // Load meta
    const meta = JSON.parse(localStorage.getItem("ui_checklist_meta"));
    if (meta) {
      metaProject.value = meta.project || "";
      metaReviewer.value = meta.reviewer || "";
      metaDate.value = meta.date || "";
    }
  }
  
  // Search feature initialization
  const searchInput = document.getElementById("search-input");
  const clearSearchBtn = document.getElementById("clear-search");
  
  if (searchInput && clearSearchBtn) {
    searchInput.addEventListener("input", (e) => {
      const query = e.target.value.trim().toLowerCase();
      if (query.length > 0) {
        clearSearchBtn.style.display = "block";
        renderSearchResults(query);
      } else {
        clearSearchBtn.style.display = "none";
        restoreStandardView();
      }
    });
    
    clearSearchBtn.addEventListener("click", () => {
      clearSearchInput();
    });
  }
  
  // Mobile Sidebar Drawer toggle
  const sidebarToggle = document.getElementById("sidebar-toggle");
  const sidebar = document.querySelector(".sidebar");
  const sidebarOverlay = document.getElementById("sidebar-overlay");

  function openSidebar() {
    if (sidebar) sidebar.classList.add("open");
    if (sidebarOverlay) sidebarOverlay.classList.add("visible");
    document.body.style.overflow = "hidden";
  }

  function closeSidebar() {
    if (sidebar) sidebar.classList.remove("open");
    if (sidebarOverlay) sidebarOverlay.classList.remove("visible");
    document.body.style.overflow = "";
  }

  if (sidebarToggle) {
    sidebarToggle.addEventListener("click", () => {
      const isOpen = sidebar && sidebar.classList.contains("open");
      if (isOpen) {
        closeSidebar();
      } else {
        openSidebar();
      }
    });
  }

  if (sidebarOverlay) {
    sidebarOverlay.addEventListener("click", closeSidebar);
  }

  // Expose closeSidebar globally so nav pills can call it
  window._closeMobileSidebar = closeSidebar;
  
  // Final render initialization
  buildNav();
  buildSections();
  showSection(currentSection);
  updateProgress();
});

// --- Core App UI Generation ---

function buildNav() {
  const nav = document.getElementById("section-nav");
  if (!nav) return;
  nav.innerHTML = "";
  
  DATA.forEach((s, si) => {
    let answered = 0;
    s.items.forEach((item, ii) => {
      const k = keyFor(si, ii);
      if (answers[k] && answers[k].val) answered++;
    });
    
    const isDone = answered === s.items.length;
    const pill = document.createElement("div");
    pill.className = "section-pill" + (si === currentSection ? " active" : "");
    
    let countHTML = `<span class="count">${answered}/${s.items.length}</span>`;
    if (isDone) {
      countHTML = `<span class="count" style="background-color:#10b981; color:#fff; font-weight:700;">✓ Done</span>`;
    }
    
    pill.innerHTML = `${s.emoji} ${s.title} ${countHTML}`;
    pill.onclick = () => {
      clearSearchInput();
      showSection(si);
      if (window._closeMobileSidebar) window._closeMobileSidebar();
    };
    nav.appendChild(pill);
  });
  
  // Summary Pill
  const summaryPill = document.createElement("div");
  summaryPill.className = "section-pill" + (currentSection === "summary" ? " active" : "");
  summaryPill.innerHTML = `📊 Summary`;
  summaryPill.onclick = () => {
    clearSearchInput();
    showSection("summary");
    if (window._closeMobileSidebar) window._closeMobileSidebar();
  };
  nav.appendChild(summaryPill);
}

function buildSections() {
  const main = document.getElementById("main-sections");
  if (!main) return;
  main.innerHTML = "";
  
  DATA.forEach((s, si) => {
    const panel = document.createElement("div");
    panel.className = "section-panel" + (si === currentSection ? " active" : "");
    panel.id = "panel-" + si;

    let html = `<div class="section-head">
      <span class="section-emoji">${s.emoji}</span>
      <h2 class="section-title">${s.title}</h2>
    </div>
    <p class="section-sub">${s.items.length} items in this section</p>`;

    s.items.forEach((text, ii) => {
      const k = keyFor(si, ii);
      const a = answers[k] || {};
      const val = a.val || "";
      const note = a.note || "";
      
      html += `
      <div class="item-card" id="card-${si}-${ii}" data-key="${k}">
        <div class="item-num">#${globalIndex(si, ii)}</div>
        <div class="item-text">${text}</div>
        <div class="answer-row" data-key="${k}">
          <button class="ans-btn ${val === 'yes' ? 'selected' : ''}" data-val="yes" onclick="setAnswer('${k}','yes')">Yes</button>
          <button class="ans-btn ${val === 'partial' ? 'selected' : ''}" data-val="partial" onclick="setAnswer('${k}','partial')">Partial</button>
          <button class="ans-btn ${val === 'no' ? 'selected' : ''}" data-val="no" onclick="setAnswer('${k}','no')">Needs work</button>
          <button class="ans-btn ${val === 'na' ? 'selected' : ''}" data-val="na" onclick="setAnswer('${k}','na')">N/A</button>
        </div>
        <textarea class="note-input" placeholder="Optional note (e.g. what to fix, client feedback)..." data-notekey="${k}" oninput="setNote('${k}', this.value)">${note}</textarea>
      </div>`;
    });

    html += `<div class="nav-buttons">
      <button class="btn btn-ghost" onclick="prevSection()" ${si === 0 ? "disabled" : ""}>← Previous Section</button>
      <button class="btn btn-primary" onclick="nextSection()">${si === DATA.length - 1 ? "Go to Summary →" : "Next Section →"}</button>
    </div>`;

    panel.innerHTML = html;
    main.appendChild(panel);
  });
}

function globalIndex(si, ii) {
  let n = 0;
  for (let i = 0; i < si; i++) n += DATA[i].items.length;
  return n + ii + 1;
}

function setAnswer(key, val) {
  if (!answers[key]) answers[key] = {};
  answers[key].val = (answers[key].val === val) ? null : val;
  
  // Update selection states in all matching DOM elements (syncs search/regular view)
  const rows = document.querySelectorAll(`.answer-row[data-key="${key}"]`);
  rows.forEach(row => {
    row.querySelectorAll(".ans-btn").forEach(b => {
      b.classList.toggle("selected", b.dataset.val === answers[key].val);
    });
  });
  
  localStorage.setItem("ui_checklist_answers", JSON.stringify(answers));
  updateProgress();
  buildNav();
}

function setNote(key, val) {
  if (!answers[key]) answers[key] = {};
  answers[key].note = val;
  
  // Sync notes in both standard and search view textareas
  const textareas = document.querySelectorAll(`textarea[data-notekey="${key}"]`);
  textareas.forEach(ta => {
    if (ta.value !== val) ta.value = val;
  });
  
  localStorage.setItem("ui_checklist_answers", JSON.stringify(answers));
}

function updateProgress() {
  const answered = Object.values(answers).filter(a => a.val).length;
  const pct = Math.round((answered / totalItems) * 100);
  
  const fill = document.getElementById("progress-fill");
  const txt = document.getElementById("progress-text");
  const pctText = document.getElementById("progress-pct");
  
  if (fill) fill.style.width = pct + "%";
  if (txt) txt.textContent = answered + " of " + totalItems + " answered";
  if (pctText) pctText.textContent = pct + "%";
}

function showSection(si) {
  currentSection = si;
  localStorage.setItem("ui_checklist_active_section", si);
  
  document.querySelectorAll(".section-panel").forEach(p => p.classList.remove("active"));
  
  const summaryPanel = document.getElementById("summary-panel");
  if (summaryPanel) summaryPanel.classList.remove("active");
  
  if (si === "summary") {
    buildSummary();
    if (summaryPanel) summaryPanel.classList.add("active");
  } else {
    const p = document.getElementById("panel-" + si);
    if (p) p.classList.add("active");
  }
  
  buildNav();
  window.scrollTo({top: 0, behavior: "smooth"});
}

function nextSection() {
  if (currentSection === DATA.length - 1) { showSection("summary"); return; }
  if (currentSection === "summary") return;
  showSection(currentSection + 1);
}

function prevSection() {
  if (currentSection === 0 || currentSection === "summary") return;
  showSection(currentSection - 1);
}

// --- Search Filter Logic ---

function renderSearchResults(query) {
  // Hide standard section panels and welcome card
  document.querySelectorAll(".section-panel").forEach(p => p.classList.remove("active"));
  const summaryPanel = document.getElementById("summary-panel");
  if (summaryPanel) summaryPanel.classList.remove("active");
  
  const welcome = document.getElementById("welcome-card");
  if (welcome) welcome.style.display = "none";
  
  // Deactivate navigation pills
  document.querySelectorAll(".section-pill").forEach(p => p.classList.remove("active"));
  
  // Accumulate matches
  const matches = [];
  DATA.forEach((s, si) => {
    s.items.forEach((text, ii) => {
      if (text.toLowerCase().includes(query)) {
        matches.push({ si, ii, text, sectionTitle: s.title, emoji: s.emoji });
      }
    });
  });
  
  const mainSections = document.getElementById("main-sections");
  if (!mainSections) return;
  mainSections.innerHTML = "";
  
  const searchResultsPanel = document.createElement("div");
  searchResultsPanel.className = "section-panel active";
  
  let html = `<div class="section-head">
    <span class="section-emoji">🔍</span>
    <h2 class="section-title">Search Results</h2>
  </div>
  <p class="section-sub">${matches.length} items match your search for "${query}"</p>`;
  
  if (matches.length === 0) {
    html += `<div class="empty-flags">No checklist items match your query. Try keywords like "font", "contrast", or "iOS".</div>`;
  } else {
    matches.forEach(m => {
      const k = keyFor(m.si, m.ii);
      const a = answers[k] || {};
      const val = a.val || "";
      const note = a.note || "";
      
      html += `
      <div class="item-card" id="card-${m.si}-${m.ii}" data-key="${k}">
        <div class="flag-section-name" style="font-size:10px; font-weight:700; color:var(--text-soft); text-transform:uppercase; letter-spacing:0.08em; margin-bottom:6px;">
          ${m.emoji} ${m.sectionTitle} · Item #${globalIndex(m.si, m.ii)}
        </div>
        <div class="item-text">${m.text}</div>
        <div class="answer-row" data-key="${k}">
          <button class="ans-btn ${val === 'yes' ? 'selected' : ''}" data-val="yes" onclick="setAnswer('${k}','yes')">Yes</button>
          <button class="ans-btn ${val === 'partial' ? 'selected' : ''}" data-val="partial" onclick="setAnswer('${k}','partial')">Partial</button>
          <button class="ans-btn ${val === 'no' ? 'selected' : ''}" data-val="no" onclick="setAnswer('${k}','no')">Needs work</button>
          <button class="ans-btn ${val === 'na' ? 'selected' : ''}" data-val="na" onclick="setAnswer('${k}','na')">N/A</button>
        </div>
        <textarea class="note-input" placeholder="Optional note (e.g. what to fix, client feedback)..." data-notekey="${k}" oninput="setNote('${k}', this.value)">${note}</textarea>
      </div>`;
    });
  }
  
  searchResultsPanel.innerHTML = html;
  mainSections.appendChild(searchResultsPanel);
}

function restoreStandardView() {
  const welcome = document.getElementById("welcome-card");
  if (welcome) welcome.style.display = "block";
  buildSections();
  showSection(currentSection);
}

function clearSearchInput() {
  const searchInput = document.getElementById("search-input");
  const clearSearchBtn = document.getElementById("clear-search");
  if (searchInput) searchInput.value = "";
  if (clearSearchBtn) clearSearchBtn.style.display = "none";
  restoreStandardView();
}

// --- Summary & Report Logic ---

function buildSummary() {
  let yes = 0, partial = 0, no = 0, na = 0;
  const flags = [];
  
  DATA.forEach((s, si) => {
    s.items.forEach((text, ii) => {
      const k = keyFor(si, ii);
      const a = answers[k];
      if (!a || !a.val) return;
      if (a.val === "yes") yes++;
      else if (a.val === "partial") { 
        partial++; 
        flags.push({si, ii, section: s.title, text, note: a.note, type: "partial", emoji: s.emoji}); 
      }
      else if (a.val === "no") { 
        no++; 
        flags.push({si, ii, section: s.title, text, note: a.note, type: "no", emoji: s.emoji}); 
      }
      else if (a.val === "na") na++;
    });
  });
  
  const elYes = document.getElementById("stat-yes");
  const elPartial = document.getElementById("stat-partial");
  const elNo = document.getElementById("stat-no");
  const elNa = document.getElementById("stat-na");
  
  if (elYes) elYes.textContent = yes;
  if (elPartial) elPartial.textContent = partial;
  if (elNo) elNo.textContent = no;
  if (elNa) elNa.textContent = na;

  const flagList = document.getElementById("flag-list");
  if (!flagList) return;
  
  if (flags.length === 0) {
    flagList.innerHTML = `<div class="empty-flags">No items flagged as "Partial" or "Needs Work" yet — fill out the checklist and review results here! 🎉</div>`;
  } else {
    flagList.innerHTML = flags.map(f => `
      <div class="flag-item ${f.type === 'partial' ? 'partial' : ''}">
        <div class="flag-section-name">${f.emoji} ${f.section} · ${f.type === 'partial' ? 'Partial' : 'Needs Work'} · Item #${globalIndex(f.si, f.ii)}</div>
        <div style="font-weight: 600; color: var(--text-main);">${f.text}</div>
        ${f.note ? `<div class="flag-note">"${f.note}"</div>` : ""}
        <a class="flag-backlink" onclick="jumpToItem(${f.si}, ${f.ii})">
          <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="margin-right:2px;"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
          Go to item
        </a>
      </div>
    `).join("");
  }
}

function jumpToItem(si, ii) {
  clearSearchInput();
  showSection(si);
  
  setTimeout(() => {
    const card = document.getElementById(`card-${si}-${ii}`);
    if (card) {
      card.scrollIntoView({ behavior: "smooth", block: "center" });
      
      // Temporary glowing accent to highlight
      card.style.outline = "2.5px solid var(--border-focus)";
      card.style.boxShadow = "var(--shadow-glow)";
      
      setTimeout(() => {
        card.style.outline = "none";
        card.style.boxShadow = "";
      }, 2000);
    }
  }, 200);
}

function buildSummaryText() {
  const metaProject = document.getElementById("meta-project");
  const metaReviewer = document.getElementById("meta-reviewer");
  const metaDate = document.getElementById("meta-date");
  
  const project = (metaProject && metaProject.value) || "Untitled project";
  const reviewer = (metaReviewer && metaReviewer.value) || "—";
  const date = (metaDate && metaDate.value) || "—";
  
  let yes = 0, partial = 0, no = 0, na = 0;
  let lines = [];
  lines.push(`UI DESIGN REVIEW — ${project}`);
  lines.push(`Reviewed with: ${reviewer}    Date: ${date}`);
  lines.push("=".repeat(60));

  DATA.forEach((s, si) => {
    const sectionLines = [];
    s.items.forEach((text, ii) => {
      const k = keyFor(si, ii);
      const a = answers[k];
      if (!a || !a.val) return;
      if (a.val === "yes") yes++;
      else if (a.val === "partial") partial++;
      else if (a.val === "no") no++;
      else if (a.val === "na") na++;
      const label = { yes: "✅ Yes", partial: "⚠️ Partial", no: "❌ Needs work", na: "➖ N/A" }[a.val];
      sectionLines.push(`  [${label}] Item #${globalIndex(si, ii)}: ${text}${a.note ? "\n      Note: " + a.note : ""}`);
    });
    if (sectionLines.length) {
      lines.push(`\n${s.emoji} ${s.title.toUpperCase()}`);
      lines.push(...sectionLines);
    }
  });

  lines.splice(3, 0, `Summary: ${yes} Yes · ${partial} Partial · ${no} Needs work · ${na} N/A\n`);
  return lines.join("\n");
}

function copySummary() {
  const text = buildSummaryText();
  navigator.clipboard.writeText(text).then(() => {
    alert("Summary copied to clipboard — paste it into your notes, email, or Slack.");
  }).catch(() => {
    alert("Couldn't access clipboard automatically. Please download the text file instead.");
  });
}

// Download text file summary
function downloadSummary() {
  const text = buildSummaryText();
  const blob = new Blob([text], { type: "text/plain" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  
  const metaProject = document.getElementById("meta-project");
  const project = ((metaProject && metaProject.value) || "ui-review").replace(/[^a-z0-9]+/gi, "-").toLowerCase();
  
  a.href = url;
  a.download = `${project}-checklist-summary.txt`;
  a.click();
  URL.revokeObjectURL(url);
}

function resetAll() {
  if (!confirm("Reset checklist? This clears all answers, notes, and local storage progress. This action cannot be undone.")) return;
  
  for (const k in answers) delete answers[k];
  localStorage.removeItem("ui_checklist_answers");
  localStorage.removeItem("ui_checklist_meta");
  localStorage.removeItem("ui_checklist_active_section");
  
  const metaProject = document.getElementById("meta-project");
  const metaReviewer = document.getElementById("meta-reviewer");
  const metaDate = document.getElementById("meta-date");
  
  if (metaProject) metaProject.value = "";
  if (metaReviewer) metaReviewer.value = "";
  if (metaDate) metaDate.value = "";
  
  currentSection = 0;
  
  buildSections();
  showSection(0);
  updateProgress();
}
