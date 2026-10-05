/* Mosaico portfolio (masonry) per le pagine artista.
   Configurazione nella pagina, prima di includere questo file:
   window.MOSAIC = { base: "img/xxx_tattoo/", alt: "...", photos: [...], videos: [...] };
   Le anteprime dei video stanno in base + "poster/<nome>.jpg". */
(function () {
  var cfg = window.MOSAIC;
  var grid = document.getElementById("mmGrid");
  var moreBtn = document.getElementById("mmMore");
  if (!cfg || !grid) return;

  var BASE = cfg.base;
  var PHOTOS = cfg.photos || [];
  var VIDEOS = cfg.videos || [];
  var ALT = cfg.alt || "";

  // Interleave: video distribuiti in modo uniforme tra le foto
  var MEDIA = [], vi = 0;
  PHOTOS.forEach(function (p, i) {
    MEDIA.push({ t: "img", src: p });
    while (vi < VIDEOS.length && i + 1 >= Math.round((vi + 1) * PHOTOS.length / (VIDEOS.length + 1))) {
      MEDIA.push({ t: "vid", src: VIDEOS[vi++] });
    }
  });
  while (vi < VIDEOS.length) MEDIA.push({ t: "vid", src: VIDEOS[vi++] });

  function url(name) { return BASE + encodeURIComponent(name); }
  function poster(name) { return BASE + "poster/" + encodeURIComponent(name.replace(/\.[^.]+$/, ".jpg")); }

  // Render tiles
  MEDIA.forEach(function (m, i) {
    var a = document.createElement("a");
    a.className = "mm-item";
    a.href = "javascript:void(0)";
    a.setAttribute("data-idx", i);
    if (m.t === "img") {
      a.innerHTML = '<div class="mm-media"><img loading="lazy" alt="' + ALT + '" src="' + url(m.src) + '"></div>';
    } else {
      a.innerHTML = '<div class="mm-media mm-video"><video loop muted playsinline preload="none" poster="' + poster(m.src) + '" data-src="' + url(m.src) + '"></video></div>';
    }
    grid.appendChild(a);
  });

  var items = Array.prototype.slice.call(grid.querySelectorAll(".mm-item"));

  // ---- Video: caricati e avviati solo quando entrano nel viewport ----
  var tileVideos = Array.prototype.slice.call(grid.querySelectorAll("video"));
  function startVideo(v) {
    if (!v.getAttribute("src")) { v.src = v.getAttribute("data-src"); }
    v.muted = true;
    var p = v.play();
    if (p && p.catch) p.catch(function () {});
  }
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) startVideo(e.target);
        else if (e.target.getAttribute("src")) e.target.pause();
      });
    }, { rootMargin: "200px 0px" });
    tileVideos.forEach(function (v) { io.observe(v); });
  } else {
    tileVideos.forEach(startVideo);
  }

  // ---- Masonry layout ----
  var rafId = null;
  function layout() {
    var cs = getComputedStyle(grid);
    var rowH = parseFloat(cs.gridAutoRows) || 8;
    var gap = parseFloat(cs.rowGap || cs.gap) || 12;
    items.forEach(function (item) {
      if (item.classList.contains("mm-hidden")) return;
      var media = item.querySelector(".mm-media");
      if (!media) return;
      var h = media.getBoundingClientRect().height;
      if (h > 0) {
        var span = Math.max(1, Math.round((h + gap) / (rowH + gap)));
        item.style.gridRowEnd = "span " + span;
      }
    });
  }
  function scheduleLayout() {
    if (rafId) cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(layout);
  }
  // Re-layout quando le immagini caricano
  grid.querySelectorAll("img").forEach(function (img) {
    if (img.complete) return;
    img.addEventListener("load", scheduleLayout);
    img.addEventListener("error", scheduleLayout);
  });

  // ---- Load more (soprattutto mobile) ----
  var STEP = 8;
  function isMobile() { return window.matchMedia("(max-width: 680px)").matches; }
  var shown = isMobile() ? 10 : MEDIA.length;
  function applyPagination() {
    items.forEach(function (el, i) { el.classList.toggle("mm-hidden", i >= shown); });
    moreBtn.style.display = shown >= MEDIA.length ? "none" : "inline-flex";
    scheduleLayout();
  }
  moreBtn.addEventListener("click", function () {
    shown = Math.min(MEDIA.length, shown + STEP);
    applyPagination();
  });
  applyPagination();

  // ---- Resize ----
  var lastMobile = isMobile(), rt = null;
  window.addEventListener("resize", function () {
    clearTimeout(rt);
    rt = setTimeout(function () {
      var m = isMobile();
      if (m !== lastMobile) { lastMobile = m; shown = m ? 10 : MEDIA.length; applyPagination(); }
      else scheduleLayout();
    }, 150);
  });

  // ---- Lightbox ----
  var lb = document.getElementById("mmLb");
  var lbImg = document.getElementById("mmLbImg");
  var lbVideo = document.getElementById("mmLbVideo");
  var lbIdx = 0;
  function show(i) {
    lbIdx = (i + MEDIA.length) % MEDIA.length;
    var m = MEDIA[lbIdx];
    lbVideo.pause();
    if (m.t === "img") {
      lbVideo.classList.add("mm-hide"); lbVideo.removeAttribute("src");
      lbImg.src = url(m.src); lbImg.classList.remove("mm-hide");
    } else {
      lbImg.classList.add("mm-hide"); lbImg.removeAttribute("src");
      lbVideo.poster = poster(m.src);
      lbVideo.src = url(m.src); lbVideo.classList.remove("mm-hide");
      lbVideo.play().catch(function () {});
    }
  }
  function openLb(i) { show(i); lb.classList.add("open"); lb.setAttribute("aria-hidden", "false"); document.body.style.overflow = "hidden"; }
  function closeLb() { lb.classList.remove("open"); lb.setAttribute("aria-hidden", "true"); document.body.style.overflow = ""; lbVideo.pause(); }
  items.forEach(function (el) {
    el.addEventListener("click", function () { openLb(parseInt(el.getAttribute("data-idx"), 10)); });
  });
  document.getElementById("mmLbClose").addEventListener("click", closeLb);
  document.getElementById("mmLbPrev").addEventListener("click", function () { show(lbIdx - 1); });
  document.getElementById("mmLbNext").addEventListener("click", function () { show(lbIdx + 1); });
  lb.addEventListener("click", function (e) { if (e.target === lb) closeLb(); });
  document.addEventListener("keydown", function (e) {
    if (!lb.classList.contains("open")) return;
    if (e.key === "Escape") closeLb();
    else if (e.key === "ArrowLeft") show(lbIdx - 1);
    else if (e.key === "ArrowRight") show(lbIdx + 1);
  });

  window.addEventListener("load", scheduleLayout);
})();
