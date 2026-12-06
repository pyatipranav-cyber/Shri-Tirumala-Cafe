/* =====================================================================
   Shree Tirumala Café — behaviour. No libraries, no build step.
   Content comes from config.js (CAFE) and menu.js (MENU).
   ===================================================================== */
(function () {
  "use strict";
  var C = window.CAFE || {};
  var MENU = window.MENU || [];
  var CATS = window.MENU_CATEGORIES || [];
  var SIG = window.SIGNATURE_IDS || [];
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function digits(s) { return String(s || "").replace(/\D/g, ""); }
  function toast(msg) {
    var t = $("[data-toast]"); if (!t) return;
    t.textContent = msg; t.classList.add("show");
    clearTimeout(toast._t); toast._t = setTimeout(function () { t.classList.remove("show"); }, 3200);
  }
  function hashTone(str) { var h = 0; for (var i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) >>> 0; return h % 6; }

  /* ---------- Image slots: load real photo if the file exists ---------- */
  function hydrateSlot(slot) {
    if (slot.dataset.done) return; slot.dataset.done = "1";
    var src = slot.dataset.src; if (!src) return;
    slot.setAttribute("data-tone", String(hashTone(src)));
    slot.setAttribute("role", "img");
    slot.setAttribute("aria-label", slot.dataset.alt || "");
    var img = new Image();
    img.decoding = "async";
    img.alt = slot.dataset.alt || "";
    img.onload = function () {
      slot.removeAttribute("role"); slot.removeAttribute("aria-label");
      slot.appendChild(img);
      requestAnimationFrame(function () { slot.classList.add("has-img"); });
    };
    img.src = src;
  }
  function hydrateAll(root) {
    var slots = $$(".img-slot", root);
    if (!("IntersectionObserver" in window)) { slots.forEach(hydrateSlot); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { hydrateSlot(e.target); io.unobserve(e.target); } });
    }, { rootMargin: "300px" });
    slots.forEach(function (s) {
      s.setAttribute("data-tone", String(hashTone(s.dataset.src || "x")));
      if (s.classList.contains("hero-img")) hydrateSlot(s); else io.observe(s);
    });
  }

  /* ---------- Contact actions ---------- */
  var phone = digits(C.phone);
  var wa = digits(C.whatsapp || C.phone);
  var addrText = [C.address && C.address.line1, C.address && C.address.line2, C.address && C.address.pin].filter(Boolean).join(", ");
  var dirUrl = "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(C.mapQuery || addrText);
  function waLink(text) { return "https://wa.me/" + wa + (text ? "?text=" + encodeURIComponent(text) : ""); }
  function prettyPhone(d) {
    if (!d) return "";
    if (d.length === 12 && d.indexOf("91") === 0) return "+91 " + d.slice(2, 7) + " " + d.slice(7);
    return "+" + d;
  }

  $$("[data-action]").forEach(function (a) {
    var act = a.dataset.action;
    if (act === "call") {
      if (phone) a.href = "tel:+" + phone;
      else a.addEventListener("click", function (e) { e.preventDefault(); toast("Phone number coming soon — add it in config.js"); });
    } else if (act === "whatsapp") {
      if (wa) { a.href = waLink("Hi " + (C.name || "") + ", I'd like to place an order."); a.target = "_blank"; a.rel = "noopener"; }
      else a.addEventListener("click", function (e) { e.preventDefault(); toast("WhatsApp number coming soon — add it in config.js"); });
    } else if (act === "directions") {
      a.href = dirUrl; a.target = "_blank"; a.rel = "noopener";
    }
  });
  $$("[data-phone-text]").forEach(function (el) { el.textContent = phone ? prettyPhone(phone) : "Call us"; });

  /* ---------- Text from config ---------- */
  if (C.nameKannada) $$("[data-name-kn]").forEach(function (el) { el.textContent = C.nameKannada; });
  if (C.tagline) $$("[data-tagline]").forEach(function (el) { el.textContent = C.tagline; });
  var addrEl = $("[data-address]");
  if (addrEl && C.address) {
    addrEl.innerHTML = "<strong>" + esc(C.name) + "</strong><br>" + esc(C.address.line1) + "<br>" + esc(C.address.line2) +
      (C.address.pin ? " – " + esc(C.address.pin) : "") + (C.address.landmark ? "<br><span class='muted'>" + esc(C.address.landmark) + "</span>" : "");
  }
  var fa = $("[data-foot-address]"); if (fa) fa.textContent = addrText;
  var yr = $("[data-year]"); if (yr) yr.textContent = new Date().getFullYear();
  var map = $("[data-map]"); if (map) map.src = "https://www.google.com/maps?q=" + encodeURIComponent(C.mapQuery || addrText) + "&output=embed";

  /* ---------- Hours + open now ---------- */
  var DAYS = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];
  var DAY_NAMES = { mon: "Monday", tue: "Tuesday", wed: "Wednesday", thu: "Thursday", fri: "Friday", sat: "Saturday", sun: "Sunday" };
  function fmt(t) {
    var p = t.split(":"), h = +p[0], m = p[1];
    var ap = h >= 12 ? "PM" : "AM"; h = h % 12 || 12;
    return h + (m !== "00" ? ":" + m : "") + " " + ap;
  }
  function mins(t) { var p = t.split(":"); return +p[0] * 60 + +p[1]; }
  function istNow() { // café time is always IST, whatever the visitor's phone says
    var d = new Date(); var utc = d.getTime() + d.getTimezoneOffset() * 60000;
    return new Date(utc + 330 * 60000);
  }
  (function hours() {
    var H = C.hours || {};
    var now = istNow(), today = DAYS[now.getDay()];
    var tbl = $("[data-hours]");
    if (tbl) {
      tbl.innerHTML = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"].map(function (d) {
        var h = H[d];
        return "<tr" + (d === today ? " class='today'" : "") + "><td>" + DAY_NAMES[d] + (d === today ? " (today)" : "") +
          "</td><td>" + (h ? fmt(h[0]) + " – " + fmt(h[1]) : "Closed") + "</td></tr>";
      }).join("");
    }
    var chip = $("[data-open-status]"); if (!chip) return;
    var h = H[today], cur = now.getHours() * 60 + now.getMinutes();
    if (h && cur >= mins(h[0]) && cur < mins(h[1])) {
      chip.classList.add("open"); chip.textContent = "Open now · till " + fmt(h[1]);
    } else {
      chip.classList.add("closed");
      for (var i = 0; i < 8; i++) {
        var dKey = DAYS[(now.getDay() + i) % 7], dh = H[dKey];
        if (!dh) continue;
        if (i === 0 && cur >= mins(dh[0])) continue;
        chip.textContent = "Closed · opens " + (i === 0 ? "today " : i === 1 ? "tomorrow " : DAY_NAMES[dKey] + " ") + fmt(dh[0]);
        return;
      }
      chip.textContent = "Closed";
    }
  })();

  /* ---------- Menu ---------- */
  function priceHTML(p) { return (p === null || p === undefined || p === "") ? "<span class='price ask'>Ask at counter</span>" : "<span class='price'>₹" + esc(p) + "</span>"; }
  function tagsHTML(item) {
    return "<span class='veg-mark" + (item.veg === false ? " nonveg" : "") + "' role='img' aria-label='" + (item.veg === false ? "Non-vegetarian" : "Vegetarian") + "'></span>" +
      (item.tags || []).map(function (t) { return "<span class='tag " + esc(t) + "'>" + esc(t === "bestseller" ? "Bestseller" : t) + "</span>"; }).join("") +
      (item.available === false ? "<span class='tag jain'>Sold out today</span>" : "");
  }
  var byId = {}; MENU.forEach(function (m) { byId[m.id] = m; });

  var sigWrap = $("[data-signatures]");
  if (sigWrap) {
    sigWrap.innerHTML = SIG.map(function (id, i) {
      var m = byId[id]; if (!m) return "";
      return "<article class='sig-card reveal' style='--d:" + (i * 0.08) + "s'>" +
        "<div class='img-slot' data-src='" + esc(m.img) + "' data-alt='" + esc(m.name + " at " + C.name + ", Belagavi") + "'></div>" +
        "<div class='sig-body'><div class='tags'>" + tagsHTML(m) + "</div><h3>" + esc(m.name) + "</h3><p>" + esc(m.desc) + "</p>" + priceHTML(m.price) + "</div></article>";
    }).join("");
  }

  var grid = $("[data-menu]"), filters = $("[data-filters]"), search = $("[data-search]"), empty = $("[data-menu-empty]");
  var state = { cat: "all", q: "" };
  if (grid) {
    grid.innerHTML = MENU.map(function (m) {
      return "<article class='m-item" + (m.available === false ? " unavailable" : "") + "' data-cat='" + esc(m.cat) + "' data-text='" + esc((m.name + " " + m.desc).toLowerCase()) + "'>" +
        "<div class='img-slot' data-src='" + esc(m.img) + "' data-alt='" + esc(m.name) + "'></div>" +
        "<div><div class='m-top'><h3>" + esc(m.name) + "</h3><span class='lead' aria-hidden='true'></span>" + priceHTML(m.price) + "</div>" +
        "<p class='m-desc'>" + esc(m.desc) + "</p><div class='tags'>" + tagsHTML(m) + "</div></div></article>";
    }).join("");
  }
  if (filters) {
    var all = [{ id: "all", label: "All" }].concat(CATS);
    filters.innerHTML = all.map(function (c) {
      var n = c.id === "all" ? MENU.length : MENU.filter(function (m) { return m.cat === c.id; }).length;
      return "<button class='chip' role='tab' data-cat='" + esc(c.id) + "' aria-selected='" + (c.id === "all") + "'>" + esc(c.label) + "<span class='n'>" + n + "</span></button>";
    }).join("");
    filters.addEventListener("click", function (e) {
      var b = e.target.closest(".chip"); if (!b) return;
      $$(".chip", filters).forEach(function (x) { x.setAttribute("aria-selected", String(x === b)); });
      state.cat = b.dataset.cat; applyFilter();
      b.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", inline: "center", block: "nearest" });
    });
  }
  if (search) search.addEventListener("input", function () { state.q = search.value.trim().toLowerCase(); applyFilter(); });

  function applyFilter() {
    var items = $$(".m-item", grid), shown = 0;
    items.forEach(function (el) {
      var ok = (state.cat === "all" || el.dataset.cat === state.cat) && (!state.q || el.dataset.text.indexOf(state.q) > -1);
      if (ok) {
        shown++;
        if (el.hidden) {
          el.hidden = false; el.classList.add("is-out");
          requestAnimationFrame(function () { requestAnimationFrame(function () { el.classList.remove("is-out"); }); });
        }
      } else if (!el.hidden) {
        if (reduceMotion) { el.hidden = true; return; }
        el.classList.add("is-out");
        setTimeout(function () { if (el.classList.contains("is-out")) el.hidden = true; }, 300);
      }
    });
    if (empty) empty.hidden = shown > 0;
  }

  /* ---------- Offers ---------- */
  var offWrap = $("[data-offers]"), offSec = $("[data-offers-section]");
  if (offWrap) {
    var offers = C.offers || [];
    if (!offers.length && offSec) offSec.hidden = true;
    offWrap.innerHTML = offers.map(function (o, i) {
      return "<article class='offer reveal' style='--d:" + (i * 0.08) + "s'>" + (o.tag ? "<span class='tag'>" + esc(o.tag) + "</span>" : "") +
        "<h3>" + esc(o.title) + "</h3><p>" + esc(o.text) + "</p></article>";
    }).join("");
  }

  /* ---------- Ratings & reviews (real data only) ---------- */
  var L = C.links || {};
  var rWrap = $("[data-ratings]");
  if (rWrap) {
    rWrap.innerHTML = (C.ratings || []).map(function (r) {
      var link = r.source === "Zomato" ? L.zomato : r.source === "Google" ? L.google : "";
      var full = Math.round(r.score);
      var inner = "<span class='score'>" + esc(r.score.toFixed(1)) + "</span><span><span class='stars' aria-hidden='true'>" +
        "★★★★★".slice(0, full) + "☆☆☆☆☆".slice(0, 5 - full) + "</span><strong> on " + esc(r.source) + "</strong><small>" + esc(r.note || "") + "</small></span>";
      return link ? "<a class='rating' href='" + esc(link) + "' target='_blank' rel='noopener'>" + inner + "</a>" : "<div class='rating'>" + inner + "</div>";
    }).join("");
    if (!(C.ratings || []).length) rWrap.hidden = true;
  }
  var revWrap = $("[data-reviews]");
  if (revWrap) {
    revWrap.innerHTML = (C.reviews || []).map(function (r, i) {
      return "<blockquote class='review reveal' style='--d:" + (i * 0.08) + "s'><p>" + esc(r.text) + "</p><footer>" + esc(r.name) +
        (r.source ? " <span>· " + esc(r.source) + "</span>" : "") + "</footer></blockquote>";
    }).join("");
  }
  var cta = $("[data-review-cta]");
  if (cta) {
    var btns = "";
    if (L.googleReview) btns += "<a class='btn btn-maroon' href='" + esc(L.googleReview) + "' target='_blank' rel='noopener'>Review us on Google</a>";
    if (L.google) btns += "<a class='btn btn-outline' href='" + esc(L.google) + "' target='_blank' rel='noopener'>Read Google reviews</a>";
    if (L.zomato) btns += "<a class='btn btn-outline' href='" + esc(L.zomato) + "' target='_blank' rel='noopener'>See us on Zomato</a>";
    cta.innerHTML = "<p>Enjoyed your tiffin? A two-line review helps other Belagavi families find us.</p>" + btns;
  }

  /* ---------- Socials ---------- */
  var soc = $("[data-socials]");
  if (soc) {
    var names = { instagram: "Instagram", facebook: "Facebook", google: "Google", zomato: "Zomato", swiggy: "Swiggy" };
    soc.innerHTML = Object.keys(names).filter(function (k) { return L[k]; }).map(function (k) {
      return "<a href='" + esc(L[k]) + "' target='_blank' rel='noopener'>" + names[k] + "</a>";
    }).join("");
  }

  /* ---------- Enquiry form → WhatsApp (+ optional Formspree) ---------- */
  var form = $("[data-enquiry]");
  if (form) {
    var dateIn = form.elements.date;
    var t = istNow(); var iso = t.getFullYear() + "-" + String(t.getMonth() + 1).padStart(2, "0") + "-" + String(t.getDate()).padStart(2, "0");
    if (dateIn) { dateIn.min = iso; dateIn.value = iso; }
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var note = $("[data-form-note]", form), ok = true;
      $$(".field", form).forEach(function (f) { f.classList.remove("invalid"); });
      ["name", "phone", "date", "time"].forEach(function (n) {
        var el = form.elements[n];
        var bad = !el.value.trim() || (n === "phone" && digits(el.value).length < 10);
        if (bad) { ok = false; el.closest(".field").classList.add("invalid"); }
      });
      if (!ok) { note.textContent = "Please fill in your name, a 10-digit mobile number, date and time."; var first = $(".invalid input", form); if (first) first.focus(); return; }
      var f = form.elements;
      var dParts = f.date.value.split("-");
      var msg = "Hello " + (C.name || "") + ",\n\n" +
        "Enquiry: " + f.type.value + "\n" +
        "Name: " + f.name.value.trim() + "\n" +
        "Mobile: " + f.phone.value.trim() + "\n" +
        "People: " + f.people.value + "\n" +
        "Date: " + dParts[2] + "/" + dParts[1] + "/" + dParts[0] + "\n" +
        "Time: " + fmt(f.time.value) + "\n" +
        (f.message.value.trim() ? "Details: " + f.message.value.trim() + "\n" : "") +
        "\n(Sent from the website)";
      if (C.formspreeId) {
        try {
          fetch("https://formspree.io/f/" + encodeURIComponent(C.formspreeId), {
            method: "POST", headers: { "Accept": "application/json", "Content-Type": "application/json" },
            body: JSON.stringify({ name: f.name.value, phone: f.phone.value, type: f.type.value, people: f.people.value, date: f.date.value, time: f.time.value, message: f.message.value })
          }).catch(function () {});
        } catch (err) { /* ignore */ }
      }
      if (!wa) { note.textContent = "WhatsApp number not set yet (config.js). Your message:\n" + msg; toast("Add the WhatsApp number in config.js"); return; }
      note.textContent = "Opening WhatsApp… press Send there to confirm.";
      window.open(waLink(msg), "_blank", "noopener");
    });
  }

  /* ---------- Header, nav, reveals, parallax ---------- */
  var header = $(".site-header");
  var toggle = $(".nav-toggle"), list = $("#nav-list");
  function onScroll() { if (header) header.classList.toggle("scrolled", window.scrollY > 40); }
  onScroll();
  if (toggle && list) {
    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") !== "true";
      toggle.setAttribute("aria-expanded", String(open)); list.classList.toggle("open", open);
    });
    list.addEventListener("click", function (e) { if (e.target.closest("a")) { toggle.setAttribute("aria-expanded", "false"); list.classList.remove("open"); } });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") { toggle.setAttribute("aria-expanded", "false"); list.classList.remove("open"); } });
  }

  if ("IntersectionObserver" in window && !reduceMotion) {
    var rio = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); rio.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    $$(".reveal").forEach(function (el) { rio.observe(el); });
  } else {
    $$(".reveal").forEach(function (el) { el.classList.add("in"); });
  }

  var par = $$("[data-parallax]"), ticking = false;
  function parallax() {
    var y = window.scrollY;
    if (y < window.innerHeight * 1.2) par.forEach(function (el) { el.style.transform = "translate3d(0," + (y * parseFloat(el.dataset.parallax)).toFixed(1) + "px,0)"; });
    ticking = false;
  }
  window.addEventListener("scroll", function () {
    onScroll();
    if (!reduceMotion && !ticking) { ticking = true; requestAnimationFrame(parallax); }
  }, { passive: true });

  hydrateAll(document);
  document.documentElement.classList.remove("no-js");
})();
