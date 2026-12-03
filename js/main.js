/* EXPO – laadt de teksten en beelden uit content/site.json (bewerkbaar via /admin) */
(function () {
  "use strict";

  var root = document.documentElement;
  var MIN_TILES = 6; // aantal grijze vakken in het ontwerp

  function done() {
    root.classList.remove("loading");
  }
  // Als er iets misgaat, toon de pagina toch na 2 seconden
  var safety = setTimeout(done, 2000);

  // Paden uit het CMS kunnen met "/" beginnen; maak ze relatief zodat de site
  // ook in een submap (bv. gebruiker.github.io/expo-site/) werkt.
  function asset(path) {
    if (!path) return "";
    if (/^([a-z]+:)?\/\//i.test(path) || /^(data|blob):/i.test(path)) return path;
    return String(path).replace(/^\/+/, "");
  }

  function setText(selector, value) {
    var el = document.querySelector(selector);
    if (el && typeof value === "string") el.textContent = value;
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
    setText('[data-t="nav.open"]', nav.open);
    setText('[data-t="nav.call"]', nav.call);
    setText('[data-t="nav.submit"]', nav.submit);

    var contact = document.querySelector("[data-contact]");
    if (contact && links.contact_email) {
      contact.setAttribute("href", "mailto:" + links.contact_email);
    }
    var submit = document.querySelector("[data-submit]");
    if (submit && links.submit_url) submit.setAttribute("href", links.submit_url);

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

    // Grijze vakken: elk beeld vult een vak, minstens 6 vakken
    var gal = document.querySelector("[data-gallery]");
    if (gal) {
      var items = (Array.isArray(c.gallery) ? c.gallery : []).filter(function (g) {
        return g && g.image;
      });
      var count = Math.max(MIN_TILES, items.length);
      // altijd een even aantal, zodat het raster netjes eindigt
      if (count % 2) count += 1;
      gal.textContent = "";
      for (var i = 0; i < count; i++) {
        var tile = document.createElement("figure");
        tile.className = "tile";
        if (items[i]) {
          var img = document.createElement("img");
          img.src = asset(items[i].image);
          img.alt = items[i].alt || "";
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

  fetch("content/site.json", { cache: "no-cache" })
    .then(function (r) {
      if (!r.ok) throw new Error("HTTP " + r.status);
      return r.json();
    })
    .catch(fallback) // bv. als je index.html rechtstreeks opent zonder server
    .then(render)
    .catch(function () {})
    .then(function () {
      clearTimeout(safety);
      done();
    });
})();
