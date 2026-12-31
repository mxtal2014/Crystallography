/* ==========================================================================
   Crystallography — Interactive Laboratories (Canvas 2D / 3D Engine)
   ========================================================================== */

(function () {
  "use strict";

  function cssVar(name) {
    return getComputedStyle(document.documentElement).getPropertyValue(name).trim() || "#1d4ed8";
  }

  function setupHiDPI(canvas, logicalW, logicalH) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = logicalW * dpr;
    canvas.height = logicalH * dpr;
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return ctx;
  }

  function rot3D(v, yaw, pitch) {
    const cy = Math.cos(yaw), sy = Math.sin(yaw);
    const cp = Math.cos(pitch), sp = Math.sin(pitch);
    const x1 = v[0] * cy - v[2] * sy;
    const z1 = v[0] * sy + v[2] * cy;
    const y2 = v[1] * cp - z1 * sp;
    const z2 = v[1] * sp + z1 * cp;
    return [x1, y2, z2];
  }

  function project(v, cx, cy, scale) {
    const depth = 16;
    const perspective = depth / (depth - v[2] * 0.25);
    return [cx + v[0] * scale * perspective, cy - v[1] * scale * perspective, v[2]];
  }

  function attachDragRotate(canvas, state, onRedraw) {
    let dragging = false;
    let lx = 0, ly = 0;
    const start = (x, y) => { dragging = true; lx = x; ly = y; };
    const move = (x, y) => {
      if (!dragging) return;
      state.yaw += (x - lx) * 0.01;
      state.pitch = Math.max(-1.35, Math.min(1.35, state.pitch + (y - ly) * 0.01));
      lx = x; ly = y;
      onRedraw();
    };
    const end = () => { dragging = false; };

    canvas.addEventListener("mousedown", e => start(e.clientX, e.clientY));
    window.addEventListener("mousemove", e => move(e.clientX, e.clientY));
    window.addEventListener("mouseup", end);
    canvas.addEventListener("touchstart", e => {
      if (e.touches.length === 1) start(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: true });
    window.addEventListener("touchmove", e => {
      if (dragging && e.touches.length === 1) move(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: true });
    window.addEventListener("touchend", end);
  }

  function t(key, fallback) {
    if (window.CRYSTAL_I18N && window.CRYSTAL_I18N.t) {
      return window.CRYSTAL_I18N.t(key) || fallback;
    }
    return fallback;
  }

  /* ------------------------------------------------------------------------
     LAB 1.2: 3D Crystal System & Bravais Lattice Explorer
     ------------------------------------------------------------------------ */
  const SYSTEMS = {
    cubic:        { centerings: ["P", "I", "F"], def: { a: 4.0, b: 4.0, c: 4.0, al: 90, be: 90, ga: 90 }, lock: { b: "a", c: "a", al: 90, be: 90, ga: 90 } },
    tetragonal:   { centerings: ["P", "I"],      def: { a: 3.8, b: 3.8, c: 5.5, al: 90, be: 90, ga: 90 }, lock: { b: "a", al: 90, be: 90, ga: 90 } },
    orthorhombic: { centerings: ["P", "I", "F", "C"], def: { a: 3.4, b: 4.4, c: 5.4, al: 90, be: 90, ga: 90 }, lock: { al: 90, be: 90, ga: 90 } },
    hexagonal:    { centerings: ["P"],           def: { a: 4.0, b: 4.0, c: 5.6, al: 90, be: 90, ga: 120 }, lock: { b: "a", al: 90, be: 90, ga: 120 } },
    trigonal:     { centerings: ["R"],           def: { a: 4.2, b: 4.2, c: 4.2, al: 75, be: 75, ga: 75 }, lock: { b: "a", c: "a", be: "al", ga: "al" } },
    monoclinic:   { centerings: ["P", "C"],      def: { a: 4.6, b: 3.8, c: 5.2, al: 90, be: 106, ga: 90 }, lock: { al: 90, ga: 90 } },
    triclinic:    { centerings: ["P"],           def: { a: 3.8, b: 4.5, c: 5.3, al: 80, be: 105, ga: 112 }, lock: {} }
  };

  function initBravaisLab() {
    const canvas = document.getElementById("canvas-bravais");
    if (!canvas) return;
    const W = 520, H = 380;
    const sysSel = document.getElementById("bravais-system");
    const cenSel = document.getElementById("bravais-centering");
    const trigRow = document.getElementById("trigonal-setting-row");
    const trigSel = document.getElementById("trigonal-setting");
    const rhBlendEl = document.getElementById("ctrl-rh-blend");
    const rhBlendVal = document.getElementById("val-rh-blend");
    const rhAnimBtn = document.getElementById("rh-anim-btn");
    const rhLegend = document.getElementById("rh-legend");
    const ctrls = {
      a: document.getElementById("ctrl-a"),
      b: document.getElementById("ctrl-b"),
      c: document.getElementById("ctrl-c"),
      al: document.getElementById("ctrl-alpha"),
      be: document.getElementById("ctrl-beta"),
      ga: document.getElementById("ctrl-gamma")
    };
    const vals = {
      a: document.getElementById("val-a"),
      b: document.getElementById("val-b"),
      c: document.getElementById("val-c"),
      al: document.getElementById("val-alpha"),
      be: document.getElementById("val-beta"),
      ga: document.getElementById("val-gamma")
    };
    const readout = document.getElementById("bravais-readout");
    const resetBtn = document.getElementById("bravais-reset");

    const state = { yaw: 0.62, pitch: 0.38, sys: "cubic", cen: "F", trigSetting: "RH", rhBlend: 0.5, rhAnim: false, rhDir: 1 };

    function populateOptions() {
      const prevSys = sysSel.value || state.sys;
      sysSel.innerHTML = "";
      Object.keys(SYSTEMS).forEach(k => {
        const opt = document.createElement("option");
        opt.value = k;
        opt.textContent = t("sys_" + k, k);
        sysSel.appendChild(opt);
      });
      sysSel.value = prevSys;

      const prevCen = cenSel.value || state.cen;
      const allowed = SYSTEMS[sysSel.value].centerings;
      cenSel.innerHTML = "";
      allowed.forEach(c => {
        const opt = document.createElement("option");
        opt.value = c;
        opt.textContent = t("cen_" + c, c);
        cenSel.appendChild(opt);
      });
      cenSel.value = allowed.includes(prevCen) ? prevCen : allowed[0];
      state.cen = cenSel.value;

      if (trigRow) trigRow.hidden = state.sys !== "trigonal";
      if (rhLegend) rhLegend.hidden = state.sys !== "trigonal";
      if (trigSel) {
        const opts = trigSel.querySelectorAll("option");
        opts.forEach(o => {
          const k = o.getAttribute("data-i18n");
          if (k) o.textContent = t(k, o.textContent);
        });
      }
    }

    function applySystemDefaults(sysKey) {
      const cfg = SYSTEMS[sysKey];
      state.sys = sysKey;
      ctrls.a.value = cfg.def.a;
      ctrls.b.value = cfg.def.b;
      ctrls.c.value = cfg.def.c;
      ctrls.al.value = cfg.def.al;
      ctrls.be.value = cfg.def.be;
      ctrls.ga.value = cfg.def.ga;
      enforceConstraints();
      populateOptions();
      draw();
    }

    function enforceConstraints() {
      const lock = (state.sys === "trigonal" && state.trigSetting === "H")
        ? { b: "a", al: 90, be: 90, ga: 120 }
        : SYSTEMS[state.sys].lock;
      if (lock.b === "a") ctrls.b.value = ctrls.a.value;
      if (lock.c === "a") ctrls.c.value = ctrls.a.value;
      if (typeof lock.al === "number") ctrls.al.value = lock.al;
      if (typeof lock.be === "number") ctrls.be.value = lock.be;
      if (typeof lock.ga === "number") ctrls.ga.value = lock.ga;
      if (lock.be === "al") ctrls.be.value = ctrls.al.value;
      if (lock.ga === "al") ctrls.ga.value = ctrls.al.value;

      ctrls.b.disabled = Boolean(lock.b);
      ctrls.c.disabled = Boolean(lock.c);
      ctrls.al.disabled = typeof lock.al === "number";
      ctrls.be.disabled = lock.be !== undefined;
      ctrls.ga.disabled = lock.ga !== undefined;

      vals.a.textContent = parseFloat(ctrls.a.value).toFixed(1);
      vals.b.textContent = parseFloat(ctrls.b.value).toFixed(1);
      vals.c.textContent = parseFloat(ctrls.c.value).toFixed(1);
      vals.al.textContent = ctrls.al.value;
      vals.be.textContent = ctrls.be.value;
      vals.ga.textContent = ctrls.ga.value;
    }

    function basisVectors() {
      const a = parseFloat(ctrls.a.value);
      const b = parseFloat(ctrls.b.value);
      const c = parseFloat(ctrls.c.value);
      const al = parseFloat(ctrls.al.value) * Math.PI / 180;
      const be = parseFloat(ctrls.be.value) * Math.PI / 180;
      const ga = parseFloat(ctrls.ga.value) * Math.PI / 180;

      const sinG = Math.sin(ga);
      const cosG = Math.cos(ga);
      const cosA = Math.cos(al);
      const cosB = Math.cos(be);

      const va = [a, 0, 0];
      const vb = [b * cosG, 0, b * sinG];
      const cx = c * cosB;
      const cz = c * (cosA - cosB * cosG) / (sinG || 1e-6);
      const cySq = Math.max(0.05, c * c - cx * cx - cz * cz);
      const cy = Math.sqrt(cySq);
      const vc = [cx, cy, cz];
      const vol = Math.abs(a * b * c * Math.sqrt(Math.max(0.001, 1 - cosA * cosA - cosB * cosB - cosG * cosG + 2 * cosA * cosB * cosG)));
      return { va, vb, vc, vol };
    }

    function fracToCart(u, v, w, basis, centerOffset) {
      const x = u * basis.va[0] + v * basis.vb[0] + w * basis.vc[0] - centerOffset[0];
      const y = u * basis.va[1] + v * basis.vb[1] + w * basis.vc[1] - centerOffset[1];
      const z = u * basis.va[2] + v * basis.vb[2] + w * basis.vc[2] - centerOffset[2];
      return [x, y, z];
    }

    function drawTrigonalNested(ctx) {
      // Exact concentric R (primitive, 1V, Z=1) inside H (obverse hexagonal prism + triple cell, 3V, Z=3)
      // matching the Totolist reference schematic!
      let aR, alRad, aH, cH, vR, vH;
      if (state.trigSetting === "H") {
        aH = parseFloat(ctrls.a.value);
        cH = parseFloat(ctrls.c.value);
        aR = Math.sqrt(3 * aH * aH + cH * cH) / 3;
        const cosAl = Math.max(-0.999, Math.min(0.999, (cH * cH - 1.5 * aH * aH) / (cH * cH + 3 * aH * aH)));
        alRad = Math.acos(cosAl);
      } else {
        aR = parseFloat(ctrls.a.value);
        alRad = parseFloat(ctrls.al.value) * Math.PI / 180;
        aH = 2 * aR * Math.sin(alRad / 2);
        cH = aR * Math.sqrt(Math.max(0.05, 3 * (1 + 2 * Math.cos(alRad))));
      }
      vH = (Math.sqrt(3) / 2) * aH * aH * cH;
      vR = vH / 3;

      const tBlend = Math.max(0, Math.min(1, state.rhBlend)); // 0 = pure R, 0.5 = R+H, 1 = pure H
      const pct = Math.round(tBlend * 100);
      if (rhBlendVal) {
        const tag = pct <= 15 ? "(R)" : (pct >= 85 ? "(H)" : "(R + H)");
        rhBlendVal.textContent = `${pct}% ${tag}`;
      }
      const alphaR = Math.min(1, Math.max(0.10, (1 - tBlend) * 1.45));
      const alphaH = Math.min(1, Math.max(0.12, tBlend * 1.45));

      const cx = W / 2, cy = H / 2 + 6;
      const maxSpan = Math.max(2 * aH, cH, 5.5);
      const scale = Math.min(W, H) * 0.62 / maxSpan;

      // Upright hexagonal basis: aₕ along +X, bₕ at 120° in XZ plane, cₕ along +Y
      const bH = (u, v, w) => [
        (u - 0.5 * v) * aH,
        (w - 0.5) * cH,
        (v * Math.sqrt(3) / 2) * aH
      ];
      const proj = pt3 => project(rot3D(pt3, state.yaw, state.pitch), cx, cy, scale);

      // 6 outer corners of hexagonal prism around c-axis
      const ringFracs = [
        [1, 0], [1, 1], [0, 1], [-1, 0], [-1, -1], [0, -1]
      ];
      const botRing = ringFracs.map(([u, v]) => proj(bH(u, v, 0)));
      const topRing = ringFracs.map(([u, v]) => proj(bH(u, v, 1)));
      const botCen = proj(bH(0, 0, 0));
      const topCen = proj(bH(0, 0, 1));

      // Obverse R-primitive vertices inside H prism
      // aᵣ = (2/3, 1/3, 1/3), bᵣ = (-1/3, 1/3, 1/3), cᵣ = (-1/3, -2/3, 1/3)
      const rFracs = [
        [0, 0, 0],                       // 0: bottom center
        [2/3, 1/3, 1/3],                 // 1: aᵣ (internal pt of H cell!)
        [-1/3, 1/3, 1/3],                // 2: bᵣ
        [-1/3, -2/3, 1/3],               // 3: cᵣ
        [1/3, 2/3, 2/3],                 // 4: aᵣ + bᵣ (internal pt of H cell!)
        [-2/3, -1/3, 2/3],               // 5: bᵣ + cᵣ
        [1/3, -1/3, 2/3],                // 6: aᵣ + cᵣ
        [0, 0, 1]                        // 7: top center (aᵣ+bᵣ+cᵣ)
      ];
      const rPts = rFracs.map(([u, v, w]) => proj(bH(u, v, w)));

      // 1. Hexagonal Triple Prism (Blue)
      ctx.save();
      ctx.globalAlpha = alphaH;
      const drawPoly = (pts, fill, stroke, lw, dash) => {
        ctx.beginPath();
        pts.forEach((p, i) => i === 0 ? ctx.moveTo(p[0], p[1]) : ctx.lineTo(p[0], p[1]));
        ctx.closePath();
        if (fill) { ctx.fillStyle = fill; ctx.fill(); }
        if (stroke) {
          ctx.setLineDash(dash || []);
          ctx.strokeStyle = stroke; ctx.lineWidth = lw || 1.5; ctx.stroke();
          ctx.setLineDash([]);
        }
      };

      // Translucent hexagonal prism walls (sorted back-to-front)
      const hFaces = [];
      for (let i = 0; i < 6; i++) {
        const j = (i + 1) % 6;
        const fPts = [botRing[i], botRing[j], topRing[j], topRing[i]];
        const avgZ = (fPts[0][2] + fPts[1][2] + fPts[2][2] + fPts[3][2]) / 4;
        hFaces.push({ pts: fPts, z: avgZ });
      }
      hFaces.sort((f1, f2) => f1.z - f2.z);
      hFaces.forEach(f => drawPoly(f.pts, "rgba(37, 99, 235, 0.08)", "rgba(37, 99, 235, 0.55)", 1.35));
      drawPoly(botRing, "rgba(37, 99, 235, 0.06)", "#2563eb", 1.8);
      drawPoly(topRing, "rgba(37, 99, 235, 0.09)", "#2563eb", 1.8);

      // Highlight the central c-axis vector inside hexagonal prism
      ctx.strokeStyle = "#2563eb";
      ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.moveTo(botCen[0], botCen[1]); ctx.lineTo(topCen[0], topCen[1]); ctx.stroke();
      ctx.fillStyle = "#1d4ed8";
      ctx.font = "bold 13px Inter, sans-serif";
      ctx.fillText("cₕ", (botCen[0] + topCen[0]) / 2 + 6, (botCen[1] + topCen[1]) / 2);

      // Hexagonal aₕ and bₕ vectors from bottom center
      ctx.strokeStyle = "#dc2626"; ctx.lineWidth = 2.1;
      ctx.beginPath(); ctx.moveTo(botCen[0], botCen[1]); ctx.lineTo(botRing[0][0], botRing[0][1]); ctx.stroke();
      ctx.fillStyle = "#dc2626"; ctx.fillText("aₕ", botRing[0][0] + 6, botRing[0][1] + 5);
      ctx.strokeStyle = "#16a34a"; ctx.lineWidth = 2.1;
      ctx.beginPath(); ctx.moveTo(botCen[0], botCen[1]); ctx.lineTo(botRing[2][0], botRing[2][1]); ctx.stroke();
      ctx.fillStyle = "#16a34a"; ctx.fillText("bₕ", botRing[2][0] - 24, botRing[2][1] + 10);

      // Outer prism lattice points (blue)
      [...botRing, ...topRing].forEach(p => {
        ctx.beginPath(); ctx.arc(p[0], p[1], 5.2, 0, Math.PI * 2);
        ctx.fillStyle = "#2563eb"; ctx.fill();
        ctx.strokeStyle = cssVar("--surface"); ctx.lineWidth = 1.4; ctx.stroke();
      });
      ctx.restore();

      // 2. Concentric Rhombohedral Primitive Cell (R, orange/red glowing faces)
      ctx.save();
      ctx.globalAlpha = alphaR;
      const rFaces = [
        [0,1,4,2], [0,2,5,3], [0,3,6,1],
        [7,4,1,6], [7,5,2,4], [7,6,3,5]
      ].map(idxs => {
        const fPts = idxs.map(i => rPts[i]);
        return { pts: fPts, z: fPts.reduce((s, p) => s + p[2], 0) / 4 };
      }).sort((f1, f2) => f1.z - f2.z);

      rFaces.forEach(f => {
        drawPoly(f.pts, "rgba(239, 68, 68, 0.16)", "#ea580c", 2.0);
      });
      ctx.fillStyle = "#b91c1c";
      ctx.font = "bold 12px Inter, sans-serif";
      ctx.fillText("aᵣ", (rPts[0][0] + rPts[1][0]) / 2 + 6, (rPts[0][1] + rPts[1][1]) / 2 + 4);
      ctx.fillText("αᵣ", rPts[0][0] + 12, rPts[0][1] - 18);
      ctx.restore();

      // 3. Draw shared lattice points clearly (top/bot center + 2 H-internal points highlighted gold)
      const sharedNodes = [
        { p: botCen, r: 7.5, col: "#dc2626", lbl: "" },
        { p: topCen, r: 7.5, col: "#dc2626", lbl: "" },
        { p: rPts[1], r: 7.5, col: "#d97706", lbl: "(2/3, 1/3, 1/3)" },
        { p: rPts[4], r: 7.5, col: "#d97706", lbl: "(1/3, 2/3, 2/3)" },
        { p: rPts[2], r: 6.2, col: "#dc2626", lbl: "" },
        { p: rPts[3], r: 6.2, col: "#dc2626", lbl: "" },
        { p: rPts[5], r: 6.2, col: "#dc2626", lbl: "" },
        { p: rPts[6], r: 6.2, col: "#dc2626", lbl: "" }
      ];
      sharedNodes.forEach(n => {
        ctx.beginPath(); ctx.arc(n.p[0], n.p[1], n.r, 0, Math.PI * 2);
        ctx.fillStyle = n.col; ctx.fill();
        ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 1.8; ctx.stroke();
        if (n.lbl && tBlend >= 0.25) {
          ctx.fillStyle = cssVar("--text");
          ctx.font = "bold 10px JetBrains Mono, monospace";
          ctx.fillText(n.lbl, n.p[0] + 9, n.p[1] + 4);
        }
      });

      // Readout panel with full exact R <-> H correspondence
      readout.innerHTML =
        `<div><strong>${t("sys_trigonal", "Trigonal (Rhombohedral)")}:</strong> R (Z=1, V=${vR.toFixed(2)} Å³) &nbsp;↔&nbsp; H<sub>obverse</sub> (Z=3, V=3Vᵣ=${vH.toFixed(2)} Å³)</div>` +
        `<div><strong>R:</strong> aᵣ = ${aR.toFixed(2)} Å, αᵣ = ${(alRad * 180 / Math.PI).toFixed(1)}° &nbsp;|&nbsp; <strong>H:</strong> aₕ = ${aH.toFixed(2)} Å, cₕ = ${cH.toFixed(2)} Å</div>` +
        `<div style="font-size:0.8rem;color:var(--text-muted);margin-top:0.25rem;">aᵣ=(2/3,1/3,1/3)ₕ · bᵣ=(−1/3,1/3,1/3)ₕ · cᵣ=(−1/3,−2/3,1/3)ₕ</div>`;
    }

    function draw() {
      const ctx = setupHiDPI(canvas, W, H);
      ctx.clearRect(0, 0, W, H);

      if (state.sys === "trigonal") {
        drawTrigonalNested(ctx);
        return;
      }

      const basis = basisVectors();
      const center = [
        0.5 * (basis.va[0] + basis.vb[0] + basis.vc[0]),
        0.5 * (basis.va[1] + basis.vb[1] + basis.vc[1]),
        0.5 * (basis.va[2] + basis.vb[2] + basis.vc[2])
      ];
      const scale = 33;
      const cx = W / 2, cy = H / 2;

      // Corners
      const corners = [
        [0,0,0],[1,0,0],[1,1,0],[0,1,0],
        [0,0,1],[1,0,1],[1,1,1],[0,1,1]
      ].map(f => fracToCart(f[0], f[1], f[2], basis, center));

      const edges = [
        [0,1],[1,2],[2,3],[3,0],
        [4,5],[5,6],[6,7],[7,4],
        [0,4],[1,5],[2,6],[3,7]
      ];

      const projCorners = corners.map(p => project(rot3D(p, state.yaw, state.pitch), cx, cy, scale));

      edges.forEach(([i, j]) => {
        const p1 = projCorners[i], p2 = projCorners[j];
        ctx.beginPath();
        ctx.moveTo(p1[0], p1[1]);
        ctx.lineTo(p2[0], p2[1]);
        if (i === 0 && j === 1) { ctx.strokeStyle = "#dc2626"; ctx.lineWidth = 2.6; }
        else if (i === 0 && j === 3) { ctx.strokeStyle = "#16a34a"; ctx.lineWidth = 2.6; }
        else if (i === 0 && j === 4) { ctx.strokeStyle = "#2563eb"; ctx.lineWidth = 2.6; }
        else { ctx.strokeStyle = cssVar("--text-muted"); ctx.lineWidth = 1.4; }
        ctx.stroke();
      });

      const labelPts = [
        { p: projCorners[1], txt: "a", col: "#dc2626" },
        { p: projCorners[3], txt: "b", col: "#16a34a" },
        { p: projCorners[4], txt: "c", col: "#2563eb" }
      ];
      ctx.font = "bold 13px Inter, sans-serif";
      labelPts.forEach(lp => {
        ctx.fillStyle = lp.col;
        ctx.fillText(lp.txt, lp.p[0] + 8, lp.p[1] + 4);
      });

      const pts = [];
      for (let u = 0; u <= 1; u++)
        for (let v = 0; v <= 1; v++)
          for (let w = 0; w <= 1; w++)
            pts.push({ f: [u, v, w], kind: "corner" });

      if (state.cen === "I") {
        pts.push({ f: [0.5, 0.5, 0.5], kind: "center" });
      } else if (state.cen === "F") {
        [[0.5,0.5,0],[0.5,0.5,1],[0.5,0,0.5],[0.5,1,0.5],[0,0.5,0.5],[1,0.5,0.5]]
          .forEach(f => pts.push({ f, kind: "center" }));
      } else if (state.cen === "C") {
        [[0.5,0.5,0],[0.5,0.5,1]].forEach(f => pts.push({ f, kind: "center" }));
      }

      const rendered = pts.map(pt => {
        const c3 = fracToCart(pt.f[0], pt.f[1], pt.f[2], basis, center);
        const r3 = rot3D(c3, state.yaw, state.pitch);
        const pr = project(r3, cx, cy, scale);
        return { x: pr[0], y: pr[1], z: pr[2], kind: pt.kind };
      }).sort((a, b) => a.z - b.z);

      rendered.forEach(pt => {
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.kind === "corner" ? 7 : 8, 0, Math.PI * 2);
        ctx.fillStyle = pt.kind === "corner" ? cssVar("--accent") : "#d97706";
        ctx.fill();
        ctx.strokeStyle = cssVar("--surface");
        ctx.lineWidth = 1.8;
        ctx.stroke();
      });

      const zCount = { P: 1, R: 1, C: 2, I: 2, F: 4 }[state.cen] || 1;
      readout.innerHTML =
        `<div><strong>${t("lblSystem", "System")}:</strong> ${t("sys_" + state.sys, state.sys)} (${state.cen})</div>` +
        `<div><strong>${t("lblCellVol", "Cell Volume V")}:</strong> ${basis.vol.toFixed(2)} Å³ &nbsp;|&nbsp; <strong>${t("lblLatPts", "Lattice Points / Cell (Z)")}:</strong> ${zCount}</div>` +
        `<div><strong>${t("lblConstraints", "Constraints")}:</strong> ${t("con_" + state.sys, "")}</div>`;
    }

    sysSel.addEventListener("change", () => {
      state.trigSetting = "RH";
      state.rhBlend = 0.5;
      if (trigSel) trigSel.value = "RH";
      if (rhBlendEl) rhBlendEl.value = 50;
      applySystemDefaults(sysSel.value);
    });
    cenSel.addEventListener("change", () => { state.cen = cenSel.value; draw(); });
    if (trigSel) {
      trigSel.addEventListener("change", () => {
        const prev = state.trigSetting;
        const next = trigSel.value;
        const aVal = parseFloat(ctrls.a.value);
        const cVal = parseFloat(ctrls.c.value);
        const alRad = parseFloat(ctrls.al.value) * Math.PI / 180;
        if (next === "H" && prev !== "H") {
          const aH = Math.min(6.5, Math.max(2.5, 2 * aVal * Math.sin(alRad / 2)));
          const cH = Math.min(6.5, Math.max(2.5, aVal * Math.sqrt(Math.max(0.05, 3 * (1 + 2 * Math.cos(alRad))))));
          ctrls.a.value = aH.toFixed(1);
          ctrls.b.value = aH.toFixed(1);
          ctrls.c.value = cH.toFixed(1);
          ctrls.al.value = 90; ctrls.be.value = 90; ctrls.ga.value = 120;
          state.rhBlend = 1.0; if (rhBlendEl) rhBlendEl.value = 100;
        } else if (next === "R" && prev === "H") {
          const aR = Math.min(6.5, Math.max(2.5, Math.sqrt(3 * aVal * aVal + cVal * cVal) / 3));
          const cosAl = (cVal * cVal - 1.5 * aVal * aVal) / (cVal * cVal + 3 * aVal * aVal);
          const alR = Math.min(115, Math.max(60, Math.round(Math.acos(Math.max(-0.999, Math.min(0.999, cosAl))) * 180 / Math.PI)));
          ctrls.a.value = aR.toFixed(1); ctrls.b.value = aR.toFixed(1); ctrls.c.value = aR.toFixed(1);
          ctrls.al.value = alR; ctrls.be.value = alR; ctrls.ga.value = alR;
          state.rhBlend = 0.0; if (rhBlendEl) rhBlendEl.value = 0;
        } else if (next === "R") {
          state.rhBlend = 0.0; if (rhBlendEl) rhBlendEl.value = 0;
        } else if (next === "RH") {
          if (prev === "H") {
            const aR = Math.min(6.5, Math.max(2.5, Math.sqrt(3 * aVal * aVal + cVal * cVal) / 3));
            const cosAl = (cVal * cVal - 1.5 * aVal * aVal) / (cVal * cVal + 3 * aVal * aVal);
            const alR = Math.min(115, Math.max(60, Math.round(Math.acos(Math.max(-0.999, Math.min(0.999, cosAl))) * 180 / Math.PI)));
            ctrls.a.value = aR.toFixed(1); ctrls.b.value = aR.toFixed(1); ctrls.c.value = aR.toFixed(1);
            ctrls.al.value = alR; ctrls.be.value = alR; ctrls.ga.value = alR;
          }
          state.rhBlend = 0.5; if (rhBlendEl) rhBlendEl.value = 50;
        }
        state.trigSetting = next;
        enforceConstraints();
        draw();
      });
    }
    if (rhBlendEl) {
      rhBlendEl.addEventListener("input", () => {
        state.rhBlend = parseFloat(rhBlendEl.value) / 100;
        draw();
      });
    }
    if (rhAnimBtn) {
      rhAnimBtn.addEventListener("click", () => {
        state.rhAnim = !state.rhAnim;
        rhAnimBtn.classList.toggle("btn-primary", !state.rhAnim);
      });
    }
    Object.values(ctrls).forEach(el => el.addEventListener("input", () => { enforceConstraints(); draw(); }));
    resetBtn.addEventListener("click", () => { state.yaw = 0.62; state.pitch = 0.38; draw(); });

    function animRH() {
      if (state.rhAnim && state.sys === "trigonal") {
        let v = state.rhBlend + 0.008 * state.rhDir;
        if (v >= 1) { v = 1; state.rhDir = -1; }
        if (v <= 0) { v = 0; state.rhDir = 1; }
        state.rhBlend = v;
        if (rhBlendEl) rhBlendEl.value = Math.round(v * 100);
        draw();
      }
      requestAnimationFrame(animRH);
    }

    attachDragRotate(canvas, state, draw);
    populateOptions();
    applySystemDefaults("cubic");
    animRH();

    return { refreshLang: () => { populateOptions(); draw(); }, redraw: draw };
  }

  /* ------------------------------------------------------------------------
     LAB 1.3A: 3D Miller Index (hkl) Plane Visualizer
     ------------------------------------------------------------------------ */
  function initMillerLab() {
    const canvas = document.getElementById("canvas-miller");
    if (!canvas) return;
    const W = 520, H = 360;
    const hEl = document.getElementById("ctrl-h");
    const kEl = document.getElementById("ctrl-k");
    const lEl = document.getElementById("ctrl-l");
    const vh = document.getElementById("val-h");
    const vk = document.getElementById("val-k");
    const vl = document.getElementById("val-l");
    const cellSel = document.getElementById("miller-cell-type");
    const readout = document.getElementById("miller-readout");
    const state = { yaw: 0.65, pitch: 0.40 };

    const cellParams = {
      cubic:        { a: 4.0, b: 4.0, c: 4.0, al: 90, be: 90, ga: 90 },
      tetragonal:   { a: 4.0, b: 4.0, c: 5.6, al: 90, be: 90, ga: 90 },
      orthorhombic: { a: 3.5, b: 4.5, c: 5.5, al: 90, be: 90, ga: 90 },
      hexagonal:    { a: 4.0, b: 4.0, c: 5.6, al: 90, be: 90, ga: 120 },
      trigonal:     { a: 4.4, b: 4.4, c: 4.4, al: 75, be: 75, ga: 75 },
      monoclinic:   { a: 4.6, b: 3.8, c: 5.2, al: 90, be: 106, ga: 90 },
      triclinic:    { a: 3.8, b: 4.5, c: 5.3, al: 80, be: 105, ga: 112 }
    };

    function millerBasis(p) {
      const al = p.al * Math.PI / 180;
      const be = p.be * Math.PI / 180;
      const ga = p.ga * Math.PI / 180;
      const sinG = Math.sin(ga), cosG = Math.cos(ga);
      const cosA = Math.cos(al), cosB = Math.cos(be);

      const va = [p.a, 0, 0];
      const vb = [p.b * cosG, 0, p.b * sinG];
      const cx = p.c * cosB;
      const cz = p.c * (cosA - cosB * cosG) / (sinG || 1e-6);
      const cy = Math.sqrt(Math.max(0.05, p.c * p.c - cx * cx - cz * cz));
      const vc = [cx, cy, cz];

      const cross = (u, v) => [u[1]*v[2] - u[2]*v[1], u[2]*v[0] - u[0]*v[2], u[0]*v[1] - u[1]*v[0]];
      const dot = (u, v) => u[0]*v[0] + u[1]*v[1] + u[2]*v[2];
      const vol = dot(va, cross(vb, vc));
      const aStar = cross(vb, vc).map(x => x / vol);
      const bStar = cross(vc, va).map(x => x / vol);
      const cStar = cross(va, vb).map(x => x / vol);
      return { va, vb, vc, aStar, bStar, cStar };
    }

    function planePolygonInUnitBox(A, B, C, D) {
      // Box [0,1]^3 edges
      const verts = [
        [0,0,0],[1,0,0],[1,1,0],[0,1,0],
        [0,0,1],[1,0,1],[1,1,1],[0,1,1]
      ];
      const edges = [
        [0,1],[1,2],[2,3],[3,0],
        [4,5],[5,6],[6,7],[7,4],
        [0,4],[1,5],[2,6],[3,7]
      ];
      const hits = [];
      edges.forEach(([i, j]) => {
        const p1 = verts[i], p2 = verts[j];
        const v1 = A * p1[0] + B * p1[1] + C * p1[2] - D;
        const v2 = A * p2[0] + B * p2[1] + C * p2[2] - D;
        if (Math.abs(v1) < 1e-6 && Math.abs(v2) < 1e-6) {
          hits.push(p1, p2);
        } else if (v1 * v2 <= 1e-8 && Math.abs(v1 - v2) > 1e-6) {
          const tFrac = v1 / (v1 - v2);
          if (tFrac >= -1e-6 && tFrac <= 1 + 1e-6) {
            hits.push([
              p1[0] + tFrac * (p2[0] - p1[0]),
              p1[1] + tFrac * (p2[1] - p1[1]),
              p1[2] + tFrac * (p2[2] - p1[2])
            ]);
          }
        }
      });

      // Deduplicate
      const unique = [];
      hits.forEach(p => {
        if (!unique.some(q => Math.hypot(p[0]-q[0], p[1]-q[1], p[2]-q[2]) < 1e-4)) {
          unique.push(p);
        }
      });
      if (unique.length < 3) return [];

      const cent = unique.reduce((acc, p) => [acc[0]+p[0], acc[1]+p[1], acc[2]+p[2]], [0,0,0])
        .map(v => v / unique.length);

      // Orthonormal basis in plane
      const nLen = Math.hypot(A, B, C) || 1;
      const n = [A / nLen, B / nLen, C / nLen];
      const ref = Math.abs(n[0]) < 0.8 ? [1, 0, 0] : [0, 1, 0];
      const u = [
        n[1]*ref[2] - n[2]*ref[1],
        n[2]*ref[0] - n[0]*ref[2],
        n[0]*ref[1] - n[1]*ref[0]
      ];
      const uLen = Math.hypot(u[0], u[1], u[2]) || 1;
      u[0] /= uLen; u[1] /= uLen; u[2] /= uLen;
      const v = [
        n[1]*u[2] - n[2]*u[1],
        n[2]*u[0] - n[0]*u[2],
        n[0]*u[1] - n[1]*u[0]
      ];

      unique.sort((p, q) => {
        const dp = [p[0]-cent[0], p[1]-cent[1], p[2]-cent[2]];
        const dq = [q[0]-cent[0], q[1]-cent[1], q[2]-cent[2]];
        const ap = Math.atan2(dp[0]*v[0]+dp[1]*v[1]+dp[2]*v[2], dp[0]*u[0]+dp[1]*u[1]+dp[2]*u[2]);
        const aq = Math.atan2(dq[0]*v[0]+dq[1]*v[1]+dq[2]*v[2], dq[0]*u[0]+dq[1]*u[1]+dq[2]*u[2]);
        return ap - aq;
      });
      return unique;
    }

    function fmtMiller(h, k, l) {
      const f = n => n < 0 ? `<span class="miller-bar">${Math.abs(n)}</span>` : `${n}`;
      return `(${f(h)}${f(k)}${f(l)})`;
    }

    function draw() {
      const h = parseInt(hEl.value, 10);
      const k = parseInt(kEl.value, 10);
      const l = parseInt(lEl.value, 10);
      vh.textContent = h; vk.textContent = k; vl.textContent = l;

      const p = cellParams[cellSel.value] || cellParams.cubic;
      const basis = millerBasis(p);
      const centerOff = [
        0.5 * (basis.va[0] + basis.vb[0] + basis.vc[0]),
        0.5 * (basis.va[1] + basis.vb[1] + basis.vc[1]),
        0.5 * (basis.va[2] + basis.vb[2] + basis.vc[2])
      ];
      const ctx = setupHiDPI(canvas, W, H);
      ctx.clearRect(0, 0, W, H);

      const cx = W / 2, cy = H / 2, scale = 34;
      const to3D = ([fx, fy, fz]) => [
        fx * basis.va[0] + fy * basis.vb[0] + fz * basis.vc[0] - centerOff[0],
        fx * basis.va[1] + fy * basis.vb[1] + fz * basis.vc[1] - centerOff[1],
        fx * basis.va[2] + fy * basis.vb[2] + fz * basis.vc[2] - centerOff[2]
      ];

      const boxVerts = [
        [0,0,0],[1,0,0],[1,1,0],[0,1,0],
        [0,0,1],[1,0,1],[1,1,1],[0,1,1]
      ].map(v => project(rot3D(to3D(v), state.yaw, state.pitch), cx, cy, scale));

      const edges = [
        [0,1],[1,2],[2,3],[3,0],
        [4,5],[5,6],[6,7],[7,4],
        [0,4],[1,5],[2,6],[3,7]
      ];

      // Draw back box edges
      edges.forEach(([i, j]) => {
        ctx.beginPath();
        ctx.moveTo(boxVerts[i][0], boxVerts[i][1]);
        ctx.lineTo(boxVerts[j][0], boxVerts[j][1]);
        if (i === 0 && j === 1) { ctx.strokeStyle = "#dc2626"; ctx.lineWidth = 2.4; }
        else if (i === 0 && j === 3) { ctx.strokeStyle = "#16a34a"; ctx.lineWidth = 2.4; }
        else if (i === 0 && j === 4) { ctx.strokeStyle = "#2563eb"; ctx.lineWidth = 2.4; }
        else { ctx.strokeStyle = cssVar("--text-muted"); ctx.lineWidth = 1.25; }
        ctx.stroke();
      });

      // Draw Miller planes inside [0,1]^3 fractional cell
      if (h !== 0 || k !== 0 || l !== 0) {
        let minD = 0, maxD = 0;
        [0, 1].forEach(x => [0, 1].forEach(y => [0, 1].forEach(z => {
          const val = h * x + k * y + l * z;
          if (val < minD) minD = val;
          if (val > maxD) maxD = val;
        })));
        let planeCount = 0;
        for (let m = Math.ceil(minD) + 1; m <= Math.floor(maxD) - 1 + (Math.abs(h) + Math.abs(k) + Math.abs(l) === 1 ? 1 : 0); m++) {
          if (m === minD || m === maxD) continue;
          const poly = planePolygonInUnitBox(h, k, l, m);
          if (poly.length >= 3) {
            planeCount++;
            const p2d = poly.map(v => project(rot3D(to3D(v), state.yaw, state.pitch), cx, cy, scale));
            ctx.beginPath();
            ctx.moveTo(p2d[0][0], p2d[0][1]);
            for (let i = 1; i < p2d.length; i++) ctx.lineTo(p2d[i][0], p2d[i][1]);
            ctx.closePath();
            ctx.fillStyle = planeCount === 1 ? "rgba(29, 78, 216, 0.36)" : "rgba(15, 118, 110, 0.20)";
            ctx.fill();
            ctx.strokeStyle = planeCount === 1 ? "#1d4ed8" : "#0f766e";
            ctx.lineWidth = planeCount === 1 ? 2.2 : 1.3;
            ctx.stroke();
          }
        }
        // Fallback when plane coincides with a cell face (e.g. 100, 010, 001)
        if (planeCount === 0) {
          const ox = h < 0 ? 1 : 0, oy = k < 0 ? 1 : 0, oz = l < 0 ? 1 : 0;
          const poly = planePolygonInUnitBox(h, k, l, h * ox + k * oy + l * oz + 1);
          if (poly.length >= 3) {
            const p2d = poly.map(v => project(rot3D(to3D(v), state.yaw, state.pitch), cx, cy, scale));
            ctx.beginPath();
            ctx.moveTo(p2d[0][0], p2d[0][1]);
            for (let i = 1; i < p2d.length; i++) ctx.lineTo(p2d[i][0], p2d[i][1]);
            ctx.closePath();
            ctx.fillStyle = "rgba(29, 78, 216, 0.36)";
            ctx.fill();
            ctx.strokeStyle = "#1d4ed8";
            ctx.lineWidth = 2.2;
            ctx.stroke();
          }
        }
      }

      // Corner dots & axis labels
      boxVerts.forEach(pt => {
        ctx.beginPath();
        ctx.arc(pt[0], pt[1], 4.5, 0, Math.PI * 2);
        ctx.fillStyle = cssVar("--text");
        ctx.fill();
      });
      ctx.font = "bold 13px Inter, sans-serif";
      ctx.fillStyle = "#dc2626"; ctx.fillText("a", boxVerts[1][0] + 7, boxVerts[1][1] + 4);
      ctx.fillStyle = "#16a34a"; ctx.fillText("b", boxVerts[3][0] + 7, boxVerts[3][1] + 4);
      ctx.fillStyle = "#2563eb"; ctx.fillText("c", boxVerts[4][0] + 7, boxVerts[4][1] + 4);

      if (h === 0 && k === 0 && l === 0) {
        readout.innerHTML = `<span class="stat-warn">${t("millerInvalid", "(000) is not a valid crystal plane — set at least one non-zero index.")}</span>`;
      } else {
        const ix = h === 0 ? "∞" : (1 / h).toFixed(2);
        const iy = k === 0 ? "∞" : (1 / k).toFixed(2);
        const iz = l === 0 ? "∞" : (1 / l).toFixed(2);
        const G = [
          h * basis.aStar[0] + k * basis.bStar[0] + l * basis.cStar[0],
          h * basis.aStar[1] + k * basis.bStar[1] + l * basis.cStar[1],
          h * basis.aStar[2] + k * basis.bStar[2] + l * basis.cStar[2]
        ];
        const dHkl = 1 / Math.hypot(G[0], G[1], G[2]);
        readout.innerHTML =
          `<div><strong>${t("lblMillerPlane", "Miller Plane")}:</strong> <code>${fmtMiller(h, k, l)}</code> &nbsp;|&nbsp; <strong>${t("lblSystem", "System")}:</strong> ${t("sys_" + cellSel.value, cellSel.value)}</div>` +
          `<div><strong>${t("lblIntercepts", "Axis Intercepts")}:</strong> (${ix}, ${iy}, ${iz})</div>` +
          `<div><strong>${t("lblDSpacing", "Interplanar Spacing")} d<sub>hkl</sub>:</strong> ${dHkl.toFixed(3)} Å &nbsp;|&nbsp; <strong>|G| = 1/d:</strong> ${(1 / dHkl).toFixed(3)} Å⁻¹</div>`;
      }
    }

    [hEl, kEl, lEl, cellSel].forEach(el => el.addEventListener("input", draw));
    document.querySelectorAll(".miller-preset").forEach(btn => {
      btn.addEventListener("click", () => {
        hEl.value = btn.dataset.h;
        kEl.value = btn.dataset.k;
        lEl.value = btn.dataset.l;
        draw();
      });
    });

    attachDragRotate(canvas, state, draw);
    draw();
    return { refreshLang: draw, redraw: draw };
  }

  /* ------------------------------------------------------------------------
     LAB 3: 2D Symmetry & Crystallographic Restriction Explorer
     ------------------------------------------------------------------------ */
  function initSymmetryLab() {
    const canvas = document.getElementById("canvas-symmetry");
    if (!canvas) return;
    const W = 460, H = 360;
    const orderSel = document.getElementById("sym-order");
    const mirrorChk = document.getElementById("sym-mirror");
    const tilingChk = document.getElementById("sym-tiling");
    const readout = document.getElementById("symmetry-readout");

    const state = { mx: 72, my: -36 };

    function drawMotif(ctx, x, y, angle, mirrored, color) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      if (mirrored) ctx.scale(1, -1);
      // Draw asymmetric chiral "F" molecule
      ctx.strokeStyle = color;
      ctx.fillStyle = color;
      ctx.lineWidth = 3;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(0, 12);
      ctx.lineTo(0, -14);
      ctx.lineTo(14, -14);
      ctx.moveTo(0, -2);
      ctx.lineTo(10, -2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(14, -14, 3.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    function drawPolygon(ctx, cx, cy, sides, r, rot) {
      ctx.beginPath();
      for (let i = 0; i < sides; i++) {
        const a = rot + (i * 2 * Math.PI) / sides;
        const px = cx + r * Math.cos(a), py = cy + r * Math.sin(a);
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.stroke();
    }

    function draw() {
      const n = parseInt(orderSel.value, 10);
      const hasM = mirrorChk.checked;
      const showTiling = tilingChk.checked;
      const ctx = setupHiDPI(canvas, W, H);
      ctx.clearRect(0, 0, W, H);

      const cx = W / 2, cy = H / 2;

      // Tiling compatibility visualization
      if (showTiling) {
        ctx.save();
        ctx.lineWidth = 1.2;
        if (n === 5) {
          ctx.strokeStyle = "rgba(225, 29, 72, 0.38)";
          const r = 46;
          drawPolygon(ctx, cx, cy, 5, r, -Math.PI / 2);
          for (let i = 0; i < 5; i++) {
            const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5 + Math.PI / 5;
            const dist = 2 * r * Math.cos(Math.PI / 5);
            drawPolygon(ctx, cx + dist * Math.cos(a), cy + dist * Math.sin(a), 5, r, a + Math.PI);
          }
        } else if (n === 3 || n === 6) {
          ctx.strokeStyle = "rgba(16, 185, 129, 0.25)";
          const r = 46;
          const dx = Math.sqrt(3) * r, dy = 1.5 * r;
          for (let row = -3; row <= 3; row++) {
            for (let col = -4; col <= 4; col++) {
              const hx = cx + col * dx + (row % 2 ? dx / 2 : 0);
              const hy = cy + row * dy;
              drawPolygon(ctx, hx, hy, 6, r, Math.PI / 6);
            }
          }
        } else {
          ctx.strokeStyle = "rgba(29, 78, 216, 0.2)";
          const step = 68;
          for (let x = cx % step; x < W; x += step) {
            ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
          }
          for (let y = cy % step; y < H; y += step) {
            ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
          }
        }
        ctx.restore();
      }

      // Mirror lines
      if (hasM) {
        ctx.save();
        ctx.strokeStyle = "rgba(217, 119, 6, 0.55)";
        ctx.setLineDash([6, 4]);
        ctx.lineWidth = 1.4;
        for (let i = 0; i < n; i++) {
          const a = (i * Math.PI) / n;
          ctx.beginPath();
          ctx.moveTo(cx - 160 * Math.cos(a), cy - 160 * Math.sin(a));
          ctx.lineTo(cx + 160 * Math.cos(a), cy + 160 * Math.sin(a));
          ctx.stroke();
        }
        ctx.restore();
      }

      // Center rotation glyph
      ctx.fillStyle = cssVar("--accent");
      ctx.beginPath();
      ctx.arc(cx, cy, 5, 0, Math.PI * 2);
      ctx.fill();

      // Draw motifs
      const r0 = Math.hypot(state.mx, state.my);
      const a0 = Math.atan2(state.my, state.mx);
      for (let i = 0; i < n; i++) {
        const ang = (i * 2 * Math.PI) / n;
        const px = cx + r0 * Math.cos(a0 + ang);
        const py = cy + r0 * Math.sin(a0 + ang);
        drawMotif(ctx, px, py, ang, false, i === 0 ? cssVar("--accent") : cssVar("--accent-2"));

        if (hasM) {
          const mx = cx + r0 * Math.cos(-a0 + ang);
          const my = cy + r0 * Math.sin(-a0 + ang);
          drawMotif(ctx, mx, my, ang, true, "#d97706");
        }
      }

      const pgName = hasM ? (n === 1 ? "m" : `${n}mm`) : `${n}`;
      const statusHtml = n === 5
        ? `<span class="stat-bad">${t("sym5Forbidden", "Forbidden in periodic crystals! Pentagons leave gaps — only allowed in quasicrystals.")}</span>`
        : `<span class="stat-ok">${t("symAllowed", "Allowed crystallographic rotation! Seamlessly tiles 2D/3D periodic space.")}</span>`;

      readout.innerHTML =
        `<div><strong>${t("lblPointGroup2D", "2D Point Group")}:</strong> <code>${pgName}</code> (${n * (hasM ? 2 : 1)} ${t("lblAsymCopies", "equivalent motifs")})</div>` +
        `<div>${statusHtml}</div>`;
    }

    function updateFromPointer(e) {
      const rect = canvas.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * W - W / 2;
      const y = ((e.clientY - rect.top) / rect.height) * H - H / 2;
      state.mx = Math.max(-150, Math.min(150, x));
      state.my = Math.max(-140, Math.min(140, y));
      draw();
    }

    let dragging = false;
    canvas.addEventListener("mousedown", e => { dragging = true; updateFromPointer(e); });
    window.addEventListener("mousemove", e => { if (dragging) updateFromPointer(e); });
    window.addEventListener("mouseup", () => { dragging = false; });

    [orderSel, mirrorChk, tilingChk].forEach(el => el.addEventListener("change", draw));
    draw();
    return { refreshLang: draw, redraw: draw };
  }

  /* ------------------------------------------------------------------------
     LAB 2.2: 3D Screw Axes & Glide Planes Explorer
     ------------------------------------------------------------------------ */
  function initSpaceGroupLab() {
    const canvas = document.getElementById("canvas-spacegroup");
    if (!canvas) return;
    const W = 520, H = 380;
    const elemSel = document.getElementById("sg-elem");
    const stepEl = document.getElementById("ctrl-sg-step");
    const stepVal = document.getElementById("val-sg-step");
    const animBtn = document.getElementById("sg-anim");
    const readout = document.getElementById("sg-readout");

    const state = { yaw: 0.58, pitch: 0.36, animating: false };

    const SG_META = {
      "2_1":     { kind: "screw", n: 2, p: 1, rule: "(-x, -y, z + 1/2)", ext: "00l: l = 2n", hand: "chiral" },
      "3_1":     { kind: "screw", n: 3, p: 1, rule: "(-y, x-y, z + 1/3)", ext: "00l: l = 3n", hand: "chiral" },
      "3_2":     { kind: "screw", n: 3, p: 2, rule: "(-y, x-y, z + 2/3)", ext: "00l: l = 3n", hand: "chiral" },
      "4_1":     { kind: "screw", n: 4, p: 1, rule: "(-y, x, z + 1/4)", ext: "00l: l = 4n", hand: "chiral" },
      "4_2":     { kind: "screw", n: 4, p: 2, rule: "(-y, x, z + 1/2)", ext: "00l: l = 2n", hand: "chiral" },
      "6_3":     { kind: "screw", n: 6, p: 3, rule: "(x-y, x, z + 1/2)", ext: "00l: l = 2n", hand: "chiral" },
      "glide_a": { kind: "glide", da: 0.5, dc: 0.0, rule: "(x + 1/2, -y, z)", ext: "h0l: h = 2n", hand: "enantiomorphic" },
      "glide_c": { kind: "glide", da: 0.0, dc: 0.5, rule: "(x, -y, z + 1/2)", ext: "h0l: l = 2n", hand: "enantiomorphic" },
      "glide_n": { kind: "glide", da: 0.5, dc: 0.5, rule: "(x + 1/2, -y, z + 1/2)", ext: "h0l: h+l = 2n", hand: "enantiomorphic" },
      "glide_d": { kind: "glide", da: 0.25, dc: 0.25, rule: "(x + 1/4, -y, z + 1/4)  [F/I cell]", ext: "h0l: h+l = 4n (h,l even in F)", hand: "enantiomorphic" }
    };

    // Map fractional (x, y, z) in [0,1]^3 to centered 3D coords (z upright along screen +Y)
    const to3D = ([fx, fy, fz]) => [(fx - 0.5) * 3.8, (fz - 0.5) * 4.6, (fy - 0.5) * 3.8];

    function drawMotif3D(ctx, cx, cy, scale, fx, fy, fz, angleRad, mirrored, color, alpha) {
      // Draw asymmetric chiral L-flag centered near (fx, fy, fz)
      const r = 0.14;
      const sgn = mirrored ? -1 : 1;
      const ca = Math.cos(angleRad), sa = Math.sin(angleRad);
      const localPts = [
        [0, 0, 0],
        [r * ca, r * sa * sgn, 0],
        [r * ca - 0.08 * sa * sgn, r * sa * sgn + 0.08 * ca, 0.06]
      ];
      const pts = localPts.map(([dx, dy, dz]) => {
        const p3 = to3D([fx + dx, fy + dy, fz + dz]);
        return project(rot3D(p3, state.yaw, state.pitch), cx, cy, scale);
      });

      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.strokeStyle = color;
      ctx.fillStyle = color;
      ctx.lineWidth = 2.6;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.beginPath();
      ctx.moveTo(pts[0][0], pts[0][1]);
      ctx.lineTo(pts[1][0], pts[1][1]);
      ctx.lineTo(pts[2][0], pts[2][1]);
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(pts[0][0], pts[0][1], 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(pts[2][0], pts[2][1], 3.2, 0, Math.PI * 2);
      ctx.fillStyle = mirrored ? "#e11d48" : "#10b981";
      ctx.fill();
      ctx.restore();
      return pts[0];
    }

    function draw() {
      const key = elemSel.value;
      const meta = SG_META[key] || SG_META["2_1"];
      const prog = parseFloat(stepEl.value) / 100;
      stepVal.textContent = `${Math.round(prog * 100)}%`;

      const ctx = setupHiDPI(canvas, W, H);
      ctx.clearRect(0, 0, W, H);

      const cx = W * 0.54, cy = H * 0.52, scale = 42;

      // Unit cell box
      const boxVerts = [
        [0,0,0],[1,0,0],[1,1,0],[0,1,0],
        [0,0,1],[1,0,1],[1,1,1],[0,1,1]
      ].map(v => project(rot3D(to3D(v), state.yaw, state.pitch), cx, cy, scale));
      const edges = [
        [0,1],[1,2],[2,3],[3,0],
        [4,5],[5,6],[6,7],[7,4],
        [0,4],[1,5],[2,6],[3,7]
      ];
      edges.forEach(([i, j]) => {
        ctx.beginPath();
        ctx.moveTo(boxVerts[i][0], boxVerts[i][1]);
        ctx.lineTo(boxVerts[j][0], boxVerts[j][1]);
        if (i === 0 && j === 1) { ctx.strokeStyle = "#dc2626"; ctx.lineWidth = 2.2; }
        else if (i === 0 && j === 3) { ctx.strokeStyle = "#16a34a"; ctx.lineWidth = 2.2; }
        else if (i === 0 && j === 4) { ctx.strokeStyle = "#2563eb"; ctx.lineWidth = 2.2; }
        else { ctx.strokeStyle = cssVar("--border"); ctx.lineWidth = 1.3; }
        ctx.stroke();
      });

      ctx.font = "bold 12px Inter, sans-serif";
      ctx.fillStyle = "#dc2626"; ctx.fillText("a", boxVerts[1][0] + 6, boxVerts[1][1] + 4);
      ctx.fillStyle = "#16a34a"; ctx.fillText("b", boxVerts[3][0] + 6, boxVerts[3][1] + 4);
      ctx.fillStyle = "#2563eb"; ctx.fillText("c", boxVerts[4][0] + 6, boxVerts[4][1] + 4);

      if (meta.kind === "screw") {
        // Central screw axis along (0.5, 0.5, z)
        const axBot = project(rot3D(to3D([0.5, 0.5, -0.05]), state.yaw, state.pitch), cx, cy, scale);
        const axTop = project(rot3D(to3D([0.5, 0.5, 1.1]), state.yaw, state.pitch), cx, cy, scale);
        ctx.strokeStyle = "#d97706";
        ctx.lineWidth = 2.6;
        ctx.beginPath(); ctx.moveTo(axBot[0], axBot[1]); ctx.lineTo(axTop[0], axTop[1]); ctx.stroke();
        ctx.fillStyle = "#d97706";
        const subMap = { "1": "₁", "2": "₂", "3": "₃" };
        const sgLabel = key.replace(/_(\d)/g, (_, d) => subMap[d] || d);
        ctx.fillText(sgLabel, axTop[0] + 6, axTop[1] + 4);

        const n = meta.n, p = meta.p;
        const stepAng = (2 * Math.PI) / n; // Always rotate 360°/n per step
        const rad = 0.25;

        // Helical trace curve (3_2 is equivalent to left-handed -120° + c/3)
        ctx.beginPath();
        for (let s = 0; s <= 60; s++) {
          const frac = s / 60;
          const ang = frac * 2 * Math.PI * (n === 3 && p === 2 ? -1 : 1);
          const hx = 0.5 + rad * Math.cos(ang);
          const hy = 0.5 + rad * Math.sin(ang);
          const pt = project(rot3D(to3D([hx, hy, frac]), state.yaw, state.pitch), cx, cy, scale);
          if (s === 0) ctx.moveTo(pt[0], pt[1]); else ctx.lineTo(pt[0], pt[1]);
        }
        ctx.strokeStyle = "rgba(29, 78, 216, 0.28)";
        ctx.setLineDash([4, 3]);
        ctx.lineWidth = 1.4;
        ctx.stroke();
        ctx.setLineDash([]);

        // Draw discrete symmetry motifs using true n_p rule: (360°/n) + (p/n) c wrapped into [0,1)
        for (let k = 0; k < n; k++) {
          const rawZ = (k * p) / n;
          const zFrac = rawZ - Math.floor(rawZ);
          const zNum = (k * p) % n;
          const ang = k * stepAng;
          const mx = 0.5 + rad * Math.cos(ang);
          const my = 0.5 + rad * Math.sin(ang);
          const col = k === 0 ? cssVar("--accent") : cssVar("--accent-2");
          const p2 = drawMotif3D(ctx, cx, cy, scale, mx, my, zFrac, ang, false, col, k <= prog * n ? 1.0 : 0.22);
          ctx.fillStyle = cssVar("--text-muted");
          ctx.font = "10px JetBrains Mono, monospace";
          ctx.fillText(`z=${zNum}/${n}`, p2[0] + 8, p2[1] - 4);
        }

        // Animated interpolating copy for step 0 -> 1
        if (prog > 0 && prog < 1) {
          const aAnim = prog * stepAng;
          const rawZ = prog * (p / n);
          const zAnim = rawZ - Math.floor(rawZ);
          drawMotif3D(ctx, cx, cy, scale, 0.5 + rad * Math.cos(aAnim), 0.5 + rad * Math.sin(aAnim), zAnim, aAnim, false, "#e11d48", 0.9);
        }

        // Top-down ab projection inset
        const ix = 68, iy = 72, ir = 38;
        ctx.fillStyle = cssVar("--surface-alt");
        ctx.beginPath(); ctx.arc(ix, iy, ir + 12, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = cssVar("--border"); ctx.lineWidth = 1.2; ctx.stroke();
        ctx.fillStyle = cssVar("--text-muted");
        ctx.font = "bold 10px Inter, sans-serif";
        ctx.fillText("ab proj.", ix - 22, iy + ir + 24);
        for (let k = 0; k < n; k++) {
          const a = k * stepAng;
          const zNum = (k * p) % n;
          const px = ix + (ir - 10) * Math.cos(a), py = iy - (ir - 10) * Math.sin(a);
          ctx.beginPath(); ctx.arc(px, py, 4.5, 0, Math.PI * 2);
          ctx.fillStyle = k === 0 ? cssVar("--accent") : cssVar("--accent-2");
          ctx.fill();
          ctx.fillStyle = cssVar("--text");
          ctx.font = "9px JetBrains Mono, monospace";
          ctx.fillText(`${zNum}/${n}`, px + 5, py + 3);
        }
      } else {
        // Glide plane at y = 0.5 (perpendicular to b)
        const gp = [
          [0, 0.5, 0], [1, 0.5, 0], [1, 0.5, 1], [0, 0.5, 1]
        ].map(v => project(rot3D(to3D(v), state.yaw, state.pitch), cx, cy, scale));
        ctx.beginPath();
        ctx.moveTo(gp[0][0], gp[0][1]);
        for (let i = 1; i < 4; i++) ctx.lineTo(gp[i][0], gp[i][1]);
        ctx.closePath();
        ctx.fillStyle = "rgba(217, 119, 6, 0.16)";
        ctx.fill();
        ctx.strokeStyle = "#d97706";
        ctx.setLineDash([5, 4]);
        ctx.lineWidth = 1.6;
        ctx.stroke();
        ctx.setLineDash([]);

        // Original motif at (0.2, 0.22, 0.2) -> reflected to y=0.78 + glide shift
        const orig = [0.2, 0.22, 0.2];
        const refl = [orig[0], 1 - orig[1], orig[2]];
        const target = [orig[0] + meta.da, 1 - orig[1], orig[2] + meta.dc];
        const curr = [
          orig[0] + prog * meta.da,
          orig[1] + prog * (target[1] - orig[1]),
          orig[2] + prog * meta.dc
        ];

        const pOrig = drawMotif3D(ctx, cx, cy, scale, orig[0], orig[1], orig[2], 0, false, cssVar("--accent"), 1.0);
        const pRefl = project(rot3D(to3D(refl), state.yaw, state.pitch), cx, cy, scale);
        const pTarg = drawMotif3D(ctx, cx, cy, scale, target[0], target[1], target[2], 0, true, "#d97706", prog > 0.05 ? 1.0 : 0.25);

        if (prog > 0.02 && prog < 0.98) {
          drawMotif3D(ctx, cx, cy, scale, curr[0], curr[1], curr[2], 0, prog > 0.5, "#e11d48", 0.9);
        }

        // Dashed path: mirror across plane, then glide shift
        ctx.setLineDash([4, 3]);
        ctx.strokeStyle = "#e11d48";
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(pOrig[0], pOrig[1]);
        ctx.lineTo(pRefl[0], pRefl[1]);
        ctx.lineTo(pTarg[0], pTarg[1]);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.font = "bold 11px JetBrains Mono, monospace";
        ctx.fillStyle = cssVar("--accent");
        ctx.fillText("L (orig)", pOrig[0] + 8, pOrig[1] - 4);
        ctx.fillStyle = "#d97706";
        ctx.fillText("R (glide)", pTarg[0] + 8, pTarg[1] - 4);
      }

      const handTxt = meta.hand === "chiral"
        ? `<span class="stat-ok">${t("sgHandChiral", "Preserves handedness (chiral — allowed in proteins)")}</span>`
        : `<span class="stat-warn">${t("sgHandInvert", "Inverts handedness (L → R enantiomorph)")}</span>`;

      readout.innerHTML =
        `<div><strong>${t("lblCoordRule", "Coordinate Transform")}:</strong> <code>${meta.rule}</code></div>` +
        `<div><strong>${t("lblExtinction", "Systematic Absence")}:</strong> <code>${meta.ext}</code></div>` +
        `<div>${handTxt}</div>`;
    }

    elemSel.addEventListener("change", draw);
    stepEl.addEventListener("input", draw);
    animBtn.addEventListener("click", () => {
      state.animating = !state.animating;
      animBtn.classList.toggle("btn-primary", !state.animating);
    });

    function anim() {
      if (state.animating) {
        let v = (parseFloat(stepEl.value) + 0.8) % 101;
        stepEl.value = Math.floor(v);
        draw();
      }
      requestAnimationFrame(anim);
    }

    attachDragRotate(canvas, state, draw);
    draw();
    anim();
    return { refreshLang: draw, redraw: draw };
  }

  /* ------------------------------------------------------------------------
     LAB 2.3: Bragg's Law & Wave Interference Simulator
     ------------------------------------------------------------------------ */
  function initBraggLab() {
    const canvas = document.getElementById("canvas-bragg");
    if (!canvas) return;
    const W = 520, H = 360;
    const srcSel = document.getElementById("bragg-source");
    const eneEl = document.getElementById("ctrl-energy");
    const dEl = document.getElementById("ctrl-d");
    const thEl = document.getElementById("ctrl-theta");
    const vEne = document.getElementById("val-energy");
    const vd = document.getElementById("val-d");
    const vTh = document.getElementById("val-theta");
    const snapBtn = document.getElementById("bragg-snap");
    const readout = document.getElementById("bragg-readout");

    // Enforce theta slider upper limit at 90 degrees
    if (thEl) {
      thEl.max = "90";
      if (parseFloat(thEl.value) > 90) thEl.value = "90";
    }

    let phaseAnim = 0;

    function drawSineAlongRay(ctx, x1, y1, x2, y2, lamPx, phaseOffset, color) {
      const dx = x2 - x1, dy = y2 - y1;
      const len = Math.hypot(dx, dy);
      if (len < 1) return;
      const ux = dx / len, uy = dy / len;
      const nx = -uy, ny = ux;
      ctx.beginPath();
      for (let s = 0; s <= len; s += 1.5) {
        const amp = 6.5 * Math.sin((2 * Math.PI * s) / lamPx - phaseOffset);
        const px = x1 + ux * s + nx * amp;
        const py = y1 + uy * s + ny * amp;
        if (s === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }

    function draw() {
      const kev = parseFloat(eneEl.value);
      const lam = 12.39842 / kev;
      const d = parseFloat(dEl.value);
      const rawTheta = parseFloat(thEl.value);
      const thetaDeg = Math.min(90, Math.max(0, Number.isFinite(rawTheta) ? rawTheta : 0));
      if (thetaDeg !== rawTheta) thEl.value = thetaDeg.toFixed(1);
      const theta = thetaDeg * Math.PI / 180;

      vEne.textContent = `${kev.toFixed(2)} (${lam.toFixed(4)} Å)`;
      vd.textContent = d.toFixed(2);
      vTh.textContent = thetaDeg.toFixed(1);

      const ctx = setupHiDPI(canvas, W, H);
      ctx.clearRect(0, 0, W, H);

      // Atomic planes
      const dPx = d * 24;
      const y1 = 125;
      const y2 = y1 + dPx;
      const y3 = y2 + dPx;
      const cx = W * 0.5;

      [y1, y2, y3].forEach((py, idx) => {
        if (py > H - 65) return;
        ctx.strokeStyle = cssVar("--border");
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(40, py); ctx.lineTo(W - 40, py); ctx.stroke();
        for (let ax = 65; ax <= W - 65; ax += 42) {
          ctx.beginPath();
          ctx.arc(ax, py, idx === 0 || idx === 1 ? 5.5 : 4.5, 0, Math.PI * 2);
          ctx.fillStyle = idx < 2 ? cssVar("--accent") : cssVar("--text-muted");
          ctx.fill();
        }
      });

      // Helper: crisp label with semi-transparent pill background so lines/waves never obscure text
      function drawPillLabel(text, x, y, color, font, align) {
        ctx.save();
        ctx.font = font || "bold 11px JetBrains Mono, monospace";
        ctx.textAlign = align || "left";
        ctx.textBaseline = "middle";
        const m = ctx.measureText(text);
        const padX = 4, h = 16;
        const bx = align === "center" ? x - m.width / 2 - padX : (align === "right" ? x - m.width - padX : x - padX);
        ctx.fillStyle = cssVar("--surface");
        ctx.globalAlpha = 0.88;
        ctx.beginPath();
        ctx.roundRect(bx, y - h / 2, m.width + padX * 2, h, 4);
        ctx.fill();
        ctx.globalAlpha = 1;
        ctx.fillStyle = color;
        ctx.fillText(text, x, y);
        ctx.restore();
      }

      // Helper: draw right-angle square symbol at corner P given unit vectors u1, u2
      function drawRightAngle(P, u1, u2, sz, color) {
        const p1 = [P[0] + u1[0] * sz, P[1] + u1[1] * sz];
        const p2 = [p1[0] + u2[0] * sz, p1[1] + u2[1] * sz];
        const p3 = [P[0] + u2[0] * sz, P[1] + u2[1] * sz];
        ctx.save();
        ctx.strokeStyle = color;
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.moveTo(p1[0], p1[1]);
        ctx.lineTo(p2[0], p2[1]);
        ctx.lineTo(p3[0], p3[1]);
        ctx.stroke();
        ctx.restore();
      }

      // Geometry of rays (theta limited to 0–90 deg)
      const rayLen = 175;
      const sinT = Math.sin(theta), cosT = Math.cos(theta);
      const hit1 = [cx, y1];
      const hit2 = [cx, y2];

      const in1 = [hit1[0] - rayLen * cosT, hit1[1] - rayLen * sinT];
      const out1 = [hit1[0] + rayLen * cosT, hit1[1] - rayLen * sinT];
      // Dashed extensions aligned with incident and reflected beams past hit1
      const extLen = Math.min(115, Math.max(70, dPx * 1.4));
      const trans1 = [hit1[0] + extLen * cosT, hit1[1] + extLen * sinT];     // incident beam extended
      const backRefl1 = [hit1[0] - extLen * cosT, hit1[1] + extLen * sinT];  // reflected beam extended back

      const extraPerSide = dPx * sinT;
      const in2 = [hit2[0] - (rayLen + extraPerSide) * cosT, hit2[1] - (rayLen + extraPerSide) * sinT];
      const out2 = [hit2[0] + (rayLen + extraPerSide) * cosT, hit2[1] - (rayLen + extraPerSide) * sinT];

      // Foot of perpendiculars A and C from hit1 onto lower incoming & outgoing rays
      const A = [hit2[0] - extraPerSide * cosT, hit2[1] - extraPerSide * sinT];
      const C = [hit2[0] + extraPerSide * cosT, hit2[1] - extraPerSide * sinT];

      // Draw solid ray lines (upper and lower)
      ctx.strokeStyle = cssVar("--text-muted");
      ctx.lineWidth = 1.5;
      [[in1, hit1], [hit1, out1], [in2, A], [C, out2]].forEach(([p, q]) => {
        ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke();
      });

      // Vertical plane normal line (hit1 -> hit2, spacing d)
      ctx.save();
      ctx.setLineDash([3, 3]);
      ctx.strokeStyle = "rgba(100, 116, 139, 0.55)";
      ctx.lineWidth = 1.1;
      ctx.beginPath(); ctx.moveTo(hit1[0], hit1[1]); ctx.lineTo(hit2[0], hit2[1]); ctx.stroke();
      ctx.restore();

      // Two dashed lines aligned with the incident and reflected beams passing through hit1
      // (shows scattering angle 2θ directly between diffracted ray and transmitted incident ray!)
      ctx.save();
      ctx.setLineDash([5, 4]);
      ctx.strokeStyle = "rgba(71, 85, 105, 0.72)";
      ctx.lineWidth = 1.35;
      ctx.beginPath(); ctx.moveTo(hit1[0], hit1[1]); ctx.lineTo(trans1[0], trans1[1]); ctx.stroke();
      ctx.strokeStyle = "rgba(15, 118, 110, 0.55)";
      ctx.beginPath(); ctx.moveTo(hit1[0], hit1[1]); ctx.lineTo(backRefl1[0], backRefl1[1]); ctx.stroke();
      ctx.restore();

      // Highlight extra path 2d sinθ (A -> hit2 -> C)
      ctx.strokeStyle = "#e11d48";
      ctx.lineWidth = 3.2;
      ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(hit2[0], hit2[1]); ctx.lineTo(C[0], C[1]); ctx.stroke();

      // Perpendicular wavefront lines hit1->A and hit1->C (with exact 90° symbols at A & C)
      // Mathematically: ∠A–hit1–hit2 = θ and ∠hit2–hit1–C = θ, so ∠A–hit1–C = 2θ!
      ctx.save();
      ctx.setLineDash([4, 3]);
      ctx.strokeStyle = "#d97706";
      ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(hit1[0], hit1[1]); ctx.lineTo(A[0], A[1]); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(hit1[0], hit1[1]); ctx.lineTo(C[0], C[1]); ctx.stroke();
      ctx.restore();

      if (dPx * cosT > 16 && thetaDeg > 4) {
        drawRightAngle(A, [cosT, sinT], [sinT, -cosT], 7, "#d97706");
        drawRightAngle(C, [-cosT, sinT], [-sinT, -cosT], 7, "#d97706");
        // Arc at hit1 showing ∠A–hit1–C = 2θ inside the yellow-circled perpendicular wedge!
        const rInner = Math.min(28, dPx * cosT * 0.55);
        ctx.save();
        ctx.strokeStyle = "#d97706";
        ctx.lineWidth = 1.9;
        ctx.beginPath();
        // canvas +y is down, so hit1->C is at angle (π/2 - θ), hit1->A is at (π/2 + θ)
        ctx.arc(hit1[0], hit1[1], rInner, Math.PI / 2 - theta, Math.PI / 2 + theta);
        ctx.stroke();
        ctx.restore();
      }

      // 2θ scattering angle arc (right side, between diffracted ray -θ and extended incident beam +θ)
      const twoThetaDeg = 2 * thetaDeg;
      const rTwoTheta = 52;
      ctx.save();
      ctx.strokeStyle = "#16a34a";
      ctx.lineWidth = 2.0;
      ctx.beginPath();
      ctx.arc(hit1[0], hit1[1], rTwoTheta, -theta, theta);
      ctx.stroke();
      ctx.restore();

      // Animated sine waves (exact continuous phase along BOTH upper & lower rays!)
      // Clamp visual wavelength >= 7px at extreme 50 keV for clean rendering
      const lamPx = Math.max(7, lam * 24);
      const pathDiff = 2 * d * sinT;
      const deltaPhi = (2 * Math.PI * pathDiff) / lam;
      drawSineAlongRay(ctx, in1[0], in1[1], hit1[0], hit1[1], lamPx, phaseAnim, "rgba(29,78,216,0.45)");
      drawSineAlongRay(ctx, hit1[0], hit1[1], out1[0], out1[1], lamPx, phaseAnim - (2 * Math.PI * rayLen) / lamPx, "#1d4ed8");
      // Ray 2 starts in phase with ray 1 at in2 (distance rayLen before A, rayLen + extraPerSide before hit2)
      drawSineAlongRay(ctx, in2[0], in2[1], hit2[0], hit2[1], lamPx, phaseAnim, "rgba(15,118,110,0.42)");
      drawSineAlongRay(ctx, hit2[0], hit2[1], out2[0], out2[1], lamPx, phaseAnim - (2 * Math.PI * (rayLen + extraPerSide)) / lamPx, "#0f766e");

      // Superposition box at bottom
      const boxY = H - 54;
      ctx.fillStyle = cssVar("--surface-alt");
      ctx.fillRect(24, boxY, W - 48, 42);
      ctx.strokeStyle = cssVar("--border");
      ctx.strokeRect(24, boxY, W - 48, 42);

      const orderRatio = pathDiff / lam;
      const nearestN = Math.max(1, Math.round(orderRatio));
      const diffFromInt = Math.abs(orderRatio - Math.round(orderRatio));
      const intensity = Math.pow(Math.cos(deltaPhi / 2), 2);

      ctx.beginPath();
      for (let x = 0; x <= 260; x += 2) {
        const ph = (x / Math.max(7, lam * 24)) * 2 * Math.PI;
        const ySum = (Math.sin(ph - phaseAnim) + Math.sin(ph - phaseAnim - deltaPhi)) * 7;
        const px = 220 + x, py = boxY + 21 + ySum;
        if (x === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.strokeStyle = intensity > 0.85 ? "#059669" : (intensity < 0.15 ? "#e11d48" : cssVar("--accent"));
      ctx.lineWidth = 2.2;
      ctx.stroke();

      ctx.fillStyle = cssVar("--text");
      ctx.font = "bold 12px Inter, sans-serif";
      ctx.fillText(`I / I_max = ${(intensity * 100).toFixed(0)}%`, 38, boxY + 25);

      // Non-overlapping pill labels
      drawPillLabel(`θ=${thetaDeg.toFixed(1)}°`, hit1[0] - 58, hit1[1] - 12, cssVar("--text"), "bold 11px JetBrains Mono, monospace", "right");
      drawPillLabel(`2θ=${twoThetaDeg.toFixed(1)}°`, hit1[0] + rTwoTheta + 8, hit1[1], "#15803d", "bold 11px JetBrains Mono, monospace", "left");
      if (dPx * cosT > 26 && thetaDeg > 8) {
        drawPillLabel(`2θ`, hit1[0], hit1[1] + Math.min(28, dPx * cosT * 0.55) + 12, "#b45309", "bold 10px JetBrains Mono, monospace", "center");
      }
      drawPillLabel(`2d sinθ = ${pathDiff.toFixed(2)} Å`, hit2[0], hit2[1] + 22, "#e11d48", "bold 11px JetBrains Mono, monospace", "center");

      const condBadge = (orderRatio >= 0.5 && diffFromInt < 0.06)
        ? `<span class="stat-ok">${t("braggConstructive", "CONSTRUCTIVE BRAGG PEAK")} (n ≈ ${nearestN})</span>`
        : (diffFromInt > 0.44
            ? `<span class="stat-bad">${t("braggDestructive", "DESTRUCTIVE INTERFERENCE (No peak)")}</span>`
            : `<span class="stat-warn">${t("braggOffPeak", "Off-Bragg angle — waves partially cancel")}</span>`);

      readout.innerHTML =
        `<div><strong>E:</strong> ${kev.toFixed(2)} keV (${lam.toFixed(4)} Å) &nbsp;|&nbsp; <strong>2d sinθ:</strong> ${pathDiff.toFixed(3)} Å</div>` +
        `<div><strong>n = 2d sinθ / λ:</strong> ${orderRatio.toFixed(2)} &nbsp;|&nbsp; <strong>${t("lblTwoTheta", "Scattering Angle")} 2θ:</strong> ${twoThetaDeg.toFixed(1)}°</div>` +
        `<div>${condBadge}</div>`;
    }

    srcSel.addEventListener("change", () => {
      if (srcSel.value !== "custom") {
        eneEl.value = parseFloat(srcSel.value).toFixed(2);
        draw();
      }
    });
    eneEl.addEventListener("input", () => { srcSel.value = "custom"; draw(); });
    dEl.addEventListener("input", draw);
    thEl.addEventListener("input", draw);

    snapBtn.addEventListener("click", () => {
      const lam = 12.39842 / parseFloat(eneEl.value);
      const d = parseFloat(dEl.value);
      const s = lam / (2 * d);
      if (s <= 1) {
        thEl.value = Math.min(90, Math.asin(s) * 180 / Math.PI).toFixed(1);
        draw();
      }
    });

    function tick() {
      phaseAnim += 0.08;
      draw();
      requestAnimationFrame(tick);
    }
    tick();

    return { refreshLang: draw, redraw: draw };
  }

  /* ------------------------------------------------------------------------
     LAB 3.1: Ewald Sphere, Pink/White Beam Bandpass & Systematic Extinctions
     ------------------------------------------------------------------------ */
  function initEwaldLab() {
    const canvas = document.getElementById("canvas-ewald");
    if (!canvas) return;
    const W = 520, H = 380;
    const omegaEl = document.getElementById("ctrl-omega");
    const eneEl = document.getElementById("ctrl-ewald-energy");
    const bwEl = document.getElementById("ctrl-ewald-bw");
    const modeEl = document.getElementById("ewald-beam-mode");
    const cenEl = document.getElementById("ewald-centering");
    const vOmega = document.getElementById("val-omega");
    const vEne = document.getElementById("val-ewald-energy");
    const vBw = document.getElementById("val-ewald-bw");
    const spinBtn = document.getElementById("ewald-spin");
    const readout = document.getElementById("ewald-readout");

    let spinning = false;

    function isAllowed(h, k, cen) {
      if (cen === "I") return ((h + k) & 1) === 0;
      if (cen === "F") return ((Math.abs(h) & 1) === (Math.abs(k) & 1));
      return true;
    }

    function energyColor(eFrac) {
      // Map lower energy (red/pink) -> mid (magenta/amber) -> higher energy (violet/blue)
      const hue = 330 - eFrac * 120; // 330 (pink/red) -> 210 (blue)
      return `hsl(${Math.round(hue)}, 82%, 52%)`;
    }

    function draw() {
      const omegaDeg = parseFloat(omegaEl.value);
      const E0 = eneEl ? parseFloat(eneEl.value) : 12.4;
      const lam0 = 12.39842 / E0;
      const bwPct = bwEl ? parseFloat(bwEl.value) : 0.1;
      const frac = bwPct / 100;
      const cen = cenEl.value;

      const E_min = Math.max(1.0, E0 * (1 - frac / 2));
      const E_max = E0 * (1 + frac / 2);
      const lam_max = 12.39842 / E_min;
      const lam_min = 12.39842 / E_max;

      const R0_invA = 1 / lam0;
      const Rmin_invA = 1 / lam_max;
      const Rmax_invA = 1 / lam_min;

      vOmega.textContent = omegaDeg.toFixed(1);
      if (vEne) vEne.textContent = `${E0.toFixed(2)} keV (${lam0.toFixed(3)} Å)`;
      if (vBw) vBw.textContent = `${bwPct.toFixed(1)}%`;

      const ctx = setupHiDPI(canvas, W, H);
      ctx.clearRect(0, 0, W, H);

      // Dynamic scale so 5–50 keV Ewald spheres always frame cleanly!
      const pxPerInvA = Math.min(130, Math.max(38, 125 / Math.max(0.9, Rmax_invA * 0.95)));
      const R0_px = R0_invA * pxPerInvA;
      const Rmin_px = Rmin_invA * pxPerInvA;
      const Rmax_px = Rmax_invA * pxPerInvA;

      const ox = Math.min(W * 0.72, Math.max(W * 0.56, W * 0.5 + R0_px * 0.5));
      const oy = H * 0.5;
      const cx0 = ox - R0_px;
      const cxMin = ox - Rmin_px;
      const cxMax = ox - Rmax_px;

      // Translucent Pink/White Ewald Bandpass Shell (outer circle minus inner circle)
      if (bwPct > 0.3) {
        ctx.save();
        ctx.beginPath();
        ctx.arc(cxMax, oy, Rmax_px, 0, Math.PI * 2, false);
        ctx.arc(cxMin, oy, Rmin_px, 0, Math.PI * 2, true);
        ctx.fillStyle = bwPct <= 10 ? "rgba(236, 72, 153, 0.22)" : "rgba(244, 114, 182, 0.17)";
        ctx.fill("evenodd");
        // Inner sphere (E_min)
        ctx.beginPath();
        ctx.arc(cxMin, oy, Rmin_px, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(225, 29, 72, 0.65)";
        ctx.lineWidth = 1.4;
        ctx.setLineDash([4, 3]);
        ctx.stroke();
        // Outer sphere (E_max)
        ctx.beginPath();
        ctx.arc(cxMax, oy, Rmax_px, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(79, 70, 229, 0.7)";
        ctx.lineWidth = 1.4;
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.restore();
      }

      // Central Ewald Circle (E0)
      ctx.beginPath();
      ctx.arc(cx0, oy, R0_px, 0, Math.PI * 2);
      ctx.strokeStyle = cssVar("--accent");
      ctx.lineWidth = 2.1;
      ctx.fillStyle = bwPct <= 0.3 ? "rgba(29, 78, 216, 0.05)" : "transparent";
      ctx.fill();
      ctx.stroke();

      // Limiting sphere (radius 2/lam_min centered at O*)
      ctx.beginPath();
      ctx.arc(ox, oy, 2 * Rmax_px, 0, Math.PI * 2);
      ctx.setLineDash([5, 5]);
      ctx.strokeStyle = "rgba(100, 116, 139, 0.28)";
      ctx.lineWidth = 1.1;
      ctx.stroke();
      ctx.setLineDash([]);

      // Incident X-ray beam -> through crystal C -> O*
      ctx.strokeStyle = bwPct > 0.3 ? (bwPct <= 10 ? "#db2777" : "#f59e0b") : "#d97706";
      ctx.lineWidth = bwPct > 0.3 ? 3.2 : 2.4;
      ctx.beginPath(); ctx.moveTo(10, oy); ctx.lineTo(ox, oy); ctx.stroke();

      ctx.fillStyle = "#d97706";
      ctx.fillRect(cx0 - 4.5, oy - 4.5, 9, 9);
      ctx.font = "bold 11px Inter, sans-serif";
      ctx.fillText("C", cx0 - 4, oy - 9);
      ctx.fillStyle = cssVar("--text");
      ctx.fillText("O*", ox + 7, oy + 13);

      // Reciprocal lattice spacing a* = 0.25 Å^-1 (a = 4.0 Å)
      const aStar = 0.25;
      const gridLim = Math.min(9, Math.max(5, Math.ceil(Rmax_invA / aStar) + 1));
      const omega = omegaDeg * Math.PI / 180;
      const cosO = Math.cos(omega), sinO = Math.sin(omega);
      const activeSpots = [];

      for (let h = -gridLim; h <= gridLim; h++) {
        for (let k = -gridLim; k <= gridLim; k++) {
          const rx = (h * cosO - k * sinO) * aStar;
          const ry = (h * sinO + k * cosO) * aStar;
          const px = ox + rx * pxPerInvA;
          const py = oy - ry * pxPerInvA;
          if (px < 4 || px > W - 4 || py < 4 || py > H - 4) continue;

          const allowed = isAllowed(h, k, cen);
          const gSq = rx * rx + ry * ry;
          // Exact Bragg condition for point (rx, ry) relative to O*(0,0): 1/lam = g^2 / (-2 * rx)
          const invLamHit = rx < -1e-4 ? (gSq / (-2 * rx)) : -1;
          const tol = Math.max(0.025, 4.0 / pxPerInvA);
          const inShell = allowed && !(h === 0 && k === 0) && invLamHit > 0 &&
            (bwPct <= 0.3
              ? Math.abs(invLamHit - R0_invA) < tol
              : (invLamHit >= Rmin_invA - tol * 0.25 && invLamHit <= Rmax_invA + tol * 0.25));

          if (inShell) {
            const eFrac = Rmax_invA > Rmin_invA ? Math.max(0, Math.min(1, (invLamHit - Rmin_invA) / (Rmax_invA - Rmin_invA))) : 0.5;
            const col = bwPct > 0.3 ? energyColor(eFrac) : "#e11d48";
            activeSpots.push(`(${h},${k},0)`);
            const cHitX = ox - invLamHit * pxPerInvA;
            const dLen = Math.hypot(px - cHitX, py - oy) || 1;
            const ux = (px - cHitX) / dLen, uy = (py - oy) / dLen;

            ctx.strokeStyle = col;
            ctx.globalAlpha = 0.55;
            ctx.lineWidth = 1.4;
            ctx.beginPath();
            ctx.moveTo(cx0, oy);
            ctx.lineTo(cx0 + ux * (dLen + 45), oy + uy * (dLen + 45));
            ctx.stroke();
            ctx.globalAlpha = 1;

            ctx.beginPath();
            ctx.arc(px, py, activeSpots.length > 20 ? 4.2 : 5.4, 0, Math.PI * 2);
            ctx.fillStyle = col;
            ctx.fill();
            if (activeSpots.length <= 16) {
              ctx.fillStyle = col;
              ctx.font = "bold 10px JetBrains Mono, monospace";
              ctx.fillText(`(${h}${k}0)`, px + 6, py - 3);
            }
          } else {
            ctx.beginPath();
            ctx.arc(px, py, allowed ? 2.4 : 1.7, 0, Math.PI * 2);
            if (!allowed) {
              ctx.strokeStyle = "rgba(148,163,184,0.4)";
              ctx.lineWidth = 0.9;
              ctx.stroke();
            } else {
              ctx.fillStyle = (h === 0 && k === 0) ? "#16a34a" : cssVar("--text-muted");
              ctx.fill();
            }
          }
        }
      }

      const spotSummary = activeSpots.length > 10
        ? `${activeSpots.slice(0, 8).join(" ")} … (+${activeSpots.length - 8} more = ${activeSpots.length} total)`
        : activeSpots.join(" ");

      readout.innerHTML =
        `<div><strong>E:</strong> ${E_min.toFixed(2)}–${E_max.toFixed(2)} keV (ΔE/E=${bwPct.toFixed(1)}%) &nbsp;|&nbsp; <strong>λ:</strong> ${lam_min.toFixed(3)}–${lam_max.toFixed(3)} Å</div>` +
        `<div><strong>${t("lblEwaldR", "Ewald Radius 1/λ")}:</strong> ${Rmin_invA.toFixed(2)}–${Rmax_invA.toFixed(2)} Å⁻¹ &nbsp;|&nbsp; <strong>d<sub>min</sub>:</strong> ${(lam_min / 2).toFixed(3)} Å</div>` +
        `<div><strong>${t("lblActiveSpots", "Active Reflections in Ewald Shell")}:</strong> ` +
        (activeSpots.length
          ? `<span class="stat-ok">${spotSummary}</span>`
          : `<span class="stat-warn">${t("lblNoneOnSphere", "None at this ω — rotate crystal or widen bandwidth!")}</span>`) +
        `</div>`;
    }

    if (modeEl) {
      modeEl.addEventListener("change", () => {
        if (modeEl.value === "mono" && bwEl) bwEl.value = 0.1;
        else if (modeEl.value === "pink" && bwEl) bwEl.value = 5.0;
        else if (modeEl.value === "white" && bwEl) bwEl.value = 35.0;
        draw();
      });
    }
    if (bwEl) {
      bwEl.addEventListener("input", () => {
        const v = parseFloat(bwEl.value);
        if (modeEl) {
          if (v <= 0.3) modeEl.value = "mono";
          else if (v <= 10) modeEl.value = "pink";
          else modeEl.value = "white";
        }
        draw();
      });
    }
    omegaEl.addEventListener("input", draw);
    if (eneEl) eneEl.addEventListener("input", draw);
    cenEl.addEventListener("change", draw);
    spinBtn.addEventListener("click", () => {
      spinning = !spinning;
      spinBtn.classList.toggle("btn-primary", spinning);
    });

    function anim() {
      if (spinning) {
        let v = (parseFloat(omegaEl.value) + 0.45) % 360;
        omegaEl.value = v.toFixed(1);
        draw();
      }
      requestAnimationFrame(anim);
    }
    draw();
    anim();
    return { refreshLang: draw, redraw: draw };
  }

  /* ------------------------------------------------------------------------
     LAB 3.2A: 1D Fourier Electron Density & Phase Problem Lab
     ------------------------------------------------------------------------ */
  function initFourierLab() {
    const canvas = document.getElementById("canvas-fourier");
    if (!canvas) return;
    const W = 520, H = 330;
    const modeEl = document.getElementById("fourier-mode");
    const hmaxEl = document.getElementById("ctrl-hmax");
    const bfacEl = document.getElementById("ctrl-bfac");
    const wavesChk = document.getElementById("fourier-show-waves");
    const vhmax = document.getElementById("val-hmax");
    const vbfac = document.getElementById("val-bfac");
    const readout = document.getElementById("fourier-readout");

    // Two model atoms in 1D unit cell x in [0, 1]
    const atoms = [
      { x: 0.25, z: 16, label: "S (Z=16)" },
      { x: 0.62, z: 8,  label: "O (Z=8)" }
    ];
    // Deterministic pseudo-random phases
    const randPhases = Array.from({ length: 25 }, (_, i) => ((Math.sin(i * 12.9898) * 43758.5453) % 1) * 2 * Math.PI);

    function computeSF(h, bFactor) {
      let re = 0, im = 0;
      const damp = Math.exp(-bFactor * Math.pow(h / 10, 2));
      atoms.forEach(at => {
        const ang = 2 * Math.PI * h * at.x;
        re += at.z * damp * Math.cos(ang);
        im += at.z * damp * Math.sin(ang);
      });
      return { amp: Math.hypot(re, im), phase: Math.atan2(im, re) };
    }

    function synthCurve(mode, hmax, bFactor) {
      const N = 220;
      const sfs = [];
      let sumAmp = 0;
      for (let h = 1; h <= hmax; h++) {
        const sf = computeSF(h, bFactor);
        sfs.push(sf);
        sumAmp += sf.amp;
      }
      const meanAmp = sumAmp / hmax;
      const f0 = atoms.reduce((s, a) => s + a.z, 0);

      const pts = [];
      for (let i = 0; i <= N; i++) {
        const x = i / N;
        let rho = f0;
        for (let h = 1; h <= hmax; h++) {
          const sf = sfs[h - 1];
          let amp = sf.amp, ph = sf.phase;
          if (mode === "zero-phase") ph = 0;
          else if (mode === "random-phase") ph = randPhases[h];
          else if (mode === "unit-amp") amp = meanAmp;
          rho += 2 * amp * Math.cos(2 * Math.PI * h * x - ph);
        }
        pts.push({ x, rho });
      }
      return pts;
    }

    function draw() {
      const mode = modeEl.value;
      const hmax = parseInt(hmaxEl.value, 10);
      const bfac = parseFloat(bfacEl.value);
      vhmax.textContent = hmax;
      vbfac.textContent = bfac.toFixed(1);

      const ctx = setupHiDPI(canvas, W, H);
      ctx.clearRect(0, 0, W, H);

      const truePts = synthCurve("true", hmax, bfac);
      const testPts = synthCurve(mode, hmax, bfac);

      const padL = 44, padR = 20, padT = 30, padB = 42;
      const pw = W - padL - padR, ph = H - padT - padB;
      const maxRho = Math.max(...truePts.map(p => p.rho), ...testPts.map(p => p.rho), 120);
      const minRho = Math.min(0, ...testPts.map(p => p.rho));
      const range = maxRho - minRho || 1;

      const toX = x => padL + x * pw;
      const toY = r => padT + ph * (1 - (r - minRho) / range);

      // Zero baseline
      const y0 = toY(0);
      ctx.strokeStyle = cssVar("--border");
      ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(padL, y0); ctx.lineTo(W - padR, y0); ctx.stroke();

      // Atom position markers
      atoms.forEach(at => {
        const ax = toX(at.x);
        ctx.setLineDash([4, 4]);
        ctx.strokeStyle = "rgba(217, 119, 6, 0.55)";
        ctx.beginPath(); ctx.moveTo(ax, padT); ctx.lineTo(ax, H - padB); ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = "#d97706";
        ctx.font = "bold 11px JetBrains Mono, monospace";
        ctx.fillText(at.label, ax - 24, padT - 8);
      });

      // True reference dashed
      if (mode !== "true") {
        ctx.beginPath();
        truePts.forEach((p, idx) => {
          const px = toX(p.x), py = toY(p.rho);
          if (idx === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        });
        ctx.strokeStyle = cssVar("--text-muted");
        ctx.setLineDash([5, 4]);
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.setLineDash([]);
      }

      // Individual cosine wave components (Fourier Synthesis decomposition)
      if (wavesChk && wavesChk.checked) {
        const f0 = atoms.reduce((s, a) => s + a.z, 0);
        const maxHarmonics = Math.min(hmax, 5);
        const waveCols = ["rgba(14,165,233,0.35)", "rgba(16,185,129,0.35)", "rgba(168,85,247,0.32)", "rgba(245,158,11,0.32)", "rgba(236,72,153,0.30)"];
        let sumAmp = 0;
        const sfs = [];
        for (let h = 1; h <= hmax; h++) {
          const sf = computeSF(h, bfac);
          sfs.push(sf);
          sumAmp += sf.amp;
        }
        const meanAmp = sumAmp / hmax;
        for (let h = 1; h <= maxHarmonics; h++) {
          const sf = sfs[h - 1];
          let amp = sf.amp, ph = sf.phase;
          if (mode === "zero-phase") ph = 0;
          else if (mode === "random-phase") ph = randPhases[h];
          else if (mode === "unit-amp") amp = meanAmp;

          ctx.beginPath();
          for (let i = 0; i <= 160; i++) {
            const x = i / 160;
            const yVal = f0 + 2 * amp * Math.cos(2 * Math.PI * h * x - ph);
            const px = toX(x), py = toY(yVal);
            if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
          }
          ctx.strokeStyle = waveCols[(h - 1) % waveCols.length];
          ctx.lineWidth = 1.25;
          ctx.stroke();
        }
      }

      // Active curve
      ctx.beginPath();
      testPts.forEach((p, idx) => {
        const px = toX(p.x), py = toY(p.rho);
        if (idx === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      });
      ctx.strokeStyle = (mode === "true" || mode === "unit-amp") ? cssVar("--accent") : "#e11d48";
      ctx.lineWidth = 2.6;
      ctx.stroke();

      // Axis labels
      ctx.fillStyle = cssVar("--text-muted");
      ctx.font = "11px JetBrains Mono, monospace";
      [0, 0.25, 0.5, 0.75, 1.0].forEach(xv => {
        ctx.fillText(xv.toFixed(2), toX(xv) - 12, H - 16);
      });
      ctx.fillText("ρ(x)", 8, padT + 10);

      readout.innerHTML = `<div>${t("fourierNote_" + mode, "")}</div>`;
    }

    [modeEl, hmaxEl, bfacEl].forEach(el => el.addEventListener("input", draw));
    if (wavesChk) wavesChk.addEventListener("change", draw);
    draw();
    return { refreshLang: draw, redraw: draw };
  }

  /* ------------------------------------------------------------------------
     LAB 3.2C: Structure Factor F(hkl) Calculator & Argand Phase Lab
     ------------------------------------------------------------------------ */
  function initStructureFactorLab() {
    const canvas = document.getElementById("canvas-sf");
    if (!canvas) return;
    const W = 520, H = 340;
    const crysSel = document.getElementById("sf-crystal");
    const hEl = document.getElementById("ctrl-sf-h");
    const kEl = document.getElementById("ctrl-sf-k");
    const lEl = document.getElementById("ctrl-sf-l");
    const vh = document.getElementById("val-sf-h");
    const vk = document.getElementById("val-sf-k");
    const vl = document.getElementById("val-sf-l");
    const readout = document.getElementById("sf-readout");
    const legendEl = document.getElementById("sf-color-legend");
    const zoomOutBtn = document.getElementById("sf-zoom-out");
    const zoomInBtn = document.getElementById("sf-zoom-in");
    const zoomFitBtn = document.getElementById("sf-zoom-fit");
    const zoomResetBtn = document.getElementById("sf-zoom-reset");
    const zoomValEl = document.getElementById("sf-zoom-val");

    let zoomFactor = 1.0;

    function updateZoomLabel() {
      if (zoomValEl) zoomValEl.textContent = `${zoomFactor.toFixed(1)}×`;
    }

    const fShift = [[0,0,0],[0,0.5,0.5],[0.5,0,0.5],[0.5,0.5,0]];
    const rShift = [[0,0,0],[2/3,1/3,1/3],[1/3,2/3,2/3]];

    function buildRuby() {
      const atoms = [];
      // Al (Z=13) at 12c: +/-(0,0,z) and +/-(0,0,0.5-z) + R-centering
      const zAl = 0.352;
      [[0,0,zAl],[0,0,-zAl],[0,0,0.5+zAl],[0,0,0.5-zAl]].forEach(b => {
        rShift.forEach(s => atoms.push({ el: "Al³⁺", z: 13, color: "#0284c7", xyz: [(b[0]+s[0])%1, (b[1]+s[1])%1, ((b[2]+s[2])%1+1)%1] }));
      });
      // O (Z=8) at 18e: (x,0,1/4), (0,x,1/4), (-x,-x,1/4) and (-x,0,3/4), (0,-x,3/4), (x,x,3/4) + R-centering
      const xo = 0.306;
      [[xo,0,0.25],[0,xo,0.25],[-xo,-xo,0.25],[-xo,0,0.75],[0,-xo,0.75],[xo,xo,0.75]].forEach(b => {
        rShift.forEach(s => atoms.push({ el: "O²⁻", z: 8, color: "#e11d48", xyz: [((b[0]+s[0])%1+1)%1, ((b[1]+s[1])%1+1)%1, ((b[2]+s[2])%1+1)%1] }));
      });
      return atoms;
    }

    const CRYSTALS = {
      nacl: {
        formula: "NaCl (Fm3̄m, Z=4)",
        atoms: [
          ...fShift.map(s => ({ el: "Na⁺", z: 11, color: "#2563eb", xyz: s })),
          ...fShift.map(s => ({ el: "Cl⁻", z: 17, color: "#16a34a", xyz: [(s[0]+0.5)%1, s[1], s[2]] }))
        ],
        ruleKey: "sfRuleNaCl"
      },
      diamond: {
        formula: "Diamond C / Si (Fd3̄m, Z=8)",
        atoms: [
          ...fShift.map(s => ({ el: "C", z: 6, color: "#0f766e", xyz: s })),
          ...fShift.map(s => ({ el: "C", z: 6, color: "#d97706", xyz: [(s[0]+0.25)%1, (s[1]+0.25)%1, (s[2]+0.25)%1] }))
        ],
        ruleKey: "sfRuleDiamond"
      },
      cscl: {
        formula: "CsCl (Pm3̄m, Z=1)",
        atoms: [
          { el: "Cs⁺", z: 55, color: "#7c3aed", xyz: [0, 0, 0] },
          { el: "Cl⁻", z: 17, color: "#16a34a", xyz: [0.5, 0.5, 0.5] }
        ],
        ruleKey: "sfRuleCsCl"
      },
      ruby: {
        formula: "Ruby α-Al₂O₃:Cr³⁺ (R3̄c hex, Z=6)",
        atoms: buildRuby(),
        ruleKey: "sfRuleRuby"
      },
      rutile: {
        formula: "Rutile TiO₂ (P4₂/mnm, Z=2)",
        atoms: [
          { el: "Ti⁴⁺", z: 22, color: "#2563eb", xyz: [0, 0, 0] },
          { el: "Ti⁴⁺", z: 22, color: "#2563eb", xyz: [0.5, 0.5, 0.5] },
          { el: "O²⁻", z: 8, color: "#e11d48", xyz: [0.305, 0.305, 0] },
          { el: "O²⁻", z: 8, color: "#e11d48", xyz: [0.695, 0.695, 0] },
          { el: "O²⁻", z: 8, color: "#e11d48", xyz: [0.805, 0.195, 0.5] },
          { el: "O²⁻", z: 8, color: "#e11d48", xyz: [0.195, 0.805, 0.5] }
        ],
        ruleKey: "sfRuleRutile"
      }
    };

    function draw() {
      const h = parseInt(hEl.value, 10);
      const k = parseInt(kEl.value, 10);
      const l = parseInt(lEl.value, 10);
      vh.textContent = h; vk.textContent = k; vl.textContent = l;

      const model = CRYSTALS[crysSel.value] || CRYSTALS.nacl;
      const ctx = setupHiDPI(canvas, W, H);
      ctx.clearRect(0, 0, W, H);

      let sumRe = 0, sumIm = 0, sumMax = 0;
      const steps = [[0, 0]];
      const vecs = [];
      model.atoms.forEach(at => {
        const ang = 2 * Math.PI * (h * at.xyz[0] + k * at.xyz[1] + l * at.xyz[2]);
        const re = at.z * Math.cos(ang);
        const im = at.z * Math.sin(ang);
        sumRe += re;
        sumIm += im;
        sumMax += at.z;
        steps.push([sumRe, sumIm]);
        vecs.push({ color: at.color, el: at.el, re, im });
      });

      const amp = Math.hypot(sumRe, sumIm);
      const phaseDeg = (Math.atan2(sumIm, sumRe) * 180) / Math.PI;
      const fSq = amp * amp;

      // Argand complex plane axes with user zoom support
      const maxExtent = Math.max(sumMax * 0.75, ...steps.map(p => Math.max(Math.abs(p[0]), Math.abs(p[1]))), 20);
      const cx = W * 0.5, cy = H * 0.5;
      const baseScale = Math.min(W, H) * 0.39 / maxExtent;
      const scale = baseScale * zoomFactor;
      updateZoomLabel();

      // Subtle grid rings when zoomed in so users judge scale accurately
      ctx.save();
      ctx.strokeStyle = cssVar("--border");
      ctx.globalAlpha = 0.5;
      ctx.lineWidth = 1.0;
      const gridStep = zoomFactor >= 4 ? 5 : (zoomFactor >= 2 ? 10 : 25);
      for (let g = gridStep; g <= sumMax * 1.2; g += gridStep) {
        const rg = g * scale;
        if (rg > 18 && rg < Math.max(W, H) * 0.7) {
          ctx.beginPath(); ctx.arc(cx, cy, rg, 0, Math.PI * 2); ctx.stroke();
        }
      }
      ctx.restore();

      ctx.strokeStyle = cssVar("--border");
      ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(20, cy); ctx.lineTo(W - 20, cy); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx, 16); ctx.lineTo(cx, H - 16); ctx.stroke();

      ctx.fillStyle = cssVar("--text-muted");
      ctx.font = "11px JetBrains Mono, monospace";
      ctx.fillText("Re(F)", W - 52, cy - 6);
      ctx.fillText("Im(F)", cx + 6, 26);

      // Reference F(000) circle
      const rF000 = sumMax * scale;
      if (rF000 > 5 && rF000 < 2000) {
        ctx.beginPath();
        ctx.arc(cx, cy, rF000, 0, Math.PI * 2);
        ctx.setLineDash([4, 4]);
        ctx.strokeStyle = "rgba(148, 163, 184, 0.45)";
        ctx.stroke();
        ctx.setLineDash([]);
      }

      // Draw head-to-tail atomic scattering vectors (clip cleanly to canvas)
      ctx.save();
      ctx.beginPath(); ctx.rect(8, 8, W - 16, H - 16); ctx.clip();
      for (let i = 0; i < vecs.length; i++) {
        const p0 = steps[i], p1 = steps[i + 1];
        const x0 = cx + p0[0] * scale, y0 = cy - p0[1] * scale;
        const x1 = cx + p1[0] * scale, y1 = cy - p1[1] * scale;
        ctx.strokeStyle = vecs[i].color;
        ctx.lineWidth = zoomFactor > 1.8 ? 2.4 : 2.0;
        ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
        ctx.fillStyle = vecs[i].color;
        ctx.beginPath(); ctx.arc(x1, y1, 2.8, 0, Math.PI * 2); ctx.fill();
      }

      // Draw resultant F(hkl)
      const rx = cx + sumRe * scale, ry = cy - sumIm * scale;
      if (amp > 0.2) {
        ctx.strokeStyle = cssVar("--text");
        ctx.lineWidth = 3.0;
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(rx, ry); ctx.stroke();
        ctx.fillStyle = cssVar("--text");
        ctx.beginPath(); ctx.arc(rx, ry, 5, 0, Math.PI * 2); ctx.fill();
        // Phase angle arc φ(hkl)
        if (amp * scale > 18) {
          const ang = Math.atan2(sumIm, sumRe);
          ctx.strokeStyle = "#f59e0b";
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.arc(cx, cy, Math.min(26, amp * scale * 0.45), 0, -ang, ang > 0);
          ctx.stroke();
        }
        ctx.font = "bold 12px JetBrains Mono, monospace";
        ctx.fillText(`F(${h}${k}${l})`, Math.min(W - 85, rx + 8), Math.max(20, ry - 6));
      } else {
        ctx.beginPath(); ctx.arc(cx, cy, 7, 0, Math.PI * 2);
        ctx.strokeStyle = "#e11d48"; ctx.lineWidth = 2.4; ctx.stroke();
        ctx.fillStyle = "#e11d48";
        ctx.font = "bold 12px Inter, sans-serif";
        ctx.fillText("F = 0 (Absent!)", cx + 12, cy - 10);
      }
      ctx.restore();

      const statusBadge = amp < 0.1
        ? `<span class="stat-bad">${t("sfAbsent", "SYSTEMATICALLY ABSENT (F = 0)")}</span>`
        : `<span class="stat-ok">${t("sfObserved", "ALLOWED REFLECTION")} (|F|/|F₀₀₀| = ${((amp / sumMax) * 100).toFixed(1)}%)</span>`;

      readout.innerHTML =
        `<div><strong>${model.formula}</strong> &nbsp;|&nbsp; <code>(${h}${k}${l})</code></div>` +
        `<div><strong>F(hkl):</strong> ${sumRe.toFixed(1)} + (${sumIm.toFixed(1)})i &nbsp;|&nbsp; <strong>|F|:</strong> ${amp.toFixed(1)} e⁻ &nbsp;|&nbsp; <strong>|F|²:</strong> ${fSq.toFixed(0)}</div>` +
        `<div><strong>φ(hkl):</strong> ${amp < 0.1 ? "—" : phaseDeg.toFixed(1) + "°"} &nbsp;|&nbsp; ${statusBadge}</div>` +
        `<div style="margin-top:0.35rem;font-size:0.8rem;color:var(--text-muted);">${t(model.ruleKey, "")}</div>`;

      // Dynamic color & symbol legend matching the currently selected crystal!
      if (legendEl) {
        const speciesMap = new Map();
        model.atoms.forEach(at => {
          const key = `${at.el}|${at.color}|${at.z}`;
          speciesMap.set(key, (speciesMap.get(key) || 0) + 1);
        });
        const isZh = window.CRYSTAL_I18N && window.CRYSTAL_I18N.getLang() === "zh-Hant";
        const atomSwatches = Array.from(speciesMap.entries()).map(([key, count]) => {
          const [el, col, z] = key.split("|");
          return `<span><i class="leg-swatch" style="background:${col};"></i><strong>${el}</strong> (Z=${z}, ×${count})</span>`;
        }).join("");
        legendEl.innerHTML =
          `<div class="lab-legend-row"><strong>${isZh ? "原子散射向量顏色" : "Atomic Vector Colors"}:</strong> ${atomSwatches}` +
          `<span><i class="leg-swatch" style="background:${cssVar("--text")};height:4px;"></i>${isZh ? "黑色粗線 = 合向量 <code>F(hkl)</code>" : "Bold line = Resultant <code>F(hkl)</code>"}</span>` +
          `<span><i class="leg-swatch" style="background:#f59e0b;"></i>${isZh ? "相位角 <code>φ(hkl)</code>" : "Phase arc <code>φ(hkl)</code>"}</span>` +
          `<span><i class="leg-swatch" style="border-top:2px dashed #94a3b8;height:0;"></i><code>F(000)=${sumMax} e⁻</code> ${isZh ? "最大參考圓" : "max circle"}</span></div>` +
          `<div class="lab-legend-row"><strong>${isZh ? "符號說明" : "Symbols"}:</strong> ` +
          `<span><code>Re(F), Im(F)</code> = ${isZh ? "實部與虛部" : "real &amp; imaginary axes"}</span>` +
          `<span><code>|F|</code> = ${isZh ? "振幅 [e⁻]" : "amplitude [e⁻]"}</span>` +
          `<span><code>|F|² ∝ I</code> = ${isZh ? "繞射強度" : "diffraction intensity"}</span>` +
          `<span>(${isZh ? "支援滑鼠滾輪或右上 +/−/自動適中 縮放" : "Use + / − / Fit buttons or mouse wheel to zoom"})</span></div>`;
      }
    }

    function autoFitZoom() {
      const h = parseInt(hEl.value, 10);
      const k = parseInt(kEl.value, 10);
      const l = parseInt(lEl.value, 10);
      const model = CRYSTALS[crysSel.value] || CRYSTALS.nacl;
      let sumRe = 0, sumIm = 0, sumMax = 0, peakExt = 5;
      model.atoms.forEach(at => {
        const ang = 2 * Math.PI * (h * at.xyz[0] + k * at.xyz[1] + l * at.xyz[2]);
        sumRe += at.z * Math.cos(ang);
        sumIm += at.z * Math.sin(ang);
        sumMax += at.z;
        peakExt = Math.max(peakExt, Math.abs(sumRe), Math.abs(sumIm));
      });
      const maxExtent = Math.max(sumMax * 0.75, peakExt, 20);
      zoomFactor = Math.max(0.5, Math.min(12.0, (maxExtent / Math.max(peakExt, 6)) * 0.85));
      draw();
    }

    if (zoomInBtn) zoomInBtn.addEventListener("click", () => { zoomFactor = Math.min(12.0, zoomFactor * 1.4); draw(); });
    if (zoomOutBtn) zoomOutBtn.addEventListener("click", () => { zoomFactor = Math.max(0.4, zoomFactor / 1.4); draw(); });
    if (zoomFitBtn) zoomFitBtn.addEventListener("click", autoFitZoom);
    if (zoomResetBtn) zoomResetBtn.addEventListener("click", () => { zoomFactor = 1.0; draw(); });
    canvas.addEventListener("wheel", e => {
      e.preventDefault();
      zoomFactor = Math.max(0.4, Math.min(12.0, zoomFactor * (e.deltaY < 0 ? 1.18 : 1 / 1.18)));
      draw();
    }, { passive: false });

    [crysSel, hEl, kEl, lEl].forEach(el => el.addEventListener("input", draw));
    document.querySelectorAll(".sf-hkl-preset").forEach(btn => {
      btn.addEventListener("click", () => {
        hEl.value = btn.dataset.h;
        kEl.value = btn.dataset.k;
        lEl.value = btn.dataset.l;
        draw();
      });
    });

    draw();
    return { refreshLang: draw, redraw: draw };
  }

  /* ------------------------------------------------------------------------
     LAB 2.6: Neutron vs. X-Ray Scattering & Laue White/Pink Beam Lab
     ------------------------------------------------------------------------ */
  function initNeutronLaueLab() {
    const canvas = document.getElementById("canvas-nl");
    if (!canvas) return;
    const W = 520, H = 360;
    const tabs = document.querySelectorAll("[data-nl-mode]");
    const laueCtrls = document.getElementById("nl-laue-controls");
    const neutCtrls = document.getElementById("nl-neutron-controls");
    const beamSel = document.getElementById("nl-beam-type");
    const omegaEl = document.getElementById("ctrl-nl-omega");
    const omegaVal = document.getElementById("val-nl-omega");
    const geomSel = document.getElementById("nl-geom");
    const geomVal = document.getElementById("val-nl-geom");
    const probeSel = document.getElementById("nl-probe");
    const animBtn = document.getElementById("nl-anim-btn");
    const readout = document.getElementById("nl-readout");

    const state = { mode: "laue", playing: true, phase: 0 };

    function waveColor(lam) {
      const f = Math.max(0, Math.min(1, (lam - 0.4) / 2.1));
      return `hsl(${Math.round(270 - f * 260)}, 85%, 52%)`;
    }

    function drawLaue(ctx) {
      const beam = beamSel ? beamSel.value : "white";
      const geom = geomSel ? geomSel.value : "transmission";
      const omega = omegaEl ? parseFloat(omegaEl.value) : 15;
      if (omegaVal) omegaVal.textContent = omega.toFixed(1);
      if (geomVal) geomVal.textContent = geom === "back" ? "Back-Refl." : "Transmission";

      const cy = H * 0.5;
      const crysX = geom === "back" ? W * 0.68 : W * 0.36;
      const detX = geom === "back" ? W * 0.24 : W * 0.80;

      // Detector screen
      ctx.fillStyle = cssVar("--surface-alt");
      ctx.strokeStyle = cssVar("--border");
      ctx.lineWidth = 2;
      ctx.fillRect(detX - 6, 40, 12, H - 80);
      ctx.strokeRect(detX - 6, 40, 12, H - 80);
      ctx.fillStyle = cssVar("--text-muted");
      ctx.font = "bold 11px Inter, sans-serif";
      ctx.fillText("Detector", detX - 24, 30);

      // Incoming polychromatic / pink / mono beam
      const grad = ctx.createLinearGradient(15, cy, crysX, cy);
      if (beam === "white") {
        grad.addColorStop(0, "#6366f1");
        grad.addColorStop(0.5, "#10b981");
        grad.addColorStop(1, "#f59e0b");
      } else if (beam === "pink") {
        grad.addColorStop(0, "#ec4899");
        grad.addColorStop(1, "#be185d");
      } else {
        grad.addColorStop(0, "#2563eb");
        grad.addColorStop(1, "#1d4ed8");
      }
      ctx.strokeStyle = grad;
      ctx.lineWidth = beam === "white" ? 6 : (beam === "pink" ? 4.5 : 3);
      ctx.beginPath(); ctx.moveTo(15, cy); ctx.lineTo(crysX, cy); ctx.stroke();

      // Animated pulse packets traveling along incoming beam
      const pPos = 15 + ((state.phase * 110) % Math.max(40, crysX - 20));
      ctx.beginPath(); ctx.arc(pPos, cy, 4.5, 0, Math.PI * 2);
      ctx.fillStyle = "#ffffff"; ctx.fill();

      // Crystal (rotated diamond marker)
      ctx.save();
      ctx.translate(crysX, cy);
      ctx.rotate((omega * Math.PI) / 180);
      ctx.fillStyle = "#f59e0b";
      ctx.strokeStyle = "#92400e";
      ctx.lineWidth = 1.6;
      ctx.fillRect(-10, -10, 20, 20);
      ctx.strokeRect(-10, -10, 20, 20);
      ctx.restore();
      ctx.fillStyle = cssVar("--text");
      ctx.font = "bold 11px Inter, sans-serif";
      ctx.fillText("Crystal", crysX - 20, cy + 32);

      // Compute exact diffracted Laue rays from a simple 2D lattice rotated by omega
      const lamMin = beam === "white" ? 0.45 : (beam === "pink" ? 0.975 : 0.99);
      const lamMax = beam === "white" ? 2.40 : (beam === "pink" ? 1.025 : 1.01);
      const omRad = (omega * Math.PI) / 180;
      const a = 3.6;
      let hitCount = 0;
      const spotBuckets = {}; // Detect harmonic overlap (same detector pixel hit by (h,k) & (2h,2k))

      for (let h = -5; h <= 5; h++) {
        for (let k = -5; k <= 5; k++) {
          if (h === 0 && k === 0) continue;
          const gx = (h * Math.cos(omRad) - k * Math.sin(omRad)) / a;
          const gy = (h * Math.sin(omRad) + k * Math.cos(omRad)) / a;
          const gSq = gx * gx + gy * gy;
          if (Math.abs(gx) < 0.02) continue;
          // Exact elastic Bragg condition for k0 = (1/lam, 0): 1/lam = gSq / (-2 * gx)
          const invLam = gSq / (-2 * gx);
          if (invLam <= 0) continue;
          const lam = 1 / invLam;
          if (lam < lamMin || lam > lamMax) continue;
          const sx = invLam + gx, sy = gy;
          const isBack = sx < 0;
          if ((geom === "back" && !isBack) || (geom === "transmission" && isBack)) continue;
          const tHit = (detX - crysX) / sx;
          if (tHit <= 0) continue;
          const hitY = cy - tHit * sy;
          if (hitY < 42 || hitY > H - 46) continue;

          hitCount++;
          const bucket = Math.round(hitY / 3);
          spotBuckets[bucket] = (spotBuckets[bucket] || 0) + 1;

          const col = beam === "mono" ? "#2563eb" : (beam === "pink" ? "#ec4899" : waveColor(lam));
          ctx.strokeStyle = col;
          ctx.lineWidth = beam === "mono" ? 2.4 : 1.5;
          ctx.globalAlpha = 0.72;
          ctx.beginPath(); ctx.moveTo(crysX, cy); ctx.lineTo(detX, hitY); ctx.stroke();

          // Spot on detector
          const pulse = 3.2 + 1.4 * Math.sin(state.phase * 4 + hitCount);
          ctx.globalAlpha = 1;
          ctx.beginPath(); ctx.arc(detX, hitY, pulse, 0, Math.PI * 2);
          ctx.fillStyle = col; ctx.fill();
          if (spotBuckets[bucket] > 1) {
            ctx.beginPath(); ctx.arc(detX, hitY, pulse + 3.5, 0, Math.PI * 2);
            ctx.strokeStyle = "#f59e0b"; ctx.lineWidth = 1.6; ctx.stroke();
          }
        }
      }
      ctx.globalAlpha = 1;

      const uniqueSpots = Object.keys(spotBuckets).length;
      const overlaps = hitCount - uniqueSpots;

      // Wavelength color bar for White Beam
      if (beam === "white") {
        const bx = 20, by = H - 24, bw = 150, bh = 8;
        const barG = ctx.createLinearGradient(bx, by, bx + bw, by);
        barG.addColorStop(0, waveColor(0.45));
        barG.addColorStop(0.5, waveColor(1.4));
        barG.addColorStop(1, waveColor(2.40));
        ctx.fillStyle = barG;
        ctx.fillRect(bx, by, bw, bh);
        ctx.fillStyle = cssVar("--text-muted");
        ctx.font = "10px JetBrains Mono, monospace";
        ctx.fillText("0.45 Å", bx, by - 4);
        ctx.fillText("2.40 Å", bx + bw - 36, by - 4);
      }

      // Label beam band & spot count
      ctx.fillStyle = cssVar("--text");
      ctx.font = "bold 12px JetBrains Mono, monospace";
      ctx.fillText(`${beam.toUpperCase()} (${lamMin.toFixed(2)}–${lamMax.toFixed(2)} Å) · ${hitCount} refl. / ${uniqueSpots} spots`, 18, 28);

      const noteKey = beam === "white" ? "nlLaueWhiteNote" : (beam === "pink" ? "nlLauePinkNote" : "nlLaueMonoNote");
      readout.innerHTML =
        `<div><strong>${t("lblLaueBeam", "Beam Spectrum")}:</strong> ${beam.toUpperCase()} (${lamMin.toFixed(2)}–${lamMax.toFixed(2)} Å) &nbsp;|&nbsp; <strong>Reflections / Unique Spots:</strong> <span class="${hitCount > 0 ? "stat-ok" : "stat-warn"}">${hitCount} / ${uniqueSpots}</span>` +
        (overlaps > 0 ? ` &nbsp;<span class="stat-warn">(${overlaps} harmonic overlap)</span>` : "") + `</div>` +
        `<div style="margin-top:0.25rem;">${t(noteKey, "")}</div>`;
    }

    function drawNeutron(ctx) {
      const probe = probeSel ? probeSel.value : "both";
      // Verified NIST NCNR bound coherent scattering lengths (fm)
      const elems = [
        { sym: "¹H", z: 1, b: -3.741 },
        { sym: "²H(D)", z: 1, b: 6.671 },
        { sym: "C", z: 6, b: 6.646 },
        { sym: "N", z: 7, b: 9.36 },
        { sym: "O", z: 8, b: 5.803 },
        { sym: "Fe", z: 26, b: 9.45 }
      ];

      if (probe === "magnetic") {
        const yTop = 105, yBot = 245;
        ctx.fillStyle = cssVar("--text");
        ctx.font = "bold 13px Inter, sans-serif";
        ctx.fillText("X-ray: sees electron density (same Fe³⁺ every site)", 28, yTop - 42);
        ctx.fillText("Neutron: sees unpaired spins (↑ ↓ ↑ ↓ → 2× magnetic cell!)", 28, yBot - 42);

        for (let i = 0; i < 6; i++) {
          const x = 65 + i * 74;
          const up = i % 2 === 0;
          const wob = Math.sin(state.phase * 3 + i) * 3;
          // Top row: X-ray
          ctx.beginPath(); ctx.arc(x, yTop, 16, 0, Math.PI * 2);
          ctx.fillStyle = "rgba(37, 99, 235, 0.25)"; ctx.fill();
          ctx.strokeStyle = "#2563eb"; ctx.lineWidth = 2; ctx.stroke();
          ctx.fillStyle = cssVar("--text"); ctx.font = "bold 11px JetBrains Mono, monospace";
          ctx.fillText("Fe³⁺", x - 13, yTop + 4);

          // Bottom row: Neutron with spin arrows
          ctx.beginPath(); ctx.arc(x, yBot, 16, 0, Math.PI * 2);
          ctx.fillStyle = up ? "rgba(16, 185, 129, 0.25)" : "rgba(225, 29, 72, 0.25)"; ctx.fill();
          ctx.strokeStyle = up ? "#059669" : "#e11d48"; ctx.lineWidth = 2; ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(x, yBot + (up ? 10 : -10) + wob * 0.4);
          ctx.lineTo(x, yBot + (up ? -12 : 12) + wob * 0.4);
          ctx.stroke();
          ctx.beginPath();
          if (up) {
            ctx.moveTo(x - 5, yBot - 6 + wob * 0.4); ctx.lineTo(x, yBot - 13 + wob * 0.4); ctx.lineTo(x + 5, yBot - 6 + wob * 0.4);
          } else {
            ctx.moveTo(x - 5, yBot + 6 + wob * 0.4); ctx.lineTo(x, yBot + 13 + wob * 0.4); ctx.lineTo(x + 5, yBot + 6 + wob * 0.4);
          }
          ctx.stroke();
        }
        // Highlight chemical cell vs magnetic doubling bracket
        ctx.strokeStyle = "#2563eb"; ctx.lineWidth = 1.6; ctx.setLineDash([4, 3]);
        ctx.strokeRect(42, yTop - 26, 74, 52);
        ctx.fillStyle = "#2563eb"; ctx.font = "bold 11px JetBrains Mono, monospace";
        ctx.fillText("a_chem = a", 46, yTop + 42);

        ctx.strokeStyle = "#d97706"; ctx.lineWidth = 1.8; ctx.setLineDash([4, 3]);
        ctx.strokeRect(42, yBot - 26, 122, 52);
        ctx.setLineDash([]);
        ctx.fillStyle = "#d97706"; ctx.font = "bold 11px JetBrains Mono, monospace";
        ctx.fillText("a_mag = 2a", 66, yBot + 42);

        readout.innerHTML = `<div>${t("nlNeutronMagNote", "")}</div>`;
        return;
      }

      // Dual-axis bar chart comparing X-ray f(0)=Z (e⁻) vs Neutron b_c (fm, negative allowed!)
      const padL = 56, padR = 54, padT = 46, padB = 56;
      const baseZeroY = 225;
      const pw = W - padL - padR;
      const slot = pw / elems.length;

      // Baseline & dual Y-axes
      ctx.strokeStyle = cssVar("--border"); ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(padL, baseZeroY); ctx.lineTo(W - padR, baseZeroY); ctx.stroke();
      // Left axis (X-ray f(0) in e-)
      ctx.strokeStyle = "rgba(37, 99, 235, 0.55)"; ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.moveTo(padL, 76); ctx.lineTo(padL, baseZeroY); ctx.stroke();
      // Right axis (Neutron b_c in fm)
      ctx.strokeStyle = "rgba(5, 150, 105, 0.55)"; ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.moveTo(W - padR, 76); ctx.lineTo(W - padR, 282); ctx.stroke();

      ctx.font = "10px JetBrains Mono, monospace";
      ctx.fillStyle = "#2563eb";
      ctx.fillText("26 e⁻", 16, 84);
      ctx.fillText("13 e⁻", 16, 155);
      ctx.fillText("0 e⁻", 22, baseZeroY + 4);
      ctx.fillStyle = "#059669";
      ctx.fillText("+10 fm", W - padR + 5, 89);
      ctx.fillText("0 fm", W - padR + 5, baseZeroY + 4);
      ctx.fillStyle = "#e11d48";
      ctx.fillText("−4 fm", W - padR + 5, 282);

      ctx.fillStyle = cssVar("--text"); ctx.font = "bold 12px Inter, sans-serif";
      ctx.fillText("X-ray f(0)=Z (e⁻, left)  vs.  Neutron b_c (fm, right, NIST)", padL, 26);

      elems.forEach((el, i) => {
        const cx = padL + i * slot + slot / 2;
        const barW = 19;
        const pulse = 1 + 0.03 * Math.sin(state.phase * 2.5 + i);

        // X-ray bar (blue) scaled to Z=26 -> 145 px
        const xH = (el.z / 26) * 145 * pulse;
        ctx.fillStyle = probe === "hydrogen" && el.z !== 1 ? "rgba(37,99,235,0.22)" : "#2563eb";
        ctx.fillRect(cx - barW - 2, baseZeroY - xH, barW, xH);
        ctx.fillStyle = "#2563eb"; ctx.font = "10px JetBrains Mono, monospace";
        ctx.fillText(`${el.z}`, cx - barW + 1, baseZeroY - xH - 5);

        // Neutron bar (emerald for +, rose for -) scaled 10 fm -> 140 px
        const nH = (el.b / 10) * 140 * pulse;
        const nCol = el.b < 0 ? "#e11d48" : "#059669";
        ctx.fillStyle = (probe === "hydrogen" && el.z !== 1) ? "rgba(16,185,129,0.22)" : nCol;
        if (nH >= 0) ctx.fillRect(cx + 2, baseZeroY - nH, barW, nH);
        else ctx.fillRect(cx + 2, baseZeroY, barW, -nH);
        ctx.fillStyle = nCol;
        ctx.fillText(el.b.toFixed(1), cx + 0, el.b >= 0 ? baseZeroY - nH - 5 : baseZeroY - nH + 12);

        ctx.fillStyle = cssVar("--text"); ctx.font = "bold 11px Inter, sans-serif";
        ctx.fillText(el.sym, cx - (el.sym.length > 2 ? 16 : 6), H - 18);
      });

      // Legend
      ctx.fillStyle = "#2563eb"; ctx.fillRect(padL, H - 46, 12, 10);
      ctx.fillStyle = cssVar("--text-muted"); ctx.font = "11px Inter, sans-serif";
      ctx.fillText("X-ray f(0)=Z [e⁻]", padL + 16, H - 37);
      ctx.fillStyle = "#059669"; ctx.fillRect(padL + 132, H - 46, 12, 10);
      ctx.fillStyle = cssVar("--text-muted"); ctx.fillText("Neutron b_c > 0 [fm]", padL + 148, H - 37);
      ctx.fillStyle = "#e11d48"; ctx.fillRect(padL + 278, H - 46, 12, 10);
      ctx.fillStyle = cssVar("--text-muted"); ctx.fillText("b_c < 0 (¹H)", padL + 294, H - 37);

      const nKey = probe === "hydrogen" ? "nlNeutronIsoNote" : "nlNeutronBothNote";
      readout.innerHTML = `<div>${t(nKey, "")}</div>`;
    }

    function draw() {
      const ctx = setupHiDPI(canvas, W, H);
      ctx.clearRect(0, 0, W, H);
      if (state.mode === "laue") drawLaue(ctx);
      else drawNeutron(ctx);
    }

    tabs.forEach(tab => {
      tab.addEventListener("click", () => {
        state.mode = tab.dataset.nlMode;
        tabs.forEach(b => b.classList.toggle("active", b === tab));
        if (laueCtrls) laueCtrls.hidden = state.mode !== "laue";
        if (neutCtrls) neutCtrls.hidden = state.mode !== "neutron";
        draw();
      });
    });
    [beamSel, omegaEl, geomSel, probeSel].forEach(el => el && el.addEventListener("input", draw));
    if (animBtn) animBtn.addEventListener("click", () => { state.playing = !state.playing; });

    function tick() {
      if (state.playing) { state.phase += 0.025; draw(); }
      requestAnimationFrame(tick);
    }
    draw();
    tick();
    return { refreshLang: draw, redraw: draw };
  }

  /* ------------------------------------------------------------------------
     LAB 3.5: Twinning & Commensurate / Incommensurate Modulated Structures
     ------------------------------------------------------------------------ */
  function initSpecialLab() {
    const canvas = document.getElementById("canvas-special");
    if (!canvas) return;
    const W = 520, H = 360;
    const tabs = document.querySelectorAll("[data-sp-mode]");
    const twinCtrls = document.getElementById("sp-twin-controls");
    const modCtrls = document.getElementById("sp-mod-controls");
    const twinTypeEl = document.getElementById("sp-twin-type");
    const twinAlphaEl = document.getElementById("ctrl-twin-alpha");
    const twinAlphaVal = document.getElementById("val-twin-alpha");
    const twinAngEl = document.getElementById("ctrl-twin-ang");
    const twinAngVal = document.getElementById("val-twin-ang");
    const modPresetEl = document.getElementById("sp-mod-preset");
    const modQEl = document.getElementById("ctrl-mod-q");
    const modQVal = document.getElementById("val-mod-q");
    const modAmpEl = document.getElementById("ctrl-mod-amp");
    const modAmpVal = document.getElementById("val-mod-amp");
    const animBtn = document.getElementById("sp-anim-btn");
    const readout = document.getElementById("sp-readout");

    const state = { mode: "twin", playing: true, phase: 0 };

    function drawTwin(ctx) {
      const kind = twinTypeEl ? twinTypeEl.value : "merohedral";
      const alpha = twinAlphaEl ? parseFloat(twinAlphaEl.value) : 0.35;
      const deg = kind === "merohedral" ? 0 : (kind === "pseudo" ? 3.5 : (twinAngEl ? parseFloat(twinAngEl.value) : 18));
      if (twinAlphaVal) twinAlphaVal.textContent = alpha.toFixed(2);
      if (twinAngVal) twinAngVal.textContent = deg.toFixed(0);
      if (twinAngEl) twinAngEl.disabled = kind !== "nonmero";

      const cx = W * 0.5, cy = H * 0.5;
      const step = 42;
      const rad = (deg * Math.PI) / 180;
      const pulse = 1 + 0.08 * Math.sin(state.phase * 2.4);

      ctx.fillStyle = cssVar("--text");
      ctx.font = "bold 12px Inter, sans-serif";
      ctx.fillText(`Reciprocal Lattice Layer (Domain A: blue, Domain B: red, α=${alpha.toFixed(2)})`, 22, 24);

      // Domain A (primary)
      for (let h = -4; h <= 4; h++) {
        for (let k = -3; k <= 3; k++) {
          const px = cx + h * step;
          const py = cy + k * step;
          const asym = (h + k) % 2 === 0 ? 1.0 : 0.55;
          const rA = Math.max(2, (1 - alpha) * 8.5 * asym * (kind === "merohedral" ? pulse : 1));
          ctx.beginPath(); ctx.arc(px, py, rA, 0, Math.PI * 2);
          ctx.fillStyle = "rgba(37, 99, 235, 0.78)"; ctx.fill();
        }
      }

      // Domain B (twin rotated by deg)
      if (alpha > 0.001) {
        for (let h = -4; h <= 4; h++) {
          for (let k = -3; k <= 3; k++) {
            const x0 = h * step, y0 = k * step;
            const px = cx + x0 * Math.cos(rad) - y0 * Math.sin(rad);
            const py = cy + x0 * Math.sin(rad) + y0 * Math.cos(rad);
            const asym = (h - k) % 2 === 0 ? 1.0 : 0.55;
            const rB = Math.max(2, alpha * 8.5 * asym * pulse);
            ctx.beginPath(); ctx.arc(px, py, rB, 0, Math.PI * 2);
            ctx.strokeStyle = "#e11d48"; ctx.lineWidth = 2; ctx.stroke();
            if (kind === "merohedral") {
              ctx.fillStyle = "rgba(225, 29, 72, 0.35)"; ctx.fill();
            }
          }
        }
      }

      const desc = kind === "merohedral"
        ? "Exact overlap! Every spot looks single, yet I_obs = (1−α)I₁ + αI₂ hides true symmetry and stalls R₁ (~15–25%)."
        : (kind === "pseudo"
          ? "Slight spot splitting grows with distance from (000) — diagnostic of pseudo-merohedral twinning (e.g. β ≈ 90°)."
          : "Distinct tilted twin lattices — use dual-domain integration (SHELXL HKLF 5 format).");
      readout.innerHTML =
        `<div><strong>Type:</strong> ${kind} &nbsp;|&nbsp; <strong>BASF (α):</strong> ${alpha.toFixed(2)} &nbsp;|&nbsp; <strong>Angle:</strong> ${deg.toFixed(1)}°</div>` +
        `<div style="margin-top:0.25rem;">${desc}</div>`;
    }

    function drawMod(ctx) {
      const q = modQEl ? parseFloat(modQEl.value) : 0.5;
      const A = modAmpEl ? parseFloat(modAmpEl.value) : 0.26;
      if (modQVal) modQVal.textContent = q.toFixed(3);
      if (modAmpVal) modAmpVal.textContent = A.toFixed(2);

      // Top panel: 1D modulated atomic chain with sinusoidal wave envelope
      ctx.fillStyle = cssVar("--text"); ctx.font = "bold 12px Inter, sans-serif";
      ctx.fillText("Real Space: Displacively Modulated Atomic Chain u(n) = A sin(2πqn + φ)", 24, 28);

      const yChain = 112, xStart = 38, spacing = 36, nAtoms = 13;
      const phi = state.phase * 1.4;
      // Wave envelope
      ctx.strokeStyle = "rgba(217, 119, 6, 0.45)"; ctx.lineWidth = 1.6;
      ctx.beginPath();
      for (let s = 0; s <= 120; s++) {
        const n = (s / 120) * (nAtoms - 1);
        const u = A * spacing * 1.15 * Math.sin(2 * Math.PI * q * n + phi);
        const px = xStart + n * spacing;
        const py = yChain - u;
        if (s === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.stroke();

      for (let n = 0; n < nAtoms; n++) {
        const xBase = xStart + n * spacing;
        const u = A * spacing * 1.15 * Math.sin(2 * Math.PI * q * n + phi);
        // Equilibrium tick
        ctx.strokeStyle = cssVar("--border");
        ctx.beginPath(); ctx.moveTo(xBase, yChain - 24); ctx.lineTo(xBase, yChain + 24); ctx.stroke();
        // Actual displaced atom
        ctx.beginPath(); ctx.arc(xBase + u * 0.45, yChain - u * 0.85, 7, 0, Math.PI * 2);
        ctx.fillStyle = cssVar("--accent"); ctx.fill();
        ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 1.4; ctx.stroke();
      }

      // Bottom panel: Diffraction spectrum with Main Bragg peaks (m=0) + Satellites (m=±1, ±2)
      const baseY = 305;
      ctx.fillStyle = cssVar("--text"); ctx.font = "bold 12px Inter, sans-serif";
      ctx.fillText("Reciprocal Space: Main Reflections (m=0) + Satellites (G = ha* + mq)", 24, 194);
      ctx.strokeStyle = cssVar("--border"); ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(28, baseY); ctx.lineTo(W - 28, baseY); ctx.stroke();

      const hScale = 86, x0 = 56;
      for (let h = 0; h <= 5; h++) {
        const mx = x0 + h * hScale;
        // Main Bragg peak (blue)
        const mainH = 92 * (1 - 0.08 * h);
        ctx.strokeStyle = "#2563eb"; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(mx, baseY); ctx.lineTo(mx, baseY - mainH); ctx.stroke();
        ctx.fillStyle = "#2563eb"; ctx.font = "10px JetBrains Mono, monospace";
        ctx.fillText(`h=${h}`, mx - 10, baseY + 16);

        // m = +/- 1 satellites (amber/rose)
        const sat1H = Math.min(72, A * 190 * (0.65 + 0.07 * h));
        if (sat1H > 2) {
          [-1, 1].forEach(m => {
            const sx = mx + m * q * hScale;
            if (sx < 30 || sx > W - 30) return;
            ctx.strokeStyle = "#e11d48"; ctx.lineWidth = 2.6;
            ctx.beginPath(); ctx.moveTo(sx, baseY); ctx.lineTo(sx, baseY - sat1H); ctx.stroke();
          });
        }
        // m = +/- 2 satellites (teal, weaker)
        const sat2H = Math.min(40, A * A * 260);
        if (sat2H > 3) {
          [-2, 2].forEach(m => {
            const sx = mx + m * q * hScale;
            if (sx < 30 || sx > W - 30) return;
            ctx.strokeStyle = "#0f766e"; ctx.lineWidth = 1.8;
            ctx.beginPath(); ctx.moveTo(sx, baseY); ctx.lineTo(sx, baseY - sat2H); ctx.stroke();
          });
        }
      }

      // Check rational vs irrational
      let matchRat = null;
      [[1,2],[1,3],[2,3],[1,4],[3,4],[1,5],[2,5],[3,5],[4,5]].forEach(([p, r]) => {
        if (Math.abs(q - p / r) < 0.012) matchRat = `${p}/${r} (${r}× supercell)`;
      });
      readout.innerHTML = matchRat
        ? `<div><span class="stat-ok">COMMENSURATE (Rational q ≈ ${matchRat})</span> — Forms a true 3D periodic superstructure!</div>`
        : `<div><span class="stat-warn">INCOMMENSURATE (q = ${q.toFixed(3)})</span> — Aperiodic in 3D; indexed cleanly in (3+1)D superspace as <code>(h k l m)</code>.</div>`;
    }

    function draw() {
      const ctx = setupHiDPI(canvas, W, H);
      ctx.clearRect(0, 0, W, H);
      if (state.mode === "twin") drawTwin(ctx);
      else drawMod(ctx);
    }

    tabs.forEach(tab => {
      tab.addEventListener("click", () => {
        state.mode = tab.dataset.spMode;
        tabs.forEach(b => b.classList.toggle("active", b === tab));
        if (twinCtrls) twinCtrls.hidden = state.mode !== "twin";
        if (modCtrls) modCtrls.hidden = state.mode !== "mod";
        draw();
      });
    });
    if (modPresetEl) {
      modPresetEl.addEventListener("change", () => {
        if (modQEl) modQEl.value = parseFloat(modPresetEl.value);
        draw();
      });
    }
    [twinTypeEl, twinAlphaEl, twinAngEl, modQEl, modAmpEl].forEach(el => el && el.addEventListener("input", draw));
    if (animBtn) animBtn.addEventListener("click", () => { state.playing = !state.playing; });

    function tick() {
      if (state.playing) { state.phase += 0.025; draw(); }
      requestAnimationFrame(tick);
    }
    draw();
    tick();
    return { refreshLang: draw, redraw: draw };
  }

  /* ------------------------------------------------------------------------
     LAB 2.5 (Integrated): Micro-XRD Flexible Crystal Mapping +
     High-Pressure (DAC), Photo-, Pump–Probe & Serial Crystallography
     ------------------------------------------------------------------------ */
  function initFrontierLab() {
    const canvas = document.getElementById("canvas-frontier");
    if (!canvas) return;
    const W = 640, H = 360;
    const tabs = document.querySelectorAll("[data-fr-mode]");
    const panelMap = {
      mapping: document.getElementById("fr-mapping-controls"),
      dac: document.getElementById("fr-dac-controls"),
      photo: document.getElementById("fr-photo-controls"),
      pump: document.getElementById("fr-pump-controls"),
      serial: document.getElementById("fr-serial-controls")
    };
    const posEl = document.getElementById("ctrl-map-x");
    const bendEl = document.getElementById("ctrl-map-bend");
    const posVal = document.getElementById("val-map-x");
    const bendVal = document.getElementById("val-map-bend");
    const dacPEl = document.getElementById("ctrl-dac-p");
    const dacPVal = document.getElementById("val-dac-p");
    const photoLedEl = document.getElementById("ctrl-photo-led");
    const photoConvEl = document.getElementById("ctrl-photo-conv");
    const photoConvVal = document.getElementById("val-photo-conv");
    const pumpDtEl = document.getElementById("ctrl-pump-dt");
    const pumpDtVal = document.getElementById("val-pump-dt");
    const serRateEl = document.getElementById("ctrl-serial-rate");
    const serRateVal = document.getElementById("val-serial-rate");
    const serResetBtn = document.getElementById("fr-serial-reset");
    const animBtn = document.getElementById("fr-anim-btn");
    const readout = document.getElementById("fr-readout");
    const legendBox = document.getElementById("fr-legend-box");

    const state = {
      mode: "mapping",
      playing: true,
      phase: 0,
      mapDir: 1,
      serialFrames: 0,
      serialDrops: Array.from({ length: 14 }, (_, i) => ({ y: i * 28, hit: i % 4 === 0 }))
    };

    function isZhLang() {
      return window.CRYSTAL_I18N && window.CRYSTAL_I18N.getLang && window.CRYSTAL_I18N.getLang() === "zh-Hant";
    }
    function isDarkMode() {
      return document.documentElement.getAttribute("data-theme") === "dark";
    }
    function roundRectPath(ctx, x, y, w, h, r) {
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.lineTo(x + w - r, y);
      ctx.quadraticCurveTo(x + w, y, x + w, y + r);
      ctx.lineTo(x + w, y + h - r);
      ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
      ctx.lineTo(x + r, y + h);
      ctx.quadraticCurveTo(x, y + h, x, y + h - r);
      ctx.lineTo(x, y + r);
      ctx.quadraticCurveTo(x, y, x + r, y);
      ctx.closePath();
    }
    function updateLegend() {
      if (!legendBox || !window.CRYSTAL_I18N) return;
      const key = state.mode === "mapping" ? "lab3dLegend" : `frLegend_${state.mode}`;
      const html = window.CRYSTAL_I18N.t(key);
      if (html) legendBox.innerHTML = html;
    }

    function drawMapping(ctx) {
      const xUm = posEl ? parseFloat(posEl.value) : 0; // -100 (outer) .. +100 (inner)
      const bendPct = bendEl ? parseFloat(bendEl.value) : 65;
      if (posVal) posVal.textContent = `${xUm > 0 ? "+" : ""}${xUm.toFixed(0)} μm`;
      if (bendVal) bendVal.textContent = `${bendPct.toFixed(0)}%`;

      const isZh = isZhLang();
      const dark = isDarkMode();
      const xn = xUm / 100;             // -1 = outer convex, +1 = inner concave
      const k = bendPct / 100;
      const nu = 0.34;
      const epsB = -xn * k * 1.40;      // longitudinal strain Δb/b (%)
      const epsA = -nu * epsB;          // transverse Poisson strain Δa/a (%)
      const volRatio = (1 + epsB / 100) * (1 + epsA / 100) * (1 + epsA / 100);
      const zone = xn < -0.15 ? "outer" : (xn > 0.15 ? "inner" : "neutral");

      // Background panel (warm paper / dark slate matching IUCr redesign)
      ctx.fillStyle = dark ? "#0f172a" : "#fdfcf7";
      ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = dark ? "#334155" : "#d5d0c0";
      ctx.lineWidth = 1;
      ctx.strokeRect(0.5, 0.5, W - 1, H - 1);

      // Header
      ctx.textAlign = "center";
      ctx.font = "600 11.5px Inter, sans-serif";
      ctx.fillStyle = dark ? "#e2e8f0" : "#1f2421";
      ctx.fillText(
        isZh
          ? "柔性晶體橫截面連續應變測繪（X 光束 ⊗ 垂直射入紙面）"
          : "Flexible Crystal Cross-Section · Continuous Strain Mapping (X-ray ⊗ Into Page)",
        W / 2, 20
      );

      // ─── LEFT PANEL: Bowed Flexible Crystal Cross-Section ───
      const midY = 170;
      const crystalCX = 170;
      const halfW = 24;
      const bowX = (y) => {
        const t = (y - midY) / 140;
        return crystalCX + k * 34 * t * t;
      };

      // Subtle guide frame for left panel
      roundRectPath(ctx, 18, 34, 286, 260, 6);
      ctx.fillStyle = dark ? "rgba(30,41,59,0.5)" : "#faf9f5";
      ctx.fill();
      ctx.strokeStyle = dark ? "#334155" : "#d5d0c0";
      ctx.lineWidth = 1;
      ctx.stroke();

      // Crystal ribbon body
      const steps = 44;
      ctx.beginPath();
      for (let i = 0; i <= steps; i++) {
        const y = 46 + (i / steps) * 236;
        const x = bowX(y) - halfW;
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      for (let i = steps; i >= 0; i--) {
        const y = 46 + (i / steps) * 236;
        ctx.lineTo(bowX(y) + halfW, y);
      }
      ctx.closePath();

      const midX = bowX(midY);
      const grad = ctx.createLinearGradient(midX - halfW, 0, midX + halfW, 0);
      if (k > 0.04) {
        grad.addColorStop(0.0, "#007a78"); // Outer tension (mineral teal)
        grad.addColorStop(0.5, dark ? "#64748b" : "#b8b4a6"); // Neutral axis
        grad.addColorStop(1.0, "#a36a00"); // Inner compression (ochre)
      } else {
        grad.addColorStop(0.0, "#8d99a6");
        grad.addColorStop(0.5, "#b8b4a6");
        grad.addColorStop(1.0, "#8d99a6");
      }
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.strokeStyle = dark ? "#cbd5e1" : "#1f2421";
      ctx.lineWidth = 1.3;
      ctx.stroke();

      // Neutral axis dashed line
      ctx.save();
      ctx.strokeStyle = "rgba(255,255,255,0.75)";
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      for (let i = 0; i <= steps; i++) {
        const y = 46 + (i / steps) * 236;
        if (i === 0) ctx.moveTo(bowX(y), y); else ctx.lineTo(bowX(y), y);
      }
      ctx.stroke();
      ctx.restore();

      // Face labels on left panel
      ctx.font = "600 9.5px Inter, sans-serif";
      ctx.fillStyle = "#007a78";
      ctx.textAlign = "right";
      ctx.fillText(isZh ? "外弧（拉應力）" : "Outer Convex", midX - halfW - 10, midY - 22);
      ctx.fillText(isZh ? "+Δb 拉長" : "Tension (+Δb)", midX - halfW - 10, midY - 9);
      ctx.fillStyle = "#a36a00";
      ctx.textAlign = "left";
      ctx.fillText(isZh ? "內弧（壓應力）" : "Inner Concave", midX + halfW + 10, midY - 22);
      ctx.fillText(isZh ? "−Δb 壓縮" : "Compression (−Δb)", midX + halfW + 10, midY - 9);

      // Horizontal scan guide across width
      ctx.save();
      ctx.strokeStyle = dark ? "#cbd5e1" : "#153a6b";
      ctx.lineWidth = 1.1;
      ctx.setLineDash([2.5, 2.5]);
      ctx.beginPath();
      ctx.moveTo(midX - halfW - 16, midY);
      ctx.lineTo(midX + halfW + 16, midY);
      ctx.stroke();
      ctx.restore();

      // Micro-focused synchrotron X-ray beam ⊗ (entering the page)
      const beamX = midX + xn * halfW;
      const pulseR = 11 + Math.sin(state.phase * 2.2) * 2;
      ctx.fillStyle = "rgba(21,58,107,0.18)";
      ctx.beginPath(); ctx.arc(beamX, midY, pulseR, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#fdfcf7";
      ctx.strokeStyle = "#153a6b";
      ctx.lineWidth = 2.1;
      ctx.beginPath(); ctx.arc(beamX, midY, 8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(beamX - 5, midY - 5); ctx.lineTo(beamX + 5, midY + 5);
      ctx.moveTo(beamX + 5, midY - 5); ctx.lineTo(beamX - 5, midY + 5);
      ctx.stroke();

      // Beam pill label
      ctx.textAlign = "center";
      ctx.font = "600 9.5px Inter, sans-serif";
      ctx.fillStyle = dark ? "#93c5fd" : "#153a6b";
      ctx.fillText(isZh ? "X 光 ⊗（射入紙面）" : "X-ray ⊗ (into page)", midX, midY + 34);
      ctx.font = "9.5px JetBrains Mono, monospace";
      ctx.fillStyle = dark ? "#94a3b8" : "#5a5f58";
      ctx.fillText(`x = ${xUm > 0 ? "+" : ""}${xUm.toFixed(0)} μm`, midX, midY + 48);

      // Scale bar (100 μm) inside left panel
      ctx.strokeStyle = "#153a6b";
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(30, 280); ctx.lineTo(90, 280); ctx.stroke();
      ctx.fillStyle = dark ? "#93c5fd" : "#153a6b";
      ctx.font = "600 9px JetBrains Mono, monospace";
      ctx.textAlign = "center";
      ctx.fillText("100 μm", 60, 275);

      // Connector lines linking beam spot to live continuously morphing unit-cell panel
      const rightX = 330, rightY = 34, rightW = 292, rightH = 260;
      ctx.save();
      ctx.strokeStyle = zone === "outer" ? "#007a78" : (zone === "inner" ? "#a36a00" : "#254b7c");
      ctx.lineWidth = 1.2;
      ctx.setLineDash([4, 3]);
      ctx.beginPath();
      ctx.moveTo(beamX + 8, midY - 6); ctx.lineTo(rightX, rightY + 40);
      ctx.moveTo(beamX + 8, midY + 6); ctx.lineTo(rightX, rightY + rightH - 40);
      ctx.stroke();
      ctx.restore();

      // ─── RIGHT PANEL: Continuously Morphing Live Unit Cell (Layered Dimers + H-bonds) ───
      // Original geometric packing motif (distinct from herringbone tilted rods!)
      const activeCol = zone === "outer" ? "#007a78" : (zone === "inner" ? "#a36a00" : "#254b7c");
      roundRectPath(ctx, rightX, rightY, rightW, rightH, 6);
      ctx.fillStyle = dark ? "rgba(30,41,59,0.72)" : "#faf9f5";
      ctx.fill();
      ctx.strokeStyle = activeCol;
      ctx.lineWidth = 1.6;
      ctx.stroke();

      ctx.textAlign = "center";
      ctx.font = "600 11px Inter, sans-serif";
      ctx.fillStyle = activeCol;
      const liveTitle = zone === "outer"
        ? (isZh ? "即時局部晶胞 · 拉應力區（連續變形）" : "Live Local Unit Cell · Tension Zone")
        : (zone === "inner"
          ? (isZh ? "即時局部晶胞 · 壓應力區（連續變形）" : "Live Local Unit Cell · Compression Zone")
          : (isZh ? "即時局部晶胞 · 中性軸（未應變基準）" : "Live Local Unit Cell · Neutral Axis (Reference)"));
      ctx.fillText(liveTitle, rightX + rightW / 2, rightY + 20);

      // Continuously interpolated cell dimensions (exaggerated smoothly with xn * k)
      const normStress = -xn * k; // +1 at outer tension, 0 at neutral, -1 at inner compression
      const baseW = 128, baseH = 122;
      const cellW = baseW - normStress * 26;   // narrows under tension (Poisson), widens under compression
      const cellH = baseH + normStress * 40;   // elongates under tension, compresses under compression
      const ucx = rightX + rightW / 2;
      const ucy = rightY + rightH / 2 + 8;
      const x0 = ucx - cellW / 2, y0 = ucy - cellH / 2;

      // Dashed unstrained neutral reference outline
      ctx.save();
      ctx.strokeStyle = dark ? "rgba(148,163,184,0.38)" : "rgba(120,115,100,0.42)";
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 3]);
      ctx.strokeRect(ucx - baseW / 2, ucy - baseH / 2, baseW, baseH);
      ctx.restore();

      // Isometric 3D top & side depth faces (subtle academic tint)
      const dx = 18, dy = -12;
      ctx.fillStyle = zone === "outer"
        ? "rgba(0,122,120,0.12)"
        : (zone === "inner" ? "rgba(163,106,0,0.12)" : "rgba(37,75,124,0.10)");
      ctx.fillRect(x0, y0, cellW, cellH);

      ctx.fillStyle = zone === "outer"
        ? "rgba(0,122,120,0.18)"
        : (zone === "inner" ? "rgba(163,106,0,0.18)" : "rgba(37,75,124,0.16)");
      ctx.beginPath();
      ctx.moveTo(x0, y0); ctx.lineTo(x0 + dx, y0 + dy);
      ctx.lineTo(x0 + cellW + dx, y0 + dy); ctx.lineTo(x0 + cellW, y0);
      ctx.closePath(); ctx.fill();

      ctx.fillStyle = zone === "outer"
        ? "rgba(0,122,120,0.14)"
        : (zone === "inner" ? "rgba(163,106,0,0.14)" : "rgba(37,75,124,0.12)");
      ctx.beginPath();
      ctx.moveTo(x0 + cellW, y0); ctx.lineTo(x0 + cellW + dx, y0 + dy);
      ctx.lineTo(x0 + cellW + dx, y0 + cellH + dy); ctx.lineTo(x0 + cellW, y0 + cellH);
      ctx.closePath(); ctx.fill();

      // Distinct crystal packing motif: staggered hexagonal/disc molecular layers connected by dashed H-bond bridges
      const nLayers = 3, nCols = 3;
      const pts = [];
      for (let r = 0; r < nLayers; r++) {
        const fy = (r + 0.5) / nLayers;
        const py = y0 + fy * cellH;
        const stagger = (r % 2 === 1) ? (cellW / (nCols * 2)) * 0.42 : -(cellW / (nCols * 2)) * 0.42;
        const rowPts = [];
        for (let c = 0; c < nCols; c++) {
          const fx = (c + 0.5) / nCols;
          const px = x0 + fx * cellW + stagger * 0.5;
          rowPts.push([px, py]);
        }
        pts.push(rowPts);
      }

      // Draw dashed interlayer hydrogen-bond / π-stack network (stretches & compresses continuously!)
      ctx.save();
      ctx.strokeStyle = dark ? "rgba(148,163,184,0.55)" : "rgba(37,75,124,0.45)";
      ctx.lineWidth = 1.1;
      ctx.setLineDash([2.5, 2.5]);
      for (let r = 0; r < nLayers - 1; r++) {
        for (let c = 0; c < nCols; c++) {
          ctx.beginPath();
          ctx.moveTo(pts[r][c][0], pts[r][c][1]);
          ctx.lineTo(pts[r + 1][c][0], pts[r + 1][c][1]);
          ctx.stroke();
        }
      }
      ctx.restore();

      // Draw flat hexagonal aromatic-ring motifs + central donor/acceptor dot inside each layer
      const rxRing = 11.5 - normStress * 1.4;
      const ryRing = 6.2 + normStress * 0.9;
      pts.forEach((rowPts, rIdx) => {
        rowPts.forEach(([px, py]) => {
          // Subtle horizontal glide-plane link
          ctx.fillStyle = rIdx % 2 === 0
            ? (dark ? "#2dd4bf" : "#007a78")
            : (dark ? "#60a5fa" : "#153a6b");
          ctx.strokeStyle = dark ? "#f1f5f9" : "#fdfcf7";
          ctx.lineWidth = 1;
          ctx.beginPath();
          for (let m = 0; m < 6; m++) {
            const ang = (m * Math.PI) / 3;
            const vx = px + Math.cos(ang) * rxRing;
            const vy = py + Math.sin(ang) * ryRing;
            if (m === 0) ctx.moveTo(vx, vy); else ctx.lineTo(vx, vy);
          }
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          // Central core atom
          ctx.fillStyle = "#fdfcf7";
          ctx.beginPath(); ctx.arc(px, py, 2.1, 0, Math.PI * 2); ctx.fill();
        });
      });

      // Outer wireframe edges of deformed unit cell
      ctx.strokeStyle = dark ? "#e2e8f0" : "#1f2421";
      ctx.lineWidth = 1.25;
      ctx.strokeRect(x0, y0, cellW, cellH);
      ctx.beginPath();
      ctx.moveTo(x0, y0); ctx.lineTo(x0 + dx, y0 + dy);
      ctx.lineTo(x0 + cellW + dx, y0 + dy); ctx.lineTo(x0 + cellW, y0);
      ctx.moveTo(x0 + cellW, y0); ctx.lineTo(x0 + cellW + dx, y0 + dy);
      ctx.lineTo(x0 + cellW + dx, y0 + cellH + dy); ctx.lineTo(x0 + cellW, y0 + cellH);
      ctx.stroke();

      // Axis labels on unit cell
      ctx.font = "600 10px JetBrains Mono, monospace";
      ctx.fillStyle = dark ? "#cbd5e1" : "#1f2421";
      ctx.textAlign = "center";
      ctx.fillText("a", ucx, y0 + cellH + 14);
      ctx.textAlign = "left";
      ctx.fillText("b", x0 + cellW + dx + 6, ucy + dy * 0.4);

      // Continuous directional strain arrows (scale smoothly with |normStress|)
      if (Math.abs(normStress) > 0.08) {
        const sLen = 8 + Math.abs(normStress) * 14;
        const isTens = normStress > 0;
        const drawSimpleArrow = (ax1, ay1, ax2, ay2, col) => {
          ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.moveTo(ax1, ay1); ctx.lineTo(ax2, ay2); ctx.stroke();
          const ang = Math.atan2(ay2 - ay1, ax2 - ax1);
          ctx.beginPath();
          ctx.moveTo(ax2, ay2);
          ctx.lineTo(ax2 - 6 * Math.cos(ang - 0.5), ay2 - 6 * Math.sin(ang - 0.5));
          ctx.lineTo(ax2 - 6 * Math.cos(ang + 0.5), ay2 - 6 * Math.sin(ang + 0.5));
          ctx.closePath(); ctx.fill();
        };
        // Vertical (b axis) arrows
        if (isTens) {
          drawSimpleArrow(ucx + dx * 0.4, y0 + dy - 4, ucx + dx * 0.4, y0 + dy - 4 - sLen, "#007a78");
          drawSimpleArrow(ucx, y0 + cellH + 4, ucx, y0 + cellH + 4 + sLen, "#007a78");
          // Horizontal Poisson contraction (inward)
          drawSimpleArrow(x0 - 6 - sLen, ucy, x0 - 6, ucy, "#a36a00");
          drawSimpleArrow(x0 + cellW + dx + 6 + sLen, ucy + dy * 0.5, x0 + cellW + dx + 6, ucy + dy * 0.5, "#a36a00");
        } else {
          drawSimpleArrow(ucx + dx * 0.4, y0 + dy - 4 - sLen, ucx + dx * 0.4, y0 + dy - 4, "#a36a00");
          drawSimpleArrow(ucx, y0 + cellH + 4 + sLen, ucx, y0 + cellH + 4, "#a36a00");
          // Horizontal Poisson expansion (outward)
          drawSimpleArrow(x0 - 6, ucy, x0 - 6 - sLen, ucy, "#007a78");
          drawSimpleArrow(x0 + cellW + dx + 6, ucy + dy * 0.5, x0 + cellW + dx + 6 + sLen, ucy + dy * 0.5, "#007a78");
        }
      }

      // ─── BOTTOM: Continuous Strain Profile Bar ───
      const barX = 148, barY = 316, barW = 344, barH = 12;
      const sGrad = ctx.createLinearGradient(barX, 0, barX + barW, 0);
      sGrad.addColorStop(0.0, "#007a78");
      sGrad.addColorStop(0.5, dark ? "#475569" : "#e6e1d8");
      sGrad.addColorStop(1.0, "#a36a00");
      roundRectPath(ctx, barX, barY, barW, barH, 3);
      ctx.fillStyle = sGrad;
      ctx.fill();
      ctx.strokeStyle = dark ? "#64748b" : "#9c9688";
      ctx.lineWidth = 1;
      ctx.stroke();

      const markerX = barX + ((xn + 1) / 2) * barW;
      ctx.strokeStyle = dark ? "#f8fafc" : "#1f2421";
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(barX + barW / 2, barY - 3); ctx.lineTo(barX + barW / 2, barY + barH + 3); ctx.stroke();

      ctx.fillStyle = "#fdfcf7";
      ctx.strokeStyle = "#153a6b";
      ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.arc(markerX, barY + barH / 2, 6.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

      ctx.font = "600 9.5px Inter, sans-serif";
      ctx.fillStyle = "#007a78";
      ctx.textAlign = "right";
      ctx.fillText(isZh ? "外側拉應力 (+Δb)" : "Outer Tension (+Δb)", barX - 8, barY + 10);
      ctx.fillStyle = "#a36a00";
      ctx.textAlign = "left";
      ctx.fillText(isZh ? "內側壓應力 (−Δb)" : "Inner Compression (−Δb)", barX + barW + 8, barY + 10);
      ctx.textAlign = "center";
      ctx.font = "9.5px JetBrains Mono, monospace";
      ctx.fillStyle = dark ? "#94a3b8" : "#5a5f58";
      ctx.fillText(isZh ? "中性軸 (x = 0) · 虛框為未應變晶胞" : "Neutral Axis (x = 0 μm) · Dashed outline = unstrained cell", barX + barW / 2, barY + barH + 16);
      ctx.textAlign = "left";

      const zoneLabel = zone === "outer"
        ? (isZh ? "外側凸面（拉應力）" : "Outer Convex (Tension)")
        : (zone === "inner"
          ? (isZh ? "內側凹面（壓應力）" : "Inner Concave (Compression)")
          : (isZh ? "中性軸（應變 ≈ 0）" : "Neutral Axis (Strain ≈ 0)"));
      const zoneClass = zone === "outer" ? "stat-ok" : (zone === "inner" ? "stat-warn" : "");
      if (readout) {
        readout.innerHTML =
          `<div><strong>${isZh ? "掃描區域" : "Zone"}:</strong> <span class="${zoneClass}">${zoneLabel}</span></div>` +
          `<div><strong>${isZh ? "縱向應變 Δb/b" : "Longitudinal Δb/b"}:</strong> <span class="${zoneClass}">${epsB >= 0 ? "+" : ""}${epsB.toFixed(2)}%</span> &nbsp;|&nbsp; ` +
          `<strong>${isZh ? "橫向應變 Δa/a" : "Transverse Δa/a"}:</strong> ${epsA >= 0 ? "+" : ""}${epsA.toFixed(2)}%</div>` +
          `<div style="font-size:0.82rem;color:var(--text-muted);margin-top:0.2rem;"><strong>V/V₀:</strong> ${volRatio.toFixed(4)} &nbsp;|&nbsp; <strong>${isZh ? "光束" : "Beam"}:</strong> ⊗ ${isZh ? "垂直射入紙面" : "into page"}</div>`;
      }
    }

    function drawDAC(ctx) {
      const P = dacPEl ? parseFloat(dacPEl.value) : 0;
      if (dacPVal) dacPVal.textContent = `${P.toFixed(1)} GPa`;
      const lamRuby = 694.25 * Math.pow(1 + (P * 7.665) / 1904, 1 / 7.665);
      const volFrac = Math.pow(1 + P / 38, -0.32);
      const gap = 36 + 38 * volFrac;
      const cx = 225, cy = H * 0.5;

      ctx.fillStyle = "rgba(37, 75, 124, 0.16)";
      ctx.strokeStyle = "#153a6b"; ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(cx - 88, cy - gap - 70); ctx.lineTo(cx + 88, cy - gap - 70);
      ctx.lineTo(cx + 30, cy - gap); ctx.lineTo(cx - 30, cy - gap); ctx.closePath();
      ctx.fill(); ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(cx - 88, cy + gap + 70); ctx.lineTo(cx + 88, cy + gap + 70);
      ctx.lineTo(cx + 30, cy + gap); ctx.lineTo(cx - 30, cy + gap); ctx.closePath();
      ctx.fill(); ctx.stroke();

      ctx.fillStyle = cssVar("--text-muted");
      ctx.fillRect(cx - 104, cy - gap, 62, gap * 2);
      ctx.fillRect(cx + 42, cy - gap, 62, gap * 2);

      ctx.fillStyle = "rgba(0, 122, 120, 0.14)";
      ctx.fillRect(cx - 42, cy - gap, 84, gap * 2);
      const cSz = 16 + 18 * volFrac;
      ctx.fillStyle = "#a36a00";
      ctx.fillRect(cx - cSz / 2, cy - cSz / 2, cSz, cSz);
      ctx.beginPath(); ctx.arc(cx + 24, cy + 4, 6.5, 0, Math.PI * 2);
      ctx.fillStyle = "#be123c"; ctx.fill();

      ctx.strokeStyle = "#a36a00"; ctx.lineWidth = 2.2; ctx.setLineDash([5, 4]);
      ctx.beginPath(); ctx.moveTo(cx, 18); ctx.lineTo(cx, H - 18); ctx.stroke();
      ctx.setLineDash([]);

      const sx0 = 398, sxW = 200, baseY = 238;
      ctx.strokeStyle = cssVar("--border"); ctx.lineWidth = 1.2;
      ctx.strokeRect(sx0, 74, sxW, 190);
      ctx.fillStyle = cssVar("--text"); ctx.font = "600 11px Inter, sans-serif";
      ctx.fillText("Ruby R₁ Fluorescence Shift (nm)", sx0 + 18, 94);
      const lamToX = l => sx0 + 16 + ((l - 690) / 28) * (sxW - 32);
      ctx.strokeStyle = cssVar("--text-muted"); ctx.setLineDash([3, 3]); ctx.lineWidth = 1.4;
      ctx.beginPath();
      for (let i = 0; i <= 80; i++) {
        const l = 690 + (i / 80) * 28;
        const y = baseY - 96 * Math.exp(-Math.pow((l - 694.25) / 0.85, 2));
        if (i === 0) ctx.moveTo(lamToX(l), y); else ctx.lineTo(lamToX(l), y);
      }
      ctx.stroke(); ctx.setLineDash([]);
      ctx.strokeStyle = "#be123c"; ctx.lineWidth = 2.4;
      ctx.beginPath();
      for (let i = 0; i <= 80; i++) {
        const l = 690 + (i / 80) * 28;
        const y = baseY - 106 * Math.exp(-Math.pow((l - lamRuby) / 0.85, 2));
        if (i === 0) ctx.moveTo(lamToX(l), y); else ctx.lineTo(lamToX(l), y);
      }
      ctx.stroke();
      ctx.fillStyle = "#be123c"; ctx.font = "600 10.5px JetBrains Mono, monospace";
      ctx.fillText(`${lamRuby.toFixed(2)} nm`, sx0 + 62, 256);

      if (readout) {
        readout.innerHTML =
          `<div><strong>Pressure P:</strong> ${P.toFixed(1)} GPa &nbsp;|&nbsp; <strong>Ruby R₁:</strong> ${lamRuby.toFixed(2)} nm (Δλ = +${(lamRuby - 694.25).toFixed(2)} nm)</div>` +
          `<div><strong>Volume V/V₀:</strong> ${(volFrac * 100).toFixed(1)}% &nbsp;|&nbsp; Mao (1986): <code>(1904/7.665)[(λ/694.25)^7.665 − 1]</code></div>`;
      }
    }

    function drawPhoto(ctx) {
      const ledOn = photoLedEl ? photoLedEl.checked : true;
      const conv = photoConvEl ? parseFloat(photoConvEl.value) : 40;
      if (photoConvVal) photoConvVal.textContent = `${Math.round(conv)}%`;
      const cx = W * 0.5, cy = H * 0.5;

      if (ledOn) {
        ctx.fillStyle = `rgba(37, 75, 124, ${0.14 + 0.06 * Math.sin(state.phase * 4)})`;
        ctx.beginPath(); ctx.moveTo(60, 42); ctx.lineTo(cx + 80, cy - 20); ctx.lineTo(cx - 80, cy + 50); ctx.closePath(); ctx.fill();
        ctx.fillStyle = "#254b7c"; ctx.font = "600 11.5px Inter, sans-serif";
        ctx.fillText("UV / Visible Illumination ON", 34, 34);
      }

      const gridX = 185, gridY = 92;
      let excCount = 0;
      const total = 24;
      for (let r = 0; r < 4; r++) {
        for (let c = 0; c < 6; c++) {
          const idx = r * 6 + c;
          const isExc = ledOn && ((idx * 37) % 100) < conv;
          if (isExc) excCount++;
          const x = gridX + c * 54, y = gridY + r * 52;
          const tilt = isExc ? 0.65 + 0.04 * Math.sin(state.phase * 3 + idx) : 0;
          ctx.save();
          ctx.translate(x, y); ctx.rotate(tilt);
          ctx.strokeStyle = isExc ? "#a36a00" : "#153a6b";
          ctx.fillStyle = isExc ? "#a36a00" : "#153a6b";
          ctx.lineWidth = 2.8;
          ctx.beginPath(); ctx.moveTo(-14, 0); ctx.lineTo(14, 0); ctx.stroke();
          ctx.beginPath(); ctx.arc(-14, 0, 4.8, 0, Math.PI * 2); ctx.fill();
          ctx.beginPath(); ctx.arc(14, 0, 4.8, 0, Math.PI * 2); ctx.fill();
          ctx.restore();
        }
      }
      ctx.fillStyle = cssVar("--text"); ctx.font = "600 11px JetBrains Mono, monospace";
      ctx.textAlign = "center";
      ctx.fillText("Photodifference map: Δρ = F_light − F_dark", W / 2, H - 22);
      ctx.textAlign = "left";

      if (readout) {
        readout.innerHTML =
          `<div><strong>Illumination:</strong> ${ledOn ? '<span class="stat-ok">ON</span>' : '<span class="stat-warn">OFF (Dark)</span>'} &nbsp;|&nbsp; <strong>Excited Population:</strong> ${ledOn ? Math.round((excCount / total) * 100) : 0}%</div>` +
          `<div>Difference Fourier peaks (<code>F_light − F_dark</code>) reveal metastable linkage isomers or spin-crossover states.</div>`;
      }
    }

    function drawPump(ctx) {
      const dtIdx = pumpDtEl ? parseFloat(pumpDtEl.value) : 25;
      const dtLabel = dtIdx < 20 ? `${(dtIdx * 10 + 10)} fs` : (dtIdx < 50 ? `${((dtIdx - 19) * 0.5).toFixed(1)} ps` : (dtIdx < 80 ? `${((dtIdx - 49) * 10)} ns` : `${((dtIdx - 79) * 0.5).toFixed(1)} ms`));
      if (pumpDtVal) pumpDtVal.textContent = dtLabel;

      const tLineY = 92;
      ctx.strokeStyle = cssVar("--border"); ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(46, tLineY); ctx.lineTo(W - 46, tLineY); ctx.stroke();

      const pumpX = 110;
      ctx.fillStyle = "#007a78";
      ctx.fillRect(pumpX - 4, tLineY - 42, 8, 42);
      ctx.font = "600 11px Inter, sans-serif"; ctx.fillText("Laser Pump (t = 0)", pumpX - 40, tLineY - 50);

      const probeX = 148 + (dtIdx / 100) * 380;
      ctx.fillStyle = "#153a6b";
      ctx.fillRect(probeX - 4, tLineY - 38, 8, 38);
      ctx.fillText(`X-ray Probe (Δt = ${dtLabel})`, Math.min(W - 180, probeX - 52), tLineY + 24);

      const rx = W * 0.5, ry = 232;
      const progress = Math.sin((dtIdx / 100) * Math.PI * 0.9);
      const bondLen = 38 + 48 * progress;
      const angle = 0.65 * progress;
      ctx.strokeStyle = "#a36a00"; ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(rx - bondLen * Math.cos(angle), ry - bondLen * Math.sin(angle));
      ctx.lineTo(rx + bondLen * Math.cos(angle), ry + bondLen * Math.sin(angle));
      ctx.stroke();
      ctx.beginPath(); ctx.arc(rx - bondLen * Math.cos(angle), ry - bondLen * Math.sin(angle), 16, 0, Math.PI * 2);
      ctx.fillStyle = "#153a6b"; ctx.fill();
      ctx.beginPath(); ctx.arc(rx + bondLen * Math.cos(angle), ry + bondLen * Math.sin(angle), 14, 0, Math.PI * 2);
      ctx.fillStyle = "#be123c"; ctx.fill();

      ctx.fillStyle = cssVar("--text-muted"); ctx.font = "600 11px JetBrains Mono, monospace";
      ctx.textAlign = "center";
      ctx.fillText("Time-Resolved Difference Map Δρ(r, Δt)", W / 2, 322);
      ctx.textAlign = "left";

      if (readout) {
        readout.innerHTML =
          `<div><strong>Time Delay Δt:</strong> <code>${dtLabel}</code> &nbsp;|&nbsp; <strong>State:</strong> ${dtIdx < 20 ? "Ultrafast bond stretch" : (dtIdx < 65 ? "Intermediate geometry" : "Relaxed / product state")}</div>` +
          `<div>Sequential sampling across delay intervals reconstructs real-time structural dynamics.</div>`;
      }
    }

    function drawSerial(ctx) {
      const rate = serRateEl ? parseFloat(serRateEl.value) : 25;
      if (serRateVal) serRateVal.textContent = `${Math.round(rate)}%`;

      const jetX = 210, beamY = H * 0.5;
      ctx.fillStyle = "rgba(0, 122, 120, 0.18)";
      ctx.fillRect(jetX - 9, 24, 18, H - 48);

      const flash = Math.sin(state.phase * 7) > 0.65;
      ctx.strokeStyle = flash ? "#a36a00" : "rgba(163, 106, 0, 0.32)";
      ctx.lineWidth = flash ? 4.5 : 2;
      ctx.beginPath(); ctx.moveTo(30, beamY); ctx.lineTo(445, beamY); ctx.stroke();
      ctx.fillStyle = "#a36a00"; ctx.font = "600 11px Inter, sans-serif";
      ctx.fillText("Pulsed X-ray Beam (XFEL / SSX)", 32, beamY - 12);

      state.serialDrops.forEach(d => {
        if (state.playing) d.y += 2.2;
        if (d.y > H - 28) {
          d.y = 26;
          d.hit = Math.random() * 100 < rate;
        }
        const nearBeam = Math.abs(d.y - beamY) < 10 && flash;
        if (nearBeam && d.hit && state.playing) state.serialFrames++;
        ctx.beginPath(); ctx.arc(jetX, d.y, d.hit ? 5.2 : 3.2, 0, Math.PI * 2);
        ctx.fillStyle = d.hit ? (nearBeam ? "#be123c" : "#007a78") : "rgba(148,163,184,0.5)";
        ctx.fill();
      });

      const dx = 452, dy = 86, dw = 152, dh = 188;
      ctx.fillStyle = "#0f172a"; ctx.fillRect(dx, dy, dw, dh);
      ctx.strokeStyle = cssVar("--border"); ctx.lineWidth = 1.6; ctx.strokeRect(dx, dy, dw, dh);
      const nSpots = Math.min(34, 8 + (state.serialFrames % 22));
      for (let i = 0; i < nSpots; i++) {
        const ang = (i * 2.399) + (state.serialFrames * 0.4);
        const rr = 10 + ((i * 21) % 58);
        const sx = dx + dw / 2 + rr * Math.cos(ang);
        const sy = dy + dh / 2 + rr * Math.sin(ang);
        if (sx > dx + 6 && sx < dx + dw - 6 && sy > dy + 6 && sy < dy + dh - 6) {
          ctx.beginPath(); ctx.arc(sx, sy, 2.3, 0, Math.PI * 2);
          ctx.fillStyle = "#60a5fa"; ctx.fill();
        }
      }
      ctx.fillStyle = cssVar("--text"); ctx.font = "600 11px Inter, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("Still Snapshots", dx + dw / 2, dy - 10);
      ctx.textAlign = "left";

      const comp = Math.min(100, (state.serialFrames / 80) * 100);
      if (readout) {
        readout.innerHTML =
          `<div><strong>Indexed Still Frames:</strong> ${state.serialFrames} &nbsp;|&nbsp; <strong>Merged Completeness:</strong> <span class="${comp >= 95 ? "stat-ok" : "stat-warn"}">${comp.toFixed(1)}%</span></div>` +
          `<div>Random-orientation microcrystals are diffracted before destruction on each pulse.</div>`;
      }
    }

    function draw() {
      const ctx = setupHiDPI(canvas, W, H);
      ctx.clearRect(0, 0, W, H);
      if (state.mode === "mapping") drawMapping(ctx);
      else if (state.mode === "dac") drawDAC(ctx);
      else if (state.mode === "photo") drawPhoto(ctx);
      else if (state.mode === "pump") drawPump(ctx);
      else drawSerial(ctx);
    }

    tabs.forEach(tab => {
      tab.addEventListener("click", () => {
        state.mode = tab.dataset.frMode;
        tabs.forEach(b => b.classList.toggle("active", b === tab));
        Object.entries(panelMap).forEach(([k, el]) => { if (el) el.hidden = k !== state.mode; });
        updateLegend();
        draw();
      });
    });
    if (serResetBtn) serResetBtn.addEventListener("click", () => { state.serialFrames = 0; draw(); });
    [posEl, bendEl, dacPEl, photoLedEl, photoConvEl, pumpDtEl, serRateEl].forEach(el => el && el.addEventListener("input", draw));
    if (animBtn) animBtn.addEventListener("click", () => { state.playing = !state.playing; });

    function tick() {
      if (state.playing) {
        state.phase += 0.025;
        if (state.mode === "mapping" && posEl) {
          let v = parseFloat(posEl.value) + 0.65 * state.mapDir;
          if (v >= 100) { v = 100; state.mapDir = -1; }
          if (v <= -100) { v = -100; state.mapDir = 1; }
          posEl.value = v.toFixed(1);
        }
        draw();
      }
      requestAnimationFrame(tick);
    }
    updateLegend();
    draw();
    tick();
    return { refreshLang: () => { updateLegend(); draw(); }, redraw: draw };
  }

  /* ------------------------------------------------------------------------
     LAB 2.4: Beginner's Instrument Visual Guide (Sources, Goniometers, Detectors, Mounting)
     ------------------------------------------------------------------------ */
  function initInstrumentsLab() {
    const canvas = document.getElementById("canvas-instruments");
    if (!canvas) return;
    const W = 760, H = 330;
    const tabs = document.querySelectorAll("[data-inst-mode]");
    const animBtn = document.getElementById("inst-anim-btn");
    const readout = document.getElementById("inst-readout");
    const state = { mode: "sources", playing: true, phase: 0 };

    function drawSources(ctx) {
      // Log10 peak brilliance comparison (photons / s / mm² / mrad² / 0.1% BW)
      const items = [
        { name: "Sealed Tube", sub: "Cu/Mo fixed", exp: 8, col: "#64748b" },
        { name: "Rotating Anode", sub: "5–10× tube", exp: 10, col: "#007a78" },
        { name: "Metal-Jet", sub: "Ga/In/Sn jet", exp: 12, col: "#0e7490" },
        { name: "3rd-Gen Ring", sub: "Undulator (APS)", exp: 20, col: "#254b7c" },
        { name: "4th-Gen Ring", sub: "MBA Undulator", exp: 22, col: "#153a6b" },
        { name: "XFEL (Peak)", sub: "fs SASE pulse", exp: 33, col: "#a36a00" }
      ];
      const padL = 68, padR = 26, padT = 46, padB = 64;
      const plotW = W - padL - padR, plotH = H - padT - padB;
      const maxExp = 36;

      ctx.fillStyle = cssVar("--text");
      ctx.font = "bold 12.5px Inter, sans-serif";
      ctx.fillText("Spectral Peak Brilliance (Log₁₀: photons / s / mm² / mrad² / 0.1% BW)", padL, 24);

      // Horizontal log grid lines
      ctx.font = "11px JetBrains Mono, monospace";
      [0, 10, 20, 30].forEach(val => {
        const y = padT + plotH * (1 - val / maxExp);
        ctx.strokeStyle = cssVar("--border");
        ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(padL, y); ctx.lineTo(W - padR, y); ctx.stroke();
        ctx.fillStyle = cssVar("--text-muted");
        ctx.fillText(`10^${val}`, 16, y + 4);
      });

      const slot = plotW / items.length;
      items.forEach((it, i) => {
        const bx = padL + i * slot + slot * 0.18;
        const bw = slot * 0.64;
        const pulse = 1 + 0.012 * Math.sin(state.phase * 2.5 + i);
        const bh = Math.min(plotH, (it.exp / maxExp) * plotH * pulse);
        const by = padT + plotH - bh;

        ctx.fillStyle = it.col;
        ctx.beginPath();
        ctx.roundRect(bx, by, bw, bh, [4, 4, 0, 0]);
        ctx.fill();

        // Subtle beam shimmer line inside bar
        const sy = by + ((state.phase * 44 + i * 37) % Math.max(12, bh));
        ctx.fillStyle = "rgba(255,255,255,0.38)";
        ctx.beginPath(); ctx.arc(bx + bw / 2, sy, 3.5, 0, Math.PI * 2); ctx.fill();

        ctx.fillStyle = cssVar("--text");
        ctx.font = "bold 11px JetBrains Mono, monospace";
        ctx.textAlign = "center";
        ctx.fillText(`~10^${it.exp}`, bx + bw / 2, by - 8);
        ctx.font = "bold 11.2px Inter, sans-serif";
        ctx.fillText(it.name, bx + bw / 2, padT + plotH + 20);
        ctx.fillStyle = cssVar("--text-muted");
        ctx.font = "9.8px Inter, sans-serif";
        ctx.fillText(it.sub, bx + bw / 2, padT + plotH + 36);
        ctx.textAlign = "left";
      });
    }

    function drawGoniometers(ctx) {
      const panels = [
        { x: 130, title: "Eulerian Cradle (4-Circle)", desc: "Full χ ring · may shadow detector" },
        { x: 380, title: "Kappa (κ ≈ 50°) Arm", desc: "Open space for detector & cryo" },
        { x: 630, title: "Single-Axis (φ/ω) Spindle", desc: "Synchrotron microbeam stability" }
      ];
      const cy = 158;
      const ang = state.phase * 0.9;

      panels.forEach((p, idx) => {
        ctx.strokeStyle = cssVar("--border");
        ctx.lineWidth = 1.2;
        ctx.strokeRect(p.x - 115, 36, 230, 238);

        // Beam arrow from left
        ctx.strokeStyle = "#f59e0b";
        ctx.lineWidth = 2;
        ctx.setLineDash([4, 3]);
        ctx.beginPath(); ctx.moveTo(p.x - 95, cy); ctx.lineTo(p.x + 95, cy); ctx.stroke();
        ctx.setLineDash([]);

        if (idx === 0) {
          // Big vertical χ circle
          ctx.strokeStyle = "#2563eb";
          ctx.lineWidth = 5;
          ctx.beginPath(); ctx.arc(p.x, cy, 62, 0, Math.PI * 2); ctx.stroke();
          // Moving φ spindle on χ ring
          const phiAng = Math.sin(ang) * 0.9;
          const sx = p.x + Math.sin(phiAng) * 58, sy = cy + Math.cos(phiAng) * 58;
          ctx.strokeStyle = "#0f766e"; ctx.lineWidth = 3.5;
          ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(p.x, cy); ctx.stroke();
          ctx.fillStyle = "#e11d48"; ctx.font = "bold 11px JetBrains Mono, monospace";
          ctx.fillText("χ", p.x + 66, cy - 36);
          ctx.fillStyle = "#0f766e"; ctx.fillText("φ", sx + 6, sy);
        } else if (idx === 1) {
          // Base ω arm + 50° angled κ arm + open right side for detector!
          ctx.strokeStyle = "#0f766e"; ctx.lineWidth = 5;
          ctx.beginPath(); ctx.moveTo(p.x - 52, cy + 72); ctx.lineTo(p.x - 52, cy + 28); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(p.x - 52, cy + 28); ctx.lineTo(p.x - 10, cy + 16 + Math.sin(ang) * 14); ctx.stroke();
          ctx.strokeStyle = "#2563eb"; ctx.lineWidth = 3.5;
          ctx.beginPath(); ctx.moveTo(p.x - 10, cy + 16 + Math.sin(ang) * 14); ctx.lineTo(p.x, cy); ctx.stroke();
          // Close flat detector on right
          ctx.fillStyle = "#334155"; ctx.fillRect(p.x + 58, cy - 52, 12, 104);
          ctx.fillStyle = cssVar("--text-muted"); ctx.font = "10px Inter, sans-serif";
          ctx.fillText("κ≈50°", p.x - 52, cy + 88);
          ctx.fillText("Detector", p.x + 48, cy - 58);
        } else {
          // Single-axis horizontal precision spindle + close shutterless HPC detector
          ctx.fillStyle = "#475569"; ctx.fillRect(p.x - 90, cy - 10, 38, 20);
          ctx.strokeStyle = "#2563eb"; ctx.lineWidth = 3.5;
          ctx.beginPath(); ctx.moveTo(p.x - 52, cy); ctx.lineTo(p.x, cy); ctx.stroke();
          // Rotation arc
          ctx.strokeStyle = "#059669"; ctx.lineWidth = 1.8;
          ctx.beginPath(); ctx.arc(p.x - 28, cy, 14, ang, ang + Math.PI * 1.4); ctx.stroke();
          // Very close detector
          ctx.fillStyle = "#1e293b"; ctx.fillRect(p.x + 48, cy - 58, 14, 116);
          ctx.fillStyle = "#059669"; ctx.font = "bold 11px JetBrains Mono, monospace";
          ctx.fillText("ω/φ", p.x - 42, cy - 22);
          ctx.fillStyle = cssVar("--text-muted"); ctx.font = "10px Inter, sans-serif";
          ctx.fillText("Close HPC", p.x + 36, cy - 64);
        }

        // Crystal at exact center
        ctx.save();
        ctx.translate(p.x, cy); ctx.rotate(ang);
        ctx.fillStyle = "#f59e0b"; ctx.fillRect(-6, -6, 12, 12);
        ctx.strokeStyle = "#92400e"; ctx.lineWidth = 1.2; ctx.strokeRect(-6, -6, 12, 12);
        ctx.restore();

        ctx.textAlign = "center";
        ctx.fillStyle = cssVar("--text"); ctx.font = "bold 12px Inter, sans-serif";
        ctx.fillText(p.title, p.x, 294);
        ctx.fillStyle = cssVar("--text-muted"); ctx.font = "10.5px Inter, sans-serif";
        ctx.fillText(p.desc, p.x, 312);
        ctx.textAlign = "left";
      });
    }

    function drawDetectors(ctx) {
      const stages = [
        { x: 102, title: "Point Counter", sub: "1 spot at a time (weeks)", col: "#64748b" },
        { x: 288, title: "Film / Image Plate", sub: "2D · slow readout", col: "#0284c7" },
        { x: 474, title: "Hybrid-Pixel (HPC)", sub: "Pilatus/Eiger · 0 noise", col: "#059669" },
        { x: 660, title: "JUNGFRAU (PSI)", sub: "3-stage auto gain · 10⁴ ph", col: "#e11d48" }
      ];
      stages.forEach((s, idx) => {
        ctx.strokeStyle = cssVar("--border");
        ctx.strokeRect(s.x - 84, 34, 168, 224);
        const cy = 140;

        if (idx === 0) {
          // Single moving pinhole detector
          const dy = Math.sin(state.phase * 2.2) * 34;
          ctx.fillStyle = "#64748b"; ctx.fillRect(s.x - 16, cy - 16 + dy, 32, 32);
          ctx.strokeStyle = "#f59e0b"; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.moveTo(s.x - 70, cy + dy); ctx.lineTo(s.x - 16, cy + dy); ctx.stroke();
          ctx.fillStyle = "#fff"; ctx.font = "bold 10px JetBrains Mono, monospace";
          ctx.textAlign = "center"; ctx.fillText("1 px", s.x, cy + 4 + dy);
        } else if (idx === 1) {
          // Gray 2D frame with diffuse rings
          ctx.fillStyle = "#1e293b"; ctx.fillRect(s.x - 52, cy - 52, 104, 104);
          for (let r = 14; r <= 42; r += 14) {
            ctx.strokeStyle = "rgba(148,163,184,0.45)";
            ctx.beginPath(); ctx.arc(s.x, cy, r, 0, Math.PI * 2); ctx.stroke();
          }
          // Scanner bar sweeping across
          const scanX = s.x - 50 + ((state.phase * 26) % 98);
          ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 2.5;
          ctx.beginPath(); ctx.moveTo(scanX, cy - 52); ctx.lineTo(scanX, cy + 52); ctx.stroke();
        } else if (idx === 2) {
          // Crisp pixelated photon-counting grid
          const gx = s.x - 48, gy = cy - 48, sz = 16;
          for (let r = 0; r < 6; r++) {
            for (let c = 0; c < 6; c++) {
              const hot = ((r * 7 + c * 11 + Math.floor(state.phase * 2)) % 9) === 0;
              ctx.fillStyle = hot ? "#10b981" : "#0f172a";
              ctx.fillRect(gx + c * sz + 1, gy + r * sz + 1, sz - 2, sz - 2);
            }
          }
          ctx.fillStyle = "#059669"; ctx.font = "bold 10px JetBrains Mono, monospace";
          ctx.textAlign = "center"; ctx.fillText("Readout Noise = 0", s.x, cy + 68);
        } else {
          // JUNGFRAU 3-stage dynamic gain bars per pixel intensity
          const lv = (Math.sin(state.phase * 2.0) * 0.5 + 0.5);
          const stageName = lv < 0.35 ? "G0: High Gain (1 ph)" : (lv < 0.72 ? "G1: Mid Gain" : "G2: Low Gain (10⁴ ph)");
          const col = lv < 0.35 ? "#10b981" : (lv < 0.72 ? "#f59e0b" : "#e11d48");
          ctx.fillStyle = "#0f172a"; ctx.fillRect(s.x - 54, cy - 44, 108, 72);
          ctx.fillStyle = col;
          const bw = Math.max(8, lv * 96);
          ctx.fillRect(s.x - 48, cy - 26, bw, 36);
          ctx.fillStyle = col; ctx.font = "bold 10px JetBrains Mono, monospace";
          ctx.textAlign = "center"; ctx.fillText(stageName, s.x, cy + 50);
          ctx.fillStyle = "#94a3b8"; ctx.font = "9.5px Inter, sans-serif";
          ctx.fillText("No Saturation!", s.x, cy + 68);
        }

        ctx.textAlign = "center";
        ctx.fillStyle = s.col; ctx.font = "bold 12px Inter, sans-serif";
        ctx.fillText(s.title, s.x, 282);
        ctx.fillStyle = cssVar("--text-muted"); ctx.font = "10.5px Inter, sans-serif";
        ctx.fillText(s.sub, s.x, 300);
        ctx.textAlign = "left";
      });
    }

    function drawMounting(ctx) {
      const mounts = [
        { x: 102, title: "Glass Fiber", sub: "Room temp · glue" },
        { x: 288, title: "Lindemann Capillary", sub: "Air-sensitive / PXRD" },
        { x: 474, title: "100 K Cryo-Loop", sub: "Modern standard" },
        { x: 660, title: "Diamond Anvil (DAC)", sub: "High pressure (GPa)" }
      ];
      mounts.forEach((m, idx) => {
        ctx.strokeStyle = cssVar("--border");
        ctx.strokeRect(m.x - 84, 34, 168, 224);
        const cy = 152;
        if (idx === 0) {
          ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 3;
          ctx.beginPath(); ctx.moveTo(m.x, cy + 80); ctx.lineTo(m.x, cy - 2); ctx.stroke();
          ctx.fillStyle = "rgba(16,185,129,0.5)"; ctx.beginPath(); ctx.arc(m.x, cy - 4, 8, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = "#2563eb"; ctx.fillRect(m.x - 10, cy - 18, 20, 14);
        } else if (idx === 1) {
          ctx.fillStyle = "rgba(56,189,248,0.16)";
          ctx.strokeStyle = "#0284c7"; ctx.lineWidth = 2;
          ctx.fillRect(m.x - 12, cy - 58, 24, 128);
          ctx.strokeRect(m.x - 12, cy - 58, 24, 128);
          ctx.fillStyle = "#d97706"; ctx.fillRect(m.x - 7, cy - 8, 14, 16);
        } else if (idx === 2) {
          // Cryo nitrogen stream cone from top
          ctx.fillStyle = `rgba(56,189,248,${0.18 + 0.08 * Math.sin(state.phase * 4)})`;
          ctx.beginPath(); ctx.moveTo(m.x - 16, 48); ctx.lineTo(m.x + 16, 48); ctx.lineTo(m.x + 28, cy + 16); ctx.lineTo(m.x - 28, cy + 16); ctx.closePath(); ctx.fill();
          ctx.fillStyle = "#0284c7"; ctx.font = "bold 10px JetBrains Mono, monospace";
          ctx.textAlign = "center"; ctx.fillText("100 K N₂", m.x, 62);
          // Pin & nylon loop
          ctx.strokeStyle = "#475569"; ctx.lineWidth = 3;
          ctx.beginPath(); ctx.moveTo(m.x, cy + 82); ctx.lineTo(m.x, cy + 18); ctx.stroke();
          ctx.strokeStyle = "#0f766e"; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.ellipse(m.x, cy - 2, 16, 22, 0, 0, Math.PI * 2); ctx.stroke();
          ctx.fillStyle = "#d97706"; ctx.fillRect(m.x - 7, cy - 9, 14, 14);
        } else {
          // Mini DAC squeezing crystal
          const sq = 4 * Math.sin(state.phase * 1.8);
          ctx.fillStyle = "rgba(14,165,233,0.28)"; ctx.strokeStyle = "#0284c7"; ctx.lineWidth = 1.8;
          ctx.beginPath(); ctx.moveTo(m.x - 42, cy - 52 + sq); ctx.lineTo(m.x + 42, cy - 52 + sq); ctx.lineTo(m.x + 16, cy - 16 + sq); ctx.lineTo(m.x - 16, cy - 16 + sq); ctx.closePath(); ctx.fill(); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(m.x - 42, cy + 52 - sq); ctx.lineTo(m.x + 42, cy + 52 - sq); ctx.lineTo(m.x + 16, cy + 16 - sq); ctx.lineTo(m.x - 16, cy + 16 - sq); ctx.closePath(); ctx.fill(); ctx.stroke();
          ctx.fillStyle = "#64748b";
          ctx.fillRect(m.x - 48, cy - 16 + sq, 28, 32 - 2 * sq);
          ctx.fillRect(m.x + 20, cy - 16 + sq, 28, 32 - 2 * sq);
          ctx.fillStyle = "#d97706"; ctx.fillRect(m.x - 8, cy - 8 + sq * 0.5, 16, 16 - sq);
          ctx.fillStyle = "#e11d48"; ctx.beginPath(); ctx.arc(m.x + 12, cy, 4, 0, Math.PI * 2); ctx.fill();
        }
        ctx.textAlign = "center";
        ctx.fillStyle = cssVar("--text"); ctx.font = "bold 12px Inter, sans-serif";
        ctx.fillText(m.title, m.x, 282);
        ctx.fillStyle = cssVar("--text-muted"); ctx.font = "10.5px Inter, sans-serif";
        ctx.fillText(m.sub, m.x, 300);
        ctx.textAlign = "left";
      });
    }

    function draw() {
      const ctx = setupHiDPI(canvas, W, H);
      ctx.clearRect(0, 0, W, H);
      if (state.mode === "sources") drawSources(ctx);
      else if (state.mode === "goniometers") drawGoniometers(ctx);
      else if (state.mode === "detectors") drawDetectors(ctx);
      else drawMounting(ctx);
      if (readout) readout.innerHTML = t("instNote_" + state.mode, "");
    }

    tabs.forEach(tab => {
      tab.addEventListener("click", () => {
        state.mode = tab.dataset.instMode;
        tabs.forEach(b => b.classList.toggle("active", b === tab));
        draw();
      });
    });
    if (animBtn) animBtn.addEventListener("click", () => { state.playing = !state.playing; });

    function tick() {
      if (state.playing) { state.phase += 0.025; draw(); }
      requestAnimationFrame(tick);
    }
    draw();
    tick();
    return { refreshLang: draw, redraw: draw };
  }

  /* ------------------------------------------------------------------------
     LAB 3.2B: Real 64x64 2D FFT & Cross-Phasing Lab (inspired by Kevin Cowtan)
     ------------------------------------------------------------------------ */
  function initFft2dLab() {
    const cA = document.getElementById("fft-orig-a");
    const cB = document.getElementById("fft-orig-b");
    const cSpec = document.getElementById("fft-spec");
    const cRecon = document.getElementById("fft-recon");
    if (!cA || !cB || !cSpec || !cRecon) return;

    const N = 64;
    const tabs = document.querySelectorAll("[data-fft-mode]");
    const resEl = document.getElementById("ctrl-fft-res");
    const resVal = document.getElementById("val-fft-res");
    const animBtn = document.getElementById("fft2d-anim-btn");
    const readout = document.getElementById("fft2d-readout");
    const state = { mode: "trueA", sweeping: false, sweepDir: -1 };

    // Radix-2 Cooley-Tukey 1D FFT (in-place)
    function fft1d(re, im, invert) {
      const n = re.length;
      for (let i = 1, j = 0; i < n; i++) {
        let bit = n >> 1;
        for (; j & bit; bit >>= 1) j ^= bit;
        j ^= bit;
        if (i < j) {
          let tmp = re[i]; re[i] = re[j]; re[j] = tmp;
          tmp = im[i]; im[i] = im[j]; im[j] = tmp;
        }
      }
      for (let len = 2; len <= n; len <<= 1) {
        const ang = (2 * Math.PI / len) * (invert ? 1 : -1);
        const wRe = Math.cos(ang), wIm = Math.sin(ang);
        for (let i = 0; i < n; i += len) {
          let cRe = 1, cIm = 0;
          for (let k = 0; k < len / 2; k++) {
            const uRe = re[i + k], uIm = im[i + k];
            const vRe = re[i + k + len / 2] * cRe - im[i + k + len / 2] * cIm;
            const vIm = re[i + k + len / 2] * cIm + im[i + k + len / 2] * cRe;
            re[i + k] = uRe + vRe; im[i + k] = uIm + vIm;
            re[i + k + len / 2] = uRe - vRe; im[i + k + len / 2] = uIm - vIm;
            const nRe = cRe * wRe - cIm * wIm;
            cIm = cRe * wIm + cIm * wRe; cRe = nRe;
          }
        }
      }
      if (invert) {
        for (let i = 0; i < n; i++) { re[i] /= n; im[i] /= n; }
      }
    }

    function fft2d(re, im, invert) {
      const rowR = new Float64Array(N), rowI = new Float64Array(N);
      for (let y = 0; y < N; y++) {
        const off = y * N;
        for (let x = 0; x < N; x++) { rowR[x] = re[off + x]; rowI[x] = im[off + x]; }
        fft1d(rowR, rowI, invert);
        for (let x = 0; x < N; x++) { re[off + x] = rowR[x]; im[off + x] = rowI[x]; }
      }
      const colR = new Float64Array(N), colI = new Float64Array(N);
      for (let x = 0; x < N; x++) {
        for (let y = 0; y < N; y++) { colR[y] = re[y * N + x]; colI[y] = im[y * N + x]; }
        fft1d(colR, colI, invert);
        for (let y = 0; y < N; y++) { re[y * N + x] = colR[y]; im[y * N + x] = colI[y]; }
      }
    }

    function paintGray(canvas, data, isLogShift, cutoff) {
      const ctx = canvas.getContext("2d");
      const img = ctx.createImageData(N, N);
      let mn = Infinity, mx = -Infinity;
      const vals = new Float64Array(N * N);
      for (let y = 0; y < N; y++) {
        for (let x = 0; x < N; x++) {
          const sx = isLogShift ? (x + N / 2) % N : x;
          const sy = isLogShift ? (y + N / 2) % N : y;
          const v = isLogShift ? Math.log1p(Math.max(0, data[sy * N + sx])) : data[sy * N + sx];
          vals[y * N + x] = v;
          if (v < mn) mn = v;
          if (v > mx) mx = v;
        }
      }
      const rng = mx - mn || 1;
      for (let i = 0; i < N * N; i++) {
        const g = Math.max(0, Math.min(255, Math.round(((vals[i] - mn) / rng) * 255)));
        img.data[i * 4] = g; img.data[i * 4 + 1] = g; img.data[i * 4 + 2] = g; img.data[i * 4 + 3] = 255;
      }
      ctx.putImageData(img, 0, 0);
      if (isLogShift && cutoff < N / 2) {
        ctx.strokeStyle = "#f59e0b";
        ctx.lineWidth = 1;
        ctx.strokeRect(N / 2 - cutoff, N / 2 - cutoff, cutoff * 2, cutoff * 2);
      }
    }

    // Build two unmistakable asymmetric 2D objects (A: Ring + offset dot, B: Asymmetric Cross/Key)
    const objA = new Float64Array(N * N);
    const objB = new Float64Array(N * N);
    for (let y = 0; y < N; y++) {
      for (let x = 0; x < N; x++) {
        const dx = x - 30, dy = y - 32;
        const r = Math.hypot(dx, dy);
        if (r > 11 && r < 18) objA[y * N + x] = 0.85;
        if (Math.hypot(x - 42, y - 20) < 6) objA[y * N + x] = 1.0;
        if (Math.hypot(x - 22, y - 42) < 4) objA[y * N + x] = 0.7;

        // Object B: bold asymmetric L/F shape
        if (x >= 16 && x <= 24 && y >= 12 && y <= 52) objB[y * N + x] = 1.0;
        if (x >= 16 && x <= 48 && y >= 12 && y <= 20) objB[y * N + x] = 1.0;
        if (x >= 16 && x <= 40 && y >= 28 && y <= 36) objB[y * N + x] = 0.9;
        if (Math.hypot(x - 46, y - 46) < 6) objB[y * N + x] = 0.8;
      }
    }

    const fAr = objA.slice(), fAi = new Float64Array(N * N);
    const fBr = objB.slice(), fBi = new Float64Array(N * N);
    fft2d(fAr, fAi, false);
    fft2d(fBr, fBi, false);

    paintGray(cA, objA, false, 32);
    paintGray(cB, objB, false, 32);

    function draw() {
      const cut = resEl ? parseInt(resEl.value, 10) : 32;
      if (resVal) resVal.textContent = `${cut} / 32`;

      const mR = new Float64Array(N * N), mI = new Float64Array(N * N);
      const spec = new Float64Array(N * N);
      for (let y = 0; y < N; y++) {
        const ky = y <= N / 2 ? y : y - N;
        for (let x = 0; x < N; x++) {
          const kx = x <= N / 2 ? x : x - N;
          const idx = y * N + x;
          const inside = Math.abs(kx) <= cut && Math.abs(ky) <= cut;
          if (!inside) continue;

          const ampA = Math.hypot(fAr[idx], fAi[idx]);
          const phiA = Math.atan2(fAi[idx], fAr[idx]);
          const ampB = Math.hypot(fBr[idx], fBi[idx]);
          const phiB = Math.atan2(fBi[idx], fBr[idx]);

          let amp = ampA, phi = phiA;
          if (state.mode === "trueB") { amp = ampB; phi = phiB; }
          else if (state.mode === "mixAB") { amp = ampA; phi = phiB; }
          else if (state.mode === "mixBA") { amp = ampB; phi = phiA; }
          else if (state.mode === "zeroPhi") { amp = ampA; phi = 0; }

          spec[idx] = amp;
          mR[idx] = amp * Math.cos(phi);
          mI[idx] = amp * Math.sin(phi);
        }
      }
      paintGray(cSpec, spec, true, cut);
      fft2d(mR, mI, true);
      paintGray(cRecon, mR, false, cut);

      if (readout) readout.innerHTML = t("fftNote_" + state.mode, "");
    }

    tabs.forEach(tab => {
      tab.addEventListener("click", () => {
        state.mode = tab.dataset.fftMode;
        tabs.forEach(b => b.classList.toggle("active", b === tab));
        draw();
      });
    });
    if (resEl) resEl.addEventListener("input", draw);
    if (animBtn) {
      animBtn.addEventListener("click", () => {
        state.sweeping = !state.sweeping;
        animBtn.classList.toggle("btn-primary", state.sweeping);
      });
    }

    let frame = 0;
    function tick() {
      frame++;
      if (state.sweeping && resEl && frame % 4 === 0) {
        let v = parseInt(resEl.value, 10) + state.sweepDir;
        if (v <= 2) { v = 2; state.sweepDir = 1; }
        if (v >= 32) { v = 32; state.sweepDir = -1; }
        resEl.value = v;
        draw();
      }
      requestAnimationFrame(tick);
    }

    draw();
    tick();
    return { refreshLang: draw, redraw: draw };
  }

  /* ------------------------------------------------------------------------
     LAB 3.3: Animated Guide — Phase Problem & Modern Phasing Methods
     ------------------------------------------------------------------------ */
  function initPhasingLab() {
    const canvas = document.getElementById("canvas-phasing");
    if (!canvas) return;
    const W = 760, H = 330;
    const tabs = document.querySelectorAll("[data-ph-mode]");
    const animBtn = document.getElementById("ph-anim-btn");
    const readout = document.getElementById("ph-readout");
    const state = { mode: "problem", playing: true, phase: 0 };

    function box(ctx, x, y, w, h, title, sub, strokeCol) {
      ctx.fillStyle = cssVar("--surface-alt");
      ctx.strokeStyle = strokeCol || cssVar("--border");
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.roundRect(x, y, w, h, 10); ctx.fill(); ctx.stroke();
      ctx.fillStyle = cssVar("--text");
      ctx.font = "bold 12px Inter, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(title, x + w / 2, y + h / 2 - (sub ? 6 : -4));
      if (sub) {
        ctx.fillStyle = cssVar("--text-muted");
        ctx.font = "10.5px JetBrains Mono, monospace";
        ctx.fillText(sub, x + w / 2, y + h / 2 + 13);
      }
      ctx.textAlign = "left";
    }

    function arrow(ctx, x1, y1, x2, y2, col) {
      ctx.strokeStyle = col || cssVar("--accent");
      ctx.fillStyle = col || cssVar("--accent");
      ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
      const ang = Math.atan2(y2 - y1, x2 - x1);
      ctx.beginPath();
      ctx.moveTo(x2, y2);
      ctx.lineTo(x2 - 9 * Math.cos(ang - 0.45), y2 - 9 * Math.sin(ang - 0.45));
      ctx.lineTo(x2 - 9 * Math.cos(ang + 0.45), y2 - 9 * Math.sin(ang + 0.45));
      ctx.closePath(); ctx.fill();
    }

    function drawProblem(ctx) {
      box(ctx, 30, 100, 150, 90, "Crystal Structure", "ρ(x,y,z)", "#2563eb");
      arrow(ctx, 184, 145, 250, 145, "#2563eb");
      box(ctx, 256, 85, 170, 120, "Diffracted Wave", "F(hkl) = |F| · e^(iφ)", "#0f766e");
      arrow(ctx, 430, 145, 496, 145, "#e11d48");
      box(ctx, 502, 85, 224, 120, "Detector Measures", "I ∝ |F|²  (φ LOST!)", "#e11d48");

      // Animated wave dropping phase arrow
      const ph = state.phase * 3;
      ctx.strokeStyle = "#0f766e"; ctx.lineWidth = 2.2;
      ctx.beginPath();
      for (let x = 0; x < 140; x += 2) {
        const y = 258 + 16 * Math.sin(x * 0.14 - ph);
        if (x === 0) ctx.moveTo(270 + x, y); else ctx.lineTo(270 + x, y);
      }
      ctx.stroke();
      ctx.fillStyle = "#e11d48"; ctx.font = "bold 12px Inter, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("10¹⁸ Hz oscillation → detector sees flat average |F|²", 614, 260);
      ctx.fillStyle = "#0f766e";
      ctx.fillText("Phase φ shifts wave peaks", 340, 294);
      ctx.textAlign = "left";
    }

    function drawDirect(ctx) {
      // Triplet invariant circle diagram
      const cx = 190, cy = 165, r = 82;
      ctx.strokeStyle = cssVar("--border"); ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
      const a1 = state.phase * 0.6;
      const a2 = a1 + 2.1;
      const a3 = a1 + a2;
      [[a1, "#2563eb", "φ(k)"], [a2, "#059669", "φ(h−k)"], [a3, "#e11d48", "φ(h)≈sum"]].forEach(([a, c, l]) => {
        const vx = cx + r * Math.cos(a), vy = cy - r * Math.sin(a);
        ctx.strokeStyle = c; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(vx, vy); ctx.stroke();
        ctx.fillStyle = c; ctx.beginPath(); ctx.arc(vx, vy, 5, 0, Math.PI * 2); ctx.fill();
        ctx.font = "bold 11px JetBrains Mono, monospace";
        ctx.fillText(l, vx + 8, vy + 4);
      });

      box(ctx, 360, 56, 360, 62, "Assumptions: Positivity + Atomicity", "ρ(r) ≥ 0 & discrete peaks", "#2563eb");
      arrow(ctx, 540, 120, 540, 146, "#2563eb");
      box(ctx, 360, 150, 360, 62, "Sayre / Triplet Probability", "E(h), E(k), E(h−k) large ⇒ φ(h)−φ(k)−φ(h−k) ≈ 0", "#059669");
      arrow(ctx, 540, 214, 540, 240, "#059669");
      box(ctx, 360, 244, 360, 58, "Tangent Formula Refinement", "Initial phases → atomic model (small molecules)", "#d97706");
    }

    function drawPatterson(ctx) {
      // Left: true 3-atom unit cell (1 heavy Pt + 2 light C)
      ctx.strokeStyle = cssVar("--border"); ctx.strokeRect(40, 54, 240, 220);
      ctx.fillStyle = cssVar("--text"); ctx.font = "bold 12px Inter, sans-serif";
      ctx.fillText("Real Space (1 Heavy + 2 Light)", 62, 42);
      const atoms = [{ x: 100, y: 120, r: 16, c: "#e11d48", l: "Pt" }, { x: 220, y: 150, r: 8, c: "#2563eb", l: "C" }, { x: 150, y: 225, r: 8, c: "#2563eb", l: "C" }];
      atoms.forEach(a => {
        ctx.fillStyle = a.c; ctx.beginPath(); ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#fff"; ctx.font = "bold 10px Inter, sans-serif"; ctx.fillText(a.l, a.x - 6, a.y + 4);
      });
      // Animated interatomic vector
      const p = (Math.sin(state.phase * 1.8) * 0.5 + 0.5);
      arrow(ctx, 100, 120, 100 + 120 * p, 120 + 30 * p, "#d97706");

      // Right: Patterson map (|F|² with φ=0) showing origin peak + Pt-C peak towering over C-C
      arrow(ctx, 294, 164, 372, 164, "#2563eb");
      ctx.fillStyle = "#2563eb"; ctx.font = "bold 11px JetBrains Mono, monospace";
      ctx.fillText("FT(|F|², φ=0)", 292, 150);

      ctx.strokeStyle = cssVar("--border"); ctx.strokeRect(390, 54, 320, 220);
      ctx.fillStyle = cssVar("--text"); ctx.font = "bold 12px Inter, sans-serif";
      ctx.fillText("Patterson Map P(u,v): Peak ∝ Z_i · Z_j", 422, 42);
      const px0 = 550, py0 = 164;
      const pks = [
        { dx: 0, dy: 0, r: 22, c: "#0f172a", l: "Origin (ΣZ²)" },
        { dx: 96, dy: 24, r: 12, c: "#d97706", l: "Pt–C" },
        { dx: -96, dy: -24, r: 12, c: "#d97706", l: "C–Pt" },
        { dx: 40, dy: 80, r: 11, c: "#d97706", l: "Pt–C" },
        { dx: -40, dy: -80, r: 11, c: "#d97706", l: "C–Pt" },
        { dx: -56, dy: 60, r: 5, c: "#94a3b8", l: "C–C" }
      ];
      pks.forEach(k => {
        ctx.fillStyle = k.c; ctx.beginPath(); ctx.arc(px0 + k.dx, py0 + k.dy, k.r, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = cssVar("--text-muted"); ctx.font = "10px JetBrains Mono, monospace";
        ctx.fillText(k.l, px0 + k.dx - 16, py0 + k.dy + k.r + 12);
      });
    }

    function drawFlip(ctx) {
      // Animated 4-step Charge Flipping cycle (Oszlányi & Sütő, Acta Cryst. A64, 2008)
      const step = Math.floor(state.phase * 0.9) % 4;
      const boxes = [
        { x: 40, y: 50, w: 290, h: 86, t: "1. Real Space: ρ(r)", s: "Random start → peaks emerge", c: "#2563eb" },
        { x: 430, y: 50, w: 290, h: 86, t: "2. Flip Low Density!", s: "If ρ(r) < δ  ⇒  ρ(r) ← −ρ(r)", c: "#e11d48" },
        { x: 430, y: 196, w: 290, h: 86, t: "3. Forward FFT → F_calc", s: "Keep calculated phases φ_calc", c: "#0f766e" },
        { x: 40, y: 196, w: 290, h: 86, t: "4. Amplitude Constraint", s: "Replace |F_calc| with |F_obs| → iFFT", c: "#d97706" }
      ];
      boxes.forEach((b, i) => {
        const active = i === step;
        box(ctx, b.x, b.y, b.w, b.h, b.t, b.s, active ? b.c : cssVar("--border"));
        if (active) {
          ctx.strokeStyle = b.c; ctx.lineWidth = 4;
          ctx.beginPath(); ctx.roundRect(b.x - 3, b.y - 3, b.w + 6, b.h + 6, 12); ctx.stroke();
        }
      });
      arrow(ctx, 334, 93, 426, 93, step === 0 ? "#e11d48" : cssVar("--text-muted"));
      arrow(ctx, 575, 140, 575, 192, step === 1 ? "#0f766e" : cssVar("--text-muted"));
      arrow(ctx, 426, 239, 334, 239, step === 2 ? "#d97706" : cssVar("--text-muted"));
      arrow(ctx, 185, 192, 185, 140, step === 3 ? "#2563eb" : cssVar("--text-muted"));

      ctx.fillStyle = cssVar("--text-muted"); ctx.font = "bold 11px JetBrains Mono, monospace";
      ctx.textAlign = "center";
      ctx.fillText("P1 space group — zero symmetry bias!", W / 2, 168);
      ctx.textAlign = "left";
    }

    function drawSad(ctx) {
      // Left: Harker phase circles intersecting for SAD/MAD
      const cx = 195, cy = 165, r = 72;
      ctx.strokeStyle = "#2563eb"; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = "#e11d48";
      ctx.beginPath(); ctx.arc(cx + 38, cy - 22, r, 0, Math.PI * 2); ctx.stroke();
      // Intersection point pulsing
      const ix = cx + 48, iy = cy - 53;
      const pulse = 5 + 3 * Math.sin(state.phase * 4);
      ctx.fillStyle = "#059669"; ctx.beginPath(); ctx.arc(ix, iy, pulse, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = cssVar("--text"); ctx.font = "bold 12px Inter, sans-serif";
      ctx.fillText("SAD/MAD Harker Circles", 118, 46);
      ctx.fillStyle = "#059669"; ctx.font = "bold 11px JetBrains Mono, monospace";
      ctx.fillText("True φ(hkl)", ix + 10, iy - 4);
      ctx.fillStyle = cssVar("--text-muted"); ctx.font = "10.5px Inter, sans-serif";
      ctx.fillText("f = f₀ + f′ + if″ splits Bijvoet pairs", 104, 286);

      // Right: Molecular Replacement rotating/translating AlphaFold/homolog model
      ctx.strokeStyle = cssVar("--border"); ctx.strokeRect(410, 62, 310, 206);
      ctx.fillStyle = cssVar("--text"); ctx.font = "bold 12px Inter, sans-serif";
      ctx.fillText("Molecular Replacement (Homolog / AlphaFold)", 430, 46);
      const t = (Math.sin(state.phase * 1.1) * 0.5 + 0.5);
      // Target outline
      ctx.save(); ctx.translate(585, 165); ctx.rotate(0.4);
      ctx.setLineDash([4, 4]); ctx.strokeStyle = "#059669"; ctx.lineWidth = 2;
      ctx.strokeRect(-38, -22, 76, 44); ctx.setLineDash([]); ctx.restore();
      // Moving search model
      ctx.save();
      ctx.translate(485 + 100 * t, 165);
      ctx.rotate(1.6 * (1 - t) + 0.4 * t);
      ctx.fillStyle = "rgba(37, 99, 235, 0.35)"; ctx.strokeStyle = "#2563eb"; ctx.lineWidth = 2.4;
      ctx.fillRect(-38, -22, 76, 44); ctx.strokeRect(-38, -22, 76, 44);
      ctx.restore();
      ctx.fillStyle = cssVar("--text-muted"); ctx.font = "10.5px Inter, sans-serif";
      ctx.fillText("Rotate + Translate → Initial φ_calc", 470, 286);
    }

    function drawExpand(ctx) {
      // Iterative structure expansion from small fragment -> full molecule
      const cyc = (Math.floor(state.phase * 0.85) % 4) + 1;
      const fracLabel = ["1. Seed Core (25%)", "2. 2F₀−Fc Peaks (50%)", "3. Grow Chain (75%)", "4. Full Structure (100%)"];
      const nodes = [
        [180, 160], [230, 130], [280, 160], // seed
        [330, 130], [380, 160], [430, 130], // cycle 2
        [480, 160], [530, 130], [480, 220], // cycle 3
        [580, 160], [630, 130], [330, 215]  // cycle 4
      ];
      const count = cyc * 3;
      ctx.fillStyle = cssVar("--text"); ctx.font = "bold 13px Inter, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(`Iterative Structure Expansion — ${fracLabel[cyc - 1]}`, W / 2, 46);
      ctx.textAlign = "left";

      // Draw bonds
      for (let i = 1; i < count; i++) {
        ctx.strokeStyle = i < 3 ? "#2563eb" : "#059669";
        ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(nodes[i - 1][0], nodes[i - 1][1]); ctx.lineTo(nodes[i][0], nodes[i][1]); ctx.stroke();
      }
      // Draw ghost future peaks & solid modeled atoms
      nodes.forEach((n, i) => {
        ctx.beginPath(); ctx.arc(n[0], n[1], i < count ? 13 : 9, 0, Math.PI * 2);
        if (i < count) {
          ctx.fillStyle = i < 3 ? "#2563eb" : (i < count - 3 ? "#059669" : "#d97706");
          ctx.fill();
        } else {
          ctx.strokeStyle = "rgba(148,163,184,0.5)"; ctx.setLineDash([3, 3]); ctx.lineWidth = 1.6; ctx.stroke(); ctx.setLineDash([]);
        }
      });

      // Progress bar
      ctx.fillStyle = cssVar("--surface-alt"); ctx.fillRect(140, 268, 480, 16);
      ctx.fillStyle = "#059669"; ctx.fillRect(140, 268, 480 * (cyc / 4), 16);
      ctx.fillStyle = cssVar("--text-muted"); ctx.font = "11px JetBrains Mono, monospace";
      ctx.textAlign = "center";
      ctx.fillText("Cycle: Seed → Δρ / 2Fo−Fc map → Add atoms → Refine phases (SHELXT / ARP/wARP)", W / 2, 306);
      ctx.textAlign = "left";
    }

    function drawAI(ctx) {
      // Neural network architecture diagram: |F(hkl)| -> Deep Network (PhAI) -> φ(hkl) -> ρ(x,y,z)
      box(ctx, 24, 96, 130, 128, "Input |F(hkl)|", "Even sparse data", "#2563eb");
      arrow(ctx, 158, 160, 200, 160, "#2563eb");

      // 3-layer animated neural network
      const lx = [235, 345, 455];
      const ly = [85, 135, 185, 235];
      for (let l = 0; l < 2; l++) {
        ly.forEach((y1, i) => {
          ly.forEach((y2, j) => {
            const pulse = (Math.sin(state.phase * 4 - l * 1.4 - i * 0.7 + j * 0.5) * 0.5 + 0.5);
            ctx.strokeStyle = `rgba(124, 58, 237, ${0.15 + 0.55 * pulse})`;
            ctx.lineWidth = 1.2 + pulse * 1.4;
            ctx.beginPath(); ctx.moveTo(lx[l], y1); ctx.lineTo(lx[l + 1], y2); ctx.stroke();
          });
        });
      }
      lx.forEach((x, l) => {
        ly.forEach(y => {
          ctx.fillStyle = "#7c3aed"; ctx.beginPath(); ctx.arc(x, y, 10, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = "#fff"; ctx.lineWidth = 1.8; ctx.stroke();
        });
      });
      ctx.fillStyle = "#7c3aed"; ctx.font = "bold 11px Inter, sans-serif";
      ctx.textAlign = "center"; ctx.fillText("Deep Neural Network (PhAI)", 345, 56);
      ctx.fillStyle = cssVar("--text-muted"); ctx.font = "10px Inter, sans-serif";
      ctx.fillText("Trained on millions of crystal structures", 345, 274);
      ctx.textAlign = "left";

      arrow(ctx, 476, 160, 520, 160, "#7c3aed");
      box(ctx, 526, 96, 208, 128, "Predicted φ(hkl) → ρ", "Direct electron density!", "#059669");
      ctx.fillStyle = cssVar("--text-muted"); ctx.font = "10.5px JetBrains Mono, monospace";
      ctx.textAlign = "center";
      ctx.fillText("Larsen, Rekis & Madsen, Science 385, 522–528 (2024)", W / 2, 306);
      ctx.textAlign = "left";
    }

    function draw() {
      const ctx = setupHiDPI(canvas, W, H);
      ctx.clearRect(0, 0, W, H);
      if (state.mode === "problem") drawProblem(ctx);
      else if (state.mode === "direct") drawDirect(ctx);
      else if (state.mode === "patterson") drawPatterson(ctx);
      else if (state.mode === "flip") drawFlip(ctx);
      else if (state.mode === "sad") drawSad(ctx);
      else if (state.mode === "expand") drawExpand(ctx);
      else drawAI(ctx);
      if (readout) readout.innerHTML = t("phNote_" + state.mode, "");
    }

    tabs.forEach(tab => {
      tab.addEventListener("click", () => {
        state.mode = tab.dataset.phMode;
        tabs.forEach(b => b.classList.toggle("active", b === tab));
        draw();
      });
    });
    if (animBtn) animBtn.addEventListener("click", () => { state.playing = !state.playing; });

    function tick() {
      if (state.playing) { state.phase += 0.025; draw(); }
      requestAnimationFrame(tick);
    }
    draw();
    tick();
    return { refreshLang: draw, redraw: draw };
  }

  /* ------------------------------------------------------------------------
     LAB 1.1A: States of Matter (Gas, Liquid, Amorphous Solid, Crystalline Solid)
     ------------------------------------------------------------------------ */
  function initStatesLab() {
    const canvas = document.getElementById("canvas-states");
    if (!canvas) return;
    const W = 760, H = 250;
    const animBtn = document.getElementById("states-anim-btn");
    const state = { playing: true, phase: 0 };

    // Gas particles (fast, random bouncing)
    const gas = Array.from({ length: 18 }, (_, i) => ({
      x: 24 + ((i * 47) % 130), y: 46 + ((i * 31) % 150),
      vx: Math.cos(i * 1.7) * 1.85, vy: Math.sin(i * 2.3) * 1.85
    }));
    // Liquid particles (dense bottom region, sliding/drifting)
    const liq = Array.from({ length: 30 }, (_, i) => ({
      x: 24 + ((i * 29) % 136), y: 112 + ((i * 19) % 86),
      vx: Math.cos(i * 1.3) * 0.55, vy: Math.sin(i * 1.9) * 0.45
    }));
    // Amorphous solid (frozen irregular positions vibrating slightly)
    const amo = [];
    for (let i = 0; i < 32; i++) {
      const ang = i * 2.39996;
      const rad = 10 + Math.sqrt(i) * 11;
      const bx = Math.max(18, Math.min(148, 83 + Math.cos(ang) * rad * 1.05));
      const by = Math.max(66, Math.min(198, 134 + Math.sin(ang) * rad * 0.92));
      amo.push({ bx, by, p: i * 1.13 });
    }
    // Crystalline solid (exact 2D periodic lattice vibrating gently)
    const crys = [];
    for (let r = 0; r < 5; r++) {
      for (let c = 0; c < 6; c++) {
        crys.push({ bx: 28 + c * 22, by: 78 + r * 24, p: r * 1.7 + c * 2.1 });
      }
    }

    function drawBox(ctx, x0, title, sub, col) {
      ctx.strokeStyle = cssVar("--border");
      ctx.lineWidth = 1.6;
      ctx.fillStyle = cssVar("--surface-alt");
      ctx.beginPath(); ctx.roundRect(x0, 32, 166, 178, 9); ctx.fill(); ctx.stroke();
      ctx.textAlign = "center";
      ctx.fillStyle = col; ctx.font = "bold 12px Inter, sans-serif";
      ctx.fillText(title, x0 + 83, 20);
      ctx.fillStyle = cssVar("--text-muted"); ctx.font = "10.5px Inter, sans-serif";
      ctx.fillText(sub, x0 + 83, 229);
      ctx.textAlign = "left";
    }

    function draw() {
      const isZh = window.CRYSTAL_I18N && window.CRYSTAL_I18N.getLang() === "zh-Hant";
      const ctx = setupHiDPI(canvas, W, H);
      ctx.clearRect(0, 0, W, H);

      const titles = isZh
        ? ["氣體 (Gas)", "液體 (Liquid)", "非晶質固體 (Amorphous)", "晶體固體 (Crystalline)"]
        : ["Gas", "Liquid", "Solid (Amorphous)", "Solid (Crystalline)"];
      const subs = isZh
        ? ["完全無序 · 自由高速移動", "短程有序 · 緩慢流動", "短程有序 · 凍結無序", "長程 3D 週期性有序"]
        : ["No order · rapid random", "Short-range · fluid", "Short-range · frozen", "Long-range periodic"];
      const cols = ["#64748b", "#0284c7", "#d97706", "#2563eb"];
      const xs = [18, 204, 390, 576];

      xs.forEach((x0, i) => drawBox(ctx, x0, titles[i], subs[i], cols[i]));

      // 1. Gas
      gas.forEach(p => {
        if (state.playing) {
          p.x += p.vx; p.y += p.vy;
          if (p.x < 10 || p.x > 156) p.vx *= -1;
          if (p.y < 42 || p.y > 198) p.vy *= -1;
        }
        ctx.fillStyle = "#64748b";
        ctx.beginPath(); ctx.arc(xs[0] + p.x, p.y, 4.8, 0, Math.PI * 2); ctx.fill();
      });

      // 2. Liquid (subtle water fill + sliding spheres)
      ctx.fillStyle = "rgba(2, 132, 199, 0.12)";
      ctx.fillRect(xs[1] + 2, 102, 162, 106);
      liq.forEach(p => {
        if (state.playing) {
          p.x += p.vx; p.y += p.vy;
          if (p.x < 10 || p.x > 156) p.vx *= -1;
          if (p.y < 108 || p.y > 200) p.vy *= -1;
        }
        ctx.fillStyle = "#0284c7";
        ctx.beginPath(); ctx.arc(xs[1] + p.x, p.y, 5.4, 0, Math.PI * 2); ctx.fill();
      });

      // 3. Amorphous solid (short bonds drawn between close neighbors)
      ctx.strokeStyle = "rgba(217, 119, 6, 0.35)"; ctx.lineWidth = 1.2;
      for (let i = 0; i < amo.length; i++) {
        for (let j = i + 1; j < amo.length; j++) {
          if (Math.hypot(amo[i].bx - amo[j].bx, amo[i].by - amo[j].by) < 28) {
            ctx.beginPath();
            ctx.moveTo(xs[2] + amo[i].bx, amo[i].by);
            ctx.lineTo(xs[2] + amo[j].bx, amo[j].by);
            ctx.stroke();
          }
        }
      }
      amo.forEach(p => {
        const jx = Math.sin(state.phase * 4.5 + p.p) * 1.1;
        const jy = Math.cos(state.phase * 3.9 + p.p) * 1.1;
        ctx.fillStyle = "#d97706";
        ctx.beginPath(); ctx.arc(xs[2] + p.bx + jx, p.by + jy, 5.4, 0, Math.PI * 2); ctx.fill();
      });

      // 4. Crystalline solid (crisp periodic lattice grid + gentle thermal motion)
      ctx.strokeStyle = "rgba(37, 99, 235, 0.35)"; ctx.lineWidth = 1.2;
      for (let r = 0; r < 5; r++) {
        ctx.beginPath(); ctx.moveTo(xs[3] + 28, 78 + r * 24); ctx.lineTo(xs[3] + 28 + 5 * 22, 78 + r * 24); ctx.stroke();
      }
      for (let c = 0; c < 6; c++) {
        ctx.beginPath(); ctx.moveTo(xs[3] + 28 + c * 22, 78); ctx.lineTo(xs[3] + 28 + c * 22, 78 + 4 * 24); ctx.stroke();
      }
      crys.forEach(p => {
        const jx = Math.sin(state.phase * 4.2 + p.p) * 0.9;
        const jy = Math.cos(state.phase * 3.7 + p.p) * 0.9;
        ctx.fillStyle = "#2563eb";
        ctx.beginPath(); ctx.arc(xs[3] + p.bx + jx, p.by + jy, 5.6, 0, Math.PI * 2); ctx.fill();
      });
    }

    if (animBtn) animBtn.addEventListener("click", () => { state.playing = !state.playing; });
    function tick() {
      if (state.playing) { state.phase += 0.03; draw(); }
      requestAnimationFrame(tick);
    }
    draw();
    tick();
    return { refreshLang: draw, redraw: draw };
  }

  /* ------------------------------------------------------------------------
     LAB 1.1B: Crystal vs. Quasicrystal (Real-Space Order + Diffraction Pattern)
     ------------------------------------------------------------------------ */
  function initQuasicrystalLab() {
    const canvas = document.getElementById("canvas-quasicrystal");
    if (!canvas) return;
    const W = 760, H = 310;
    const animBtn = document.getElementById("qc-anim-btn");
    const state = { playing: true, phase: 0 };

    // Precompute a 5-fold quasicrystal point cloud using a 5-wave pentagrid density threshold (exact aperiodic 10-fold diffraction!)
    const qcPts = [];
    const kVecs = Array.from({ length: 5 }, (_, m) => [Math.cos((2 * Math.PI * m) / 5), Math.sin((2 * Math.PI * m) / 5)]);
    for (let y = -11; y <= 11; y += 0.72) {
      for (let x = -11; x <= 11; x += 0.72) {
        if (x * x + y * y > 121) continue;
        let sum = 0;
        for (let m = 0; m < 5; m++) sum += Math.cos(kVecs[m][0] * x + kVecs[m][1] * y);
        if (sum > 2.35) qcPts.push([x * 7.2, y * 7.2]);
      }
    }

    function draw() {
      const isZh = window.CRYSTAL_I18N && window.CRYSTAL_I18N.getLang() === "zh-Hant";
      const ctx = setupHiDPI(canvas, W, H);
      ctx.clearRect(0, 0, W, H);
      const rot = state.phase * 0.25;

      // Divider
      ctx.strokeStyle = cssVar("--border"); ctx.setLineDash([4, 4]);
      ctx.beginPath(); ctx.moveTo(W / 2, 16); ctx.lineTo(W / 2, H - 16); ctx.stroke();
      ctx.setLineDash([]);

      // Headers
      ctx.textAlign = "center";
      ctx.font = "bold 13px Inter, sans-serif";
      ctx.fillStyle = "#2563eb";
      ctx.fillText(isZh ? "傳統晶體（具平移週期性）" : "Conventional Crystal (Periodic)", W * 0.25, 24);
      ctx.fillStyle = "#e11d48";
      ctx.fillText(isZh ? "準晶體（無平移週期 · 5重/10重長程有序）" : "Quasicrystal (Aperiodic · 5-/10-Fold Order)", W * 0.75, 24);

      // Left real-space periodic square lattice + unit cell box
      const cL = { x: 105, y: 158 };
      ctx.save(); ctx.translate(cL.x, cL.y); ctx.rotate(rot);
      ctx.strokeStyle = "rgba(37, 99, 235, 0.28)"; ctx.lineWidth = 1.1;
      for (let i = -3; i <= 3; i++) {
        ctx.beginPath(); ctx.moveTo(i * 22, -66); ctx.lineTo(i * 22, 66); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(-66, i * 22); ctx.lineTo(66, i * 22); ctx.stroke();
      }
      // Highlight single repeating unit cell
      ctx.strokeStyle = "#d97706"; ctx.lineWidth = 2.4;
      ctx.strokeRect(0, 0, 22, 22);
      for (let r = -3; r <= 3; r++) {
        for (let c = -3; c <= 3; c++) {
          ctx.fillStyle = "#2563eb";
          ctx.beginPath(); ctx.arc(c * 22, r * 22, 3.8, 0, Math.PI * 2); ctx.fill();
        }
      }
      ctx.restore();

      // Left diffraction pattern (4-fold periodic spots)
      const dL = { x: 282, y: 158 };
      ctx.fillStyle = "#0f172a"; ctx.beginPath(); ctx.arc(dL.x, dL.y, 76, 0, Math.PI * 2); ctx.fill();
      ctx.save(); ctx.translate(dL.x, dL.y); ctx.rotate(rot);
      for (let h = -3; h <= 3; h++) {
        for (let k = -3; k <= 3; k++) {
          const sx = h * 20, sy = k * 20;
          if (sx * sx + sy * sy > 68 * 68) continue;
          const rDot = (h === 0 && k === 0) ? 5 : Math.max(2.0, 4.2 - Math.hypot(h, k) * 0.55);
          ctx.fillStyle = "#38bdf8";
          ctx.beginPath(); ctx.arc(sx, sy, rDot, 0, Math.PI * 2); ctx.fill();
        }
      }
      ctx.restore();

      // Right real-space quasicrystal (5-fold pentagrid vertex pattern)
      const cR = { x: 486, y: 158 };
      ctx.save(); ctx.translate(cR.x, cR.y); ctx.rotate(rot * 0.8);
      qcPts.forEach(([x, y]) => {
        ctx.fillStyle = "#e11d48";
        ctx.beginPath(); ctx.arc(x, y, 3.3, 0, Math.PI * 2); ctx.fill();
      });
      // Center pentagon guide
      ctx.strokeStyle = "#d97706"; ctx.lineWidth = 1.8;
      ctx.beginPath();
      for (let m = 0; m < 5; m++) {
        const a = (2 * Math.PI * m) / 5;
        if (m === 0) ctx.moveTo(Math.cos(a) * 28, Math.sin(a) * 28);
        else ctx.lineTo(Math.cos(a) * 28, Math.sin(a) * 28);
      }
      ctx.closePath(); ctx.stroke();
      ctx.restore();

      // Right diffraction pattern (sharp 10-fold symmetric quasicrystal rings!)
      const dR = { x: 662, y: 158 };
      ctx.fillStyle = "#0f172a"; ctx.beginPath(); ctx.arc(dR.x, dR.y, 76, 0, Math.PI * 2); ctx.fill();
      ctx.save(); ctx.translate(dR.x, dR.y); ctx.rotate(rot * 0.8);
      ctx.fillStyle = "#fbbf24"; ctx.beginPath(); ctx.arc(0, 0, 5, 0, Math.PI * 2); ctx.fill();
      // Exact golden-ratio (φ = 1.618) concentric 10-fold shells!
      const shells = [{ r: 19, sz: 2.3, off: 0 }, { r: 31, sz: 3.4, off: Math.PI / 10 }, { r: 50, sz: 4.1, off: 0 }, { r: 64, sz: 2.5, off: Math.PI / 10 }];
      shells.forEach(sh => {
        for (let m = 0; m < 10; m++) {
          const a = sh.off + (2 * Math.PI * m) / 10;
          ctx.fillStyle = m % 2 === 0 ? "#fb7185" : "#fbbf24";
          ctx.beginPath(); ctx.arc(Math.cos(a) * sh.r, Math.sin(a) * sh.r, sh.sz, 0, Math.PI * 2); ctx.fill();
        }
      });
      ctx.restore();

      // Sub-labels
      ctx.font = "11px Inter, sans-serif";
      ctx.fillStyle = cssVar("--text-muted");
      ctx.fillText(isZh ? "實空間（重複晶胞）" : "Real Space (Unit Cell)", cL.x, 266);
      ctx.fillText(isZh ? "繞射圖（4 重對稱）" : "Diffraction (4-fold)", dL.x, 266);
      ctx.fillText(isZh ? "實空間（無重複晶胞）" : "Real Space (No Unit Cell)", cR.x, 266);
      ctx.fillText(isZh ? "繞射圖（10 重銳利斑點！）" : "Diffraction (10-fold Sharp!)", dR.x, 266);
      ctx.textAlign = "left";
    }

    if (animBtn) animBtn.addEventListener("click", () => { state.playing = !state.playing; });
    function tick() {
      if (state.playing) { state.phase += 0.015; draw(); }
      requestAnimationFrame(tick);
    }
    draw();
    tick();
    return { refreshLang: draw, redraw: draw };
  }

  /* ------------------------------------------------------------------------
     LAB 1.3B: Hexagonal Bravais-Miller Notation & Converter
     ------------------------------------------------------------------------ */
  function initHexMbLab() {
    const canvas = document.getElementById("canvas-hex-mb");
    if (!canvas) return;
    const W = 520, H = 340;
    const tabs = document.querySelectorAll("[data-hex-mode]");
    const animBtn = document.getElementById("hex-anim-btn");
    const inputs = [1, 2, 3, 4].map(i => document.getElementById(`hex-in-${i}`));
    const labels = [1, 2, 3, 4].map(i => document.getElementById(`hex-lbl-${i}`));
    const readout = document.getElementById("hex-mb-readout");
    const state = { mode: "plane", playing: true, phase: 0 };

    function gcd(a, b) {
      a = Math.abs(Math.round(a)); b = Math.abs(Math.round(b));
      while (b) { const t = a % b; a = b; b = t; }
      return a || 1;
    }
    function gcdArr(arr) { return arr.reduce((g, v) => gcd(g, v), 0) || 1; }
    function bar(n) { return n < 0 ? `<span class="miller-bar">${Math.abs(n)}</span>` : `${n}`; }

    function updateLabels() {
      if (state.mode === "plane") {
        labels[0].textContent = "h";
        labels[1].textContent = "k";
        labels[2].textContent = "i = −(h+k)";
        labels[3].textContent = "l";
        inputs[2].disabled = true;
      } else {
        labels[0].textContent = "U (3-idx)";
        labels[1].textContent = "V (3-idx)";
        labels[2].textContent = "t (auto)";
        labels[3].textContent = "W (3-idx)";
        inputs[2].disabled = true;
      }
    }

    function draw() {
      const a1v = parseInt(inputs[0].value, 10) || 0;
      const a2v = parseInt(inputs[1].value, 10) || 0;
      const lv = parseInt(inputs[3].value, 10) || 0;
      const ctx = setupHiDPI(canvas, W, H);
      ctx.clearRect(0, 0, W, H);

      const cx = W * 0.5, cy = H * 0.54, R = 112;
      // 3 coplanar basal axes a₁ (0°), a₂ (120°), a₃ (240° = -120°) in tilted hexagonal basal view
      const axAng = [0, (2 * Math.PI) / 3, (4 * Math.PI) / 3];
      const tiltY = 0.56;
      const rot = state.playing ? Math.sin(state.phase * 0.6) * 0.14 : 0;

      const proj = (x, y, z) => {
        const rx = x * Math.cos(rot) - y * Math.sin(rot);
        const ry = x * Math.sin(rot) + y * Math.cos(rot);
        return [cx + rx, cy + ry * tiltY - z];
      };

      const basis2D = axAng.map(a => [Math.cos(a) * R, Math.sin(a) * R]);

      // Outer hexagonal prism (bottom & top rings)
      const ringBot = [], ringTop = [];
      for (let m = 0; m < 6; m++) {
        const a = (m * Math.PI) / 3;
        ringBot.push(proj(Math.cos(a) * R, Math.sin(a) * R, -44));
        ringTop.push(proj(Math.cos(a) * R, Math.sin(a) * R, 64));
      }
      ctx.strokeStyle = cssVar("--border"); ctx.lineWidth = 1.4;
      ctx.beginPath(); ringBot.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.closePath(); ctx.stroke();
      ctx.beginPath(); ringTop.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.closePath(); ctx.stroke();
      for (let m = 0; m < 6; m++) {
        ctx.beginPath(); ctx.moveTo(ringBot[m][0], ringBot[m][1]); ctx.lineTo(ringTop[m][0], ringTop[m][1]); ctx.stroke();
      }

      // Draw a₁, a₂, a₃, c axes from center of bottom face
      const orig = proj(0, 0, -44);
      const axCols = ["#dc2626", "#16a34a", "#d97706"];
      const axNames = ["a₁", "a₂", "a₃"];
      basis2D.forEach((v, idx) => {
        const tip = proj(v[0], v[1], -44);
        ctx.strokeStyle = axCols[idx]; ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.moveTo(orig[0], orig[1]); ctx.lineTo(tip[0], tip[1]); ctx.stroke();
        ctx.fillStyle = axCols[idx]; ctx.font = "bold 12px Inter, sans-serif";
        ctx.fillText(axNames[idx], tip[0] + (v[0] < 0 ? -18 : 6), tip[1] + 5);
      });
      const cTip = proj(0, 0, 82);
      ctx.strokeStyle = "#2563eb"; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(orig[0], orig[1]); ctx.lineTo(cTip[0], cTip[1]); ctx.stroke();
      ctx.fillStyle = "#2563eb"; ctx.font = "bold 12px Inter, sans-serif";
      ctx.fillText("c", cTip[0] + 6, cTip[1] + 4);

      if (state.mode === "plane") {
        const h = a1v, k = a2v, i = -(h + k), l = lv;
        inputs[2].value = i;

        // Plot plane intercepts on a₁, a₂, a₃, c
        const pts = [];
        if (h !== 0) pts.push(proj(basis2D[0][0] / h, basis2D[0][1] / h, -44));
        if (k !== 0) pts.push(proj(basis2D[1][0] / k, basis2D[1][1] / k, -44));
        if (i !== 0) pts.push(proj(basis2D[2][0] / i, basis2D[2][1] / i, -44));
        if (l !== 0) pts.push(proj(0, 0, -44 + 108 / l));

        if (pts.length >= 2) {
          // If l===0, extrude vertical prism plane slice through basal line!
          if (l === 0) {
            const pA = pts[0], pB = pts[pts.length - 1];
            const dz = 108;
            ctx.fillStyle = "rgba(37, 99, 235, 0.28)";
            ctx.strokeStyle = "#1d4ed8"; ctx.lineWidth = 2.2;
            ctx.beginPath();
            ctx.moveTo(pA[0], pA[1]); ctx.lineTo(pB[0], pB[1]);
            ctx.lineTo(pB[0], pB[1] - dz); ctx.lineTo(pA[0], pA[1] - dz);
            ctx.closePath(); ctx.fill(); ctx.stroke();
          } else {
            // Sort vertices around centroid so (hkil) plane never self-intersects
            const cxP = pts.reduce((s, p) => s + p[0], 0) / pts.length;
            const cyP = pts.reduce((s, p) => s + p[1], 0) / pts.length;
            const sorted = pts.slice().sort((p, q) => Math.atan2(p[1] - cyP, p[0] - cxP) - Math.atan2(q[1] - cyP, q[0] - cxP));
            ctx.fillStyle = "rgba(37, 99, 235, 0.30)";
            ctx.strokeStyle = "#1d4ed8"; ctx.lineWidth = 2.2;
            ctx.beginPath(); sorted.forEach((p, idx) => idx ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.closePath();
            ctx.fill(); ctx.stroke();
          }
          pts.forEach(p => {
            ctx.fillStyle = "#e11d48"; ctx.beginPath(); ctx.arc(p[0], p[1], 4.5, 0, Math.PI * 2); ctx.fill();
          });
        }
        readout.innerHTML =
          `<div><strong>3-Index Plane:</strong> <code>(${bar(h)} ${bar(k)} ${bar(l)})</code> &nbsp;↔&nbsp; <strong>4-Index Bravais-Miller:</strong> <code>(${bar(h)} ${bar(k)} ${bar(i)} ${bar(l)})</code></div>` +
          `<div style="font-size:0.82rem;color:var(--text-muted);margin-top:0.2rem;">Check: h + k + i = ${h} + (${k}) + (${i}) = <strong>${h + k + i}</strong> ✓</div>`;
      } else {
        // Direction conversion [UVW] <-> [uvtw]
        const U = a1v, V = a2v, Wd = lv;
        // Exact integer numerator before /3: (2U-V, 2V-U, -(U+V), 3W)
        let raw = [2 * U - V, 2 * V - U, -(U + V), 3 * Wd];
        const g = gcdArr(raw);
        const [u, v, tVal, w] = raw.map(n => n / g);
        inputs[2].value = tVal;

        // Draw 3D direction vector from origin: U*a₁ + V*a₂ + W*c
        const dx = U * basis2D[0][0] + V * basis2D[1][0];
        const dy = U * basis2D[0][1] + V * basis2D[1][1];
        const dLen = Math.hypot(dx, dy, Wd * 80) || 1;
        const norm = Math.min(1, 105 / dLen);
        const tip = proj(dx * norm, dy * norm, -44 + Wd * 78 * norm);
        ctx.strokeStyle = "#7c3aed"; ctx.fillStyle = "#7c3aed"; ctx.lineWidth = 3.4;
        ctx.beginPath(); ctx.moveTo(orig[0], orig[1]); ctx.lineTo(tip[0], tip[1]); ctx.stroke();
        ctx.beginPath(); ctx.arc(tip[0], tip[1], 5.5, 0, Math.PI * 2); ctx.fill();
        ctx.font = "bold 12px JetBrains Mono, monospace";
        ctx.fillText(`[${u}${v}${tVal}${w}]`, tip[0] + 8, tip[1] - 4);

        const Uchk = u - tVal, Vchk = v - tVal;
        const gChk = gcdArr([Uchk, Vchk, w]);
        const simpTxt = gChk > 1 ? ` (≡ [${Uchk / gChk}, ${Vchk / gChk}, ${w / gChk}])` : "";
        readout.innerHTML =
          `<div><strong>3-Index Direction:</strong> <code>[${bar(U)} ${bar(V)} ${bar(Wd)}]</code> &nbsp;↔&nbsp; <strong>4-Index Bravais-Miller:</strong> <code>[${bar(u)} ${bar(v)} ${bar(tVal)} ${bar(w)}]</code></div>` +
          `<div style="font-size:0.82rem;color:var(--text-muted);margin-top:0.2rem;">Check: u+v+t = ${u + v + tVal} ✓ &nbsp;|&nbsp; Back-check: (u−t, v−t, w) = (${Uchk}, ${Vchk}, ${w})${simpTxt}</div>`;
      }
    }

    tabs.forEach(tab => {
      tab.addEventListener("click", () => {
        state.mode = tab.dataset.hexMode;
        tabs.forEach(b => b.classList.toggle("active", b === tab));
        updateLabels();
        draw();
      });
    });
    inputs.forEach(el => el && el.addEventListener("input", draw));
    if (animBtn) animBtn.addEventListener("click", () => { state.playing = !state.playing; });

    function tick() {
      if (state.playing) { state.phase += 0.025; draw(); }
      requestAnimationFrame(tick);
    }
    updateLabels();
    draw();
    tick();
    return { refreshLang: draw, redraw: draw };
  }

  /* ------------------------------------------------------------------------
     Bootstrap all labs & expose redraw hook for i18n/theme switches
     ------------------------------------------------------------------------ */
  window.CRYSTAL_LABS = {
    instances: [],
    initAll() {
      this.instances = [
        initStatesLab(),
        initQuasicrystalLab(),
        initBravaisLab(),
        initMillerLab(),
        initHexMbLab(),
        initSymmetryLab(),
        initSpaceGroupLab(),
        initInstrumentsLab(),
        initBraggLab(),
        initNeutronLaueLab(),
        initEwaldLab(),
        initFourierLab(),
        initFft2dLab(),
        initStructureFactorLab(),
        initPhasingLab(),
        initSpecialLab(),
        initFrontierLab()
      ].filter(Boolean);
    },
    refreshLanguage() {
      this.instances.forEach(inst => inst.refreshLang && inst.refreshLang());
    },
    redrawAll() {
      this.instances.forEach(inst => inst.redraw && inst.redraw());
    }
  };
})();
