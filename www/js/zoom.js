// Sınav / kitap sayfalarını tam ekranda büyütüp küçültme: iki parmakla yakınlaştırma,
// çift dokunuşla büyütme, sürükleyerek gezinme, +/− düğmeleri ve sayfalar arası geçiş.
(function () {
  "use strict";
  var MIN = 1, MAX = 5, STEP = 1.5;
  var ov = null, img, lbl, list = [], idx = 0;
  var s = 1, x = 0, y = 0;            // ölçek ve kaydırma (px)
  var pts = {}, start = null, lastTap = 0, moved = false;

  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function btn(txt, title, fn) { var b = el("button", "pz-b", txt); b.type = "button"; b.setAttribute("aria-label", title); b.addEventListener("click", function (e) { e.stopPropagation(); fn(); }); return b; }

  function build() {
    ov = el("div", "pz-ov"); ov.setAttribute("role", "dialog"); ov.setAttribute("aria-label", "Sayfayı büyüt");
    var top = el("div", "pz-top");
    lbl = el("span", "pz-lbl");
    top.appendChild(lbl);
    top.appendChild(btn("−", "Küçült", function () { zoomAt(s / STEP); }));
    top.appendChild(btn("+", "Büyüt", function () { zoomAt(s * STEP); }));
    top.appendChild(btn("⤢", "Sığdır", function () { set(1, 0, 0, true); }));
    top.appendChild(btn("✕", "Kapat", close));
    var stage = el("div", "pz-stage");
    img = el("img", "pz-img"); img.alt = ""; img.draggable = false;
    stage.appendChild(img);
    var bot = el("div", "pz-bot");
    bot.appendChild(btn("◀ Önceki", "Önceki sayfa", function () { show(idx - 1); }));
    bot.appendChild(el("small", "pz-hint", "İki parmakla büyüt · çift dokun"));
    bot.appendChild(btn("Sonraki ▶", "Sonraki sayfa", function () { show(idx + 1); }));
    ov.appendChild(top); ov.appendChild(stage); ov.appendChild(bot);
    stage.addEventListener("pointerdown", down);
    stage.addEventListener("pointermove", move);
    stage.addEventListener("pointerup", up);
    stage.addEventListener("pointercancel", up);
    stage.addEventListener("wheel", function (e) { e.preventDefault(); zoomAt(s * (e.deltaY < 0 ? 1.2 : 1 / 1.2), e.clientX, e.clientY); }, { passive: false });
    img.addEventListener("load", function () { set(1, 0, 0); });
    document.body.appendChild(ov);
    ov.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
  }

  function box() { return img.parentNode.getBoundingClientRect(); }
  // Resmin sahnedeki sığdırılmış boyutu (ölçek 1'de)
  function base() {
    var b = box(), r = (img.naturalHeight || 1414) / (img.naturalWidth || 1000);
    var w = b.width, h = w * r;
    return { w: w, h: h, bw: b.width, bh: b.height, left: b.left, top: b.top };
  }
  function clamp(nx, ny, ns) {
    var B = base(), w = B.w * ns, h = B.h * ns;
    // Sayfa ekrandan darsa ortala, genişse kenarları boşta bırakma
    nx = w <= B.bw ? (B.bw - w) / 2 : Math.min(0, Math.max(B.bw - w, nx));
    ny = h <= B.bh ? Math.max(0, (B.bh - h) / 2) : Math.min(0, Math.max(B.bh - h, ny));
    return [nx, ny];
  }
  function set(ns, nx, ny, anim) {
    s = Math.min(MAX, Math.max(MIN, ns));
    var c = clamp(nx, ny, s); x = c[0]; y = c[1];
    img.style.transition = anim ? "transform .2s" : "none";
    img.style.transform = "translate(" + x + "px," + y + "px) scale(" + s + ")";
    ov.classList.toggle("zoomed", s > 1.01);
  }
  // (cx, cy) ekran noktası sabit kalacak şekilde ölçeği değiştir
  function zoomAt(ns, cx, cy, anim) {
    var B = base();
    if (cx == null) { cx = B.left + B.bw / 2; cy = B.top + B.bh / 2; }
    ns = Math.min(MAX, Math.max(MIN, ns));
    var px = cx - B.left, py = cy - B.top, k = ns / s;
    set(ns, px - (px - x) * k, py - (py - y) * k, anim !== false);
  }

  function down(e) {
    e.preventDefault();
    try { e.currentTarget.setPointerCapture(e.pointerId); } catch (err) { }
    pts[e.pointerId] = { x: e.clientX, y: e.clientY };
    var ids = Object.keys(pts);
    if (ids.length === 1) { moved = false; start = { x: e.clientX, y: e.clientY, ox: x, oy: y, t: Date.now() }; }
    else if (ids.length === 2) {
      var a = pts[ids[0]], b = pts[ids[1]];
      start = { d: dist(a, b), s: s, mx: (a.x + b.x) / 2, my: (a.y + b.y) / 2, ox: x, oy: y, pinch: true };
      moved = true;
    }
  }
  function dist(a, b) { return Math.hypot(a.x - b.x, a.y - b.y) || 1; }
  function move(e) {
    if (!pts[e.pointerId] || !start) return;
    pts[e.pointerId] = { x: e.clientX, y: e.clientY };
    var ids = Object.keys(pts);
    if (start.pinch && ids.length >= 2) {
      var a = pts[ids[0]], b = pts[ids[1]], B = base();
      var ns = Math.min(MAX, Math.max(MIN, start.s * dist(a, b) / start.d)), k = ns / start.s;
      var mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
      var px = start.mx - B.left, py = start.my - B.top;
      set(ns, px - (px - start.ox) * k + (mx - start.mx), py - (py - start.oy) * k + (my - start.my));
    } else if (!start.pinch) {
      var dx = e.clientX - start.x, dy = e.clientY - start.y;
      if (Math.abs(dx) > 6 || Math.abs(dy) > 6) moved = true;
      var B0 = base(); if (s > 1.01 || B0.h > B0.bh + 1) set(s, start.ox + dx, start.oy + dy);
    }
  }
  function up(e) {
    if (!pts[e.pointerId]) return;
    var p = pts[e.pointerId]; delete pts[e.pointerId];
    var left = Object.keys(pts).length;
    if (start && start.pinch) { if (left === 0) start = null; else { var o = pts[Object.keys(pts)[0]]; start = { x: o.x, y: o.y, ox: x, oy: y, t: Date.now() }; moved = true; } return; }
    if (!start) return;
    var dx = p.x - start.x, dy = p.y - start.y, now = Date.now();
    if (!moved) {
      // Çift dokunuş: büyüt / sığdır
      if (now - lastTap < 320) { lastTap = 0; if (s > 1.01) set(1, 0, 0, true); else zoomAt(2.5, p.x, p.y); }
      else lastTap = now;
    } else if (s <= 1.01 && Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5 && now - start.t < 600) {
      show(idx + (dx < 0 ? 1 : -1));   // sığdırılmışken yana kaydırınca sayfa değişir
    }
    start = null;
  }

  function show(i) {
    if (i < 0 || i >= list.length) return;
    idx = i; s = 1; x = 0; y = 0;
    img.style.transform = "none";
    img.src = list[i].src;
    lbl.textContent = list[i].alt || ("Sayfa " + (i + 1));
    var bs = ov.querySelectorAll(".pz-bot .pz-b");
    bs[0].disabled = i === 0; bs[1].disabled = i === list.length - 1;
  }
  function open(target) {
    if (!ov) build();
    var wrap = target.closest(".pages") || target.parentNode;
    list = Array.prototype.slice.call(wrap.querySelectorAll("img.pg"));
    pts = {}; start = null;
    ov.classList.add("open");
    document.documentElement.classList.add("pz-lock");
    show(Math.max(0, list.indexOf(target)));
  }
  function close() {
    if (!ov || !ov.classList.contains("open")) return false;
    ov.classList.remove("open");
    document.documentElement.classList.remove("pz-lock");
    img.removeAttribute("src");
    var t = list[idx]; if (t && t.scrollIntoView) t.scrollIntoView({ block: "nearest" });
    return true;
  }

  document.addEventListener("click", function (e) {
    var t = e.target;
    if (t && t.tagName === "IMG" && t.classList.contains("pg") && t.complete && t.naturalWidth) { e.preventDefault(); open(t); }
  });
  window.PZ = { open: open, close: close, isOpen: function () { return !!(ov && ov.classList.contains("open")); } };
})();
