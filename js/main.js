/* EXPO – laadt de teksten en beelden uit content/site.json (bewerkbaar via /admin) */
(function () {
  "use strict";

  var root = document.documentElement;
  var DEFAULT_TILES = 6; // aantal grijze vakken in het ontwerp (als het CMS niets zegt)

  function done() {
    root.classList.remove("loading");
  }
  // Als er iets misgaat, toon de pagina toch na 2 seconden
  var safety = setTimeout(done, 2000);

  // Paden uit het CMS kunnen met "/" beginnen; maak ze relatief zodat de site
  // ook in een submap (bv. gebruiker.github.io/I-AM-A-DESIGNER/) werkt.
  function asset(path) {
    if (!path) return "";
    if (/^([a-z]+:)?\/\//i.test(path) || /^(data|blob):/i.test(path)) return path;
    return String(path).replace(/^\/+/, "");
  }

  function setText(selector, value) {
    var el = document.querySelector(selector);
    if (el && typeof value === "string") el.textContent = value;
  }

  function setHref(selector, href) {
    var el = document.querySelector(selector);
    if (el && href) el.setAttribute("href", href);
  }

  function render(c) {
    if (!c) return;
    var nav = c.nav || {};
    var links = c.links || {};
    var expo = c.expo || {};
    var oc = c.open_call || {};
    var meta = c.meta || {};

    if (meta.title) document.title = meta.title;
    var md = document.querySelector('meta[name="description"]');
    if (md && meta.description) md.setAttribute("content", meta.description);

    setText('[data-t="nav.expo"]', nav.expo);
    setText('[data-t="nav.contact"]', nav.contact);
    setText('[data-t="nav.instagram"]', nav.instagram);
    setText('[data-t="nav.open"]', nav.open);
    setText('[data-t="nav.call"]', nav.call);
    setText('[data-t="nav.submit"]', nav.submit);

    if (links.contact_email) setHref("[data-contact]", "mailto:" + links.contact_email);
    setHref("[data-instagram]", links.instagram_url);
    setHref("[data-submit]", links.submit_url);

    setText('[data-t="expo.text"]', expo.text);
    setText('[data-t="open_call.intro"]', oc.intro);
    setText('[data-t="open_call.disclaimer"]', oc.disclaimer);

    // Genummerde lijst
    var ol = document.querySelector("[data-steps]");
    if (ol && Array.isArray(oc.steps)) {
      ol.textContent = "";
      oc.steps.forEach(function (step) {
        if (!step) return;
        var li = document.createElement("li");
        li.textContent = step;
        ol.appendChild(li);
      });
    }

    // Download-link
    var dl = document.querySelector("[data-download]");
    if (dl) {
      if (typeof oc.download_label === "string") dl.textContent = oc.download_label;
      var file = asset(oc.download_file);
      if (file) {
        dl.setAttribute("href", file);
        dl.setAttribute("download", "");
        dl.removeAttribute("aria-disabled");
      } else {
        dl.removeAttribute("href");
        dl.removeAttribute("download");
        dl.setAttribute("aria-disabled", "true");
      }
    }

    // Grijze vakken: elk item in de lijst is één vak. Met beeld = beeld,
    // zonder beeld = grijs vak. Meer items = meer vakken, minder items = minder vakken.
    var gal = document.querySelector("[data-gallery]");
    if (gal) {
      var items = Array.isArray(c.gallery)
        ? c.gallery.filter(function (g) {
            return g !== null && typeof g === "object";
          })
        : null;
      // Geen (of een lege) lijst: toon het standaard aantal grijze vakken
      if (items && !items.length) items = null;
      var count = items ? items.length : DEFAULT_TILES;
      gal.textContent = "";
      for (var i = 0; i < count; i++) {
        var tile = document.createElement("figure");
        tile.className = "tile";
        var item = items ? items[i] : null;
        if (item && item.image) {
          var img = document.createElement("img");
          img.src = asset(item.image);
          img.alt = item.alt || "";
          img.loading = "lazy";
          img.decoding = "async";
          tile.appendChild(img);
        } else {
          tile.setAttribute("aria-hidden", "true");
        }
        gal.appendChild(tile);
      }
    }
  }

  function fallback() {
    try {
      var node = document.getElementById("fallback-content");
      return node ? JSON.parse(node.textContent) : null;
    } catch (e) {
      return null;
    }
  }


  // ---------- Instagram precies op de baseline van de eerste regel ----------
  // De koppen zweven in een eigen laag, de tekst scrolt in de kolom. Elk toestel
  // en elke browser legt lettertypes net iets anders uit. Daarom meten we in de
  // browser zelf waar de onderkant van de letters (de baseline) staat, en
  // schuiven we Instagram zo dat hij exact op dezelfde lijn staat als de
  // eerste regel tekst (I AM A DESIGNER).
  function baselineProbe(parent, atStart) {
    var s = document.createElement("span");
    s.setAttribute("aria-hidden", "true");
    s.style.cssText =
      "display:inline-block;width:0;height:0;overflow:hidden;vertical-align:baseline;pointer-events:none";
    if (atStart && parent.firstChild) parent.insertBefore(s, parent.firstChild);
    else parent.appendChild(s);
    return s;
  }

  var aligning = false;
  function alignInstagram() {
    var ig = document.querySelector("[data-instagram]");
    var text = document.querySelector('[data-t="expo.text"]');
    var panel = document.getElementById("expo");
    if (!ig || !text || !panel || aligning) return;
    aligning = true;
    var a = baselineProbe(text, true); // begin van de eerste regel
    var b = baselineProbe(ig, false); // einde van "Instagram"
    var textBase = a.getBoundingClientRect().bottom + panel.scrollTop;
    var igBase = b.getBoundingClientRect().bottom;
    a.parentNode.removeChild(a);
    b.parentNode.removeChild(b);
    var current = parseFloat(root.style.getPropertyValue("--ig-nudge")) || 0;
    var next = current + (textBase - igBase);
    // Alleen kleine correcties (nooit meer dan 12px) toepassen
    if (isFinite(next) && Math.abs(next) < 12) {
      root.style.setProperty("--ig-nudge", Math.round(next * 100) / 100 + "px");
    }
    aligning = false;
  }

  var alignQueued = false;
  function queueAlign() {
    if (alignQueued) return;
    alignQueued = true;
    requestAnimationFrame(function () {
      alignQueued = false;
      alignInstagram();
    });
  }
  window.addEventListener("resize", queueAlign);
  window.addEventListener("orientationchange", queueAlign);
  window.addEventListener("load", queueAlign);
  if (window.visualViewport) window.visualViewport.addEventListener("resize", queueAlign);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(queueAlign);

  fetch("content/site.json", { cache: "no-cache" })
    .then(function (r) {
      if (!r.ok) throw new Error("HTTP " + r.status);
      return r.json();
    })
    .catch(fallback) // bv. als je index.html rechtstreeks opent zonder server
    .then(render)
    .catch(function () {})
    .then(function () {
      alignInstagram();
      clearTimeout(safety);
      done();
      queueAlign();
    });
})();
