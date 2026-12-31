/* ==========================================================================
   Crystallography Atlas — Interactive Laboratories (Canvas 2D / 3D Engine)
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
     LAB 1: 3D Crystal System & Bravais Lattice Explorer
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

    const state = { yaw: 0.62, pitch: 0.42, sys: "cubic", cen: "F", trigSetting: "R" };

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

      if (trigRow) {
        trigRow.hidden = state.sys !== "trigonal";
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
      // Map crystal c upward (+Y in screen space) for intuitive upright cell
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

    function draw() {
      const ctx = setupHiDPI(canvas, W, H);
      ctx.clearRect(0, 0, W, H);

      const basis = basisVectors();
      const center = [
        0.5 * (basis.va[0] + basis.vb[0] + basis.vc[0]),
        0.5 * (basis.va[1] + basis.vb[1] + basis.vc[1]),
        0.5 * (basis.va[2] + basis.vb[2] + basis.vc[2])
      ];
      const scale = (state.sys === "trigonal" && state.trigSetting === "H") ? 24 : 33;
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

      // Draw edges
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

      // Axis labels a, b, c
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

      // Lattice points
      const pts = [];
      for (let u = 0; u <= 1; u++)
        for (let v = 0; v <= 1; v++)
          for (let w = 0; w <= 1; w++)
            pts.push({ f: [u, v, w], kind: "corner" });

      if (state.sys === "trigonal" && state.trigSetting === "H") {
        // Obverse R-centered points in hexagonal triple cell
        [[2 / 3, 1 / 3, 1 / 3], [1 / 3, 2 / 3, 2 / 3]].forEach(f => pts.push({ f, kind: "center" }));
      } else if (state.cen === "I") {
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

      let zCount = { P: 1, R: 1, C: 2, I: 2, F: 4 }[state.cen] || 1;
      let trigExtra = "";
      if (state.sys === "trigonal") {
        if (state.trigSetting === "R") {
          const aR = parseFloat(ctrls.a.value);
          const alRad = parseFloat(ctrls.al.value) * Math.PI / 180;
          const aH = 2 * aR * Math.sin(alRad / 2);
          const cH = aR * Math.sqrt(Math.max(0.01, 3 * (1 + 2 * Math.cos(alRad))));
          trigExtra = `<div style="margin-top:0.35rem;border-top:1px dashed var(--border);padding-top:0.35rem;">` +
            `<strong>${t("lblTrigToHex", "Equivalent Hexagonal Triple Cell (H)")}:</strong> ` +
            `a<sub>H</sub> = ${aH.toFixed(2)} Å, c<sub>H</sub> = ${cH.toFixed(2)} Å, V<sub>H</sub> = 3V<sub>R</sub> = ${(3 * basis.vol).toFixed(2)} Å³ (Z<sub>H</sub> = 3)</div>`;
        } else {
          zCount = 3;
          const aH = parseFloat(ctrls.a.value);
          const cH = parseFloat(ctrls.c.value);
          const aR = Math.sqrt(3 * aH * aH + cH * cH) / 3;
          const cosAl = (cH * cH - 1.5 * aH * aH) / (cH * cH + 3 * aH * aH);
          const alR = Math.acos(Math.max(-0.999, Math.min(0.999, cosAl))) * 180 / Math.PI;
          trigExtra = `<div style="margin-top:0.35rem;border-top:1px dashed var(--border);padding-top:0.35rem;">` +
            `<strong>${t("lblHexToTrig", "Equivalent Rhombohedral Primitive Cell (R)")}:</strong> ` +
            `a<sub>R</sub> = ${aR.toFixed(2)} Å, α<sub>R</sub> = ${alR.toFixed(1)}°, V<sub>R</sub> = V<sub>H</sub>/3 = ${(basis.vol / 3).toFixed(2)} Å³ (Z<sub>R</sub> = 1)</div>`;
        }
      }

      readout.innerHTML =
        `<div><strong>${t("lblSystem", "System")}:</strong> ${t("sys_" + state.sys, state.sys)} (${state.sys === "trigonal" ? state.trigSetting : state.cen})</div>` +
        `<div><strong>${t("lblCellVol", "Cell Volume V")}:</strong> ${basis.vol.toFixed(2)} Å³ &nbsp;|&nbsp; <strong>${t("lblLatPts", "Lattice Points / Cell (Z)")}:</strong> ${zCount}</div>` +
        `<div><strong>${t("lblConstraints", "Constraints")}:</strong> ${state.sys === "trigonal" && state.trigSetting === "H" ? "a_H = b_H ≠ c_H, α = β = 90°, γ = 120°" : t("con_" + state.sys, "")}</div>` +
        trigExtra;
    }

    sysSel.addEventListener("change", () => {
      state.trigSetting = "R";
      if (trigSel) trigSel.value = "R";
      applySystemDefaults(sysSel.value);
    });
    cenSel.addEventListener("change", () => { state.cen = cenSel.value; draw(); });
    if (trigSel) {
      trigSel.addEventListener("change", () => {
        const aVal = parseFloat(ctrls.a.value);
        const cVal = parseFloat(ctrls.c.value);
        const alRad = parseFloat(ctrls.al.value) * Math.PI / 180;
        if (trigSel.value === "H" && state.trigSetting === "R") {
          const aH = Math.min(6.5, Math.max(2.5, 2 * aVal * Math.sin(alRad / 2)));
          const cH = Math.min(6.5, Math.max(2.5, aVal * Math.sqrt(Math.max(0.05, 3 * (1 + 2 * Math.cos(alRad))))));
          ctrls.a.value = aH.toFixed(1);
          ctrls.b.value = aH.toFixed(1);
          ctrls.c.value = cH.toFixed(1);
          ctrls.al.value = 90;
          ctrls.be.value = 90;
          ctrls.ga.value = 120;
        } else if (trigSel.value === "R" && state.trigSetting === "H") {
          const aR = Math.min(6.5, Math.max(2.5, Math.sqrt(3 * aVal * aVal + cVal * cVal) / 3));
          const cosAl = (cVal * cVal - 1.5 * aVal * aVal) / (cVal * cVal + 3 * aVal * aVal);
          const alR = Math.min(115, Math.max(60, Math.round(Math.acos(Math.max(-0.999, Math.min(0.999, cosAl))) * 180 / Math.PI)));
          ctrls.a.value = aR.toFixed(1);
          ctrls.b.value = aR.toFixed(1);
          ctrls.c.value = aR.toFixed(1);
          ctrls.al.value = alR;
          ctrls.be.value = alR;
          ctrls.ga.value = alR;
        }
        state.trigSetting = trigSel.value;
        enforceConstraints();
        draw();
      });
    }
    Object.values(ctrls).forEach(el => el.addEventListener("input", () => { enforceConstraints(); draw(); }));
    resetBtn.addEventListener("click", () => { state.yaw = 0.62; state.pitch = 0.42; draw(); });

    attachDragRotate(canvas, state, draw);
    populateOptions();
    applySystemDefaults("cubic");

    return { refreshLang: () => { populateOptions(); draw(); }, redraw: draw };
  }

  /* ------------------------------------------------------------------------
     LAB 2: 3D Miller Index (hkl) Plane Visualizer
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
     LAB 3B: 3D Screw Axes & Glide Planes Explorer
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
      "glide_d": { kind: "glide", da: 0.25, dc: 0.25, rule: "(x + 1/4, -y, z + 1/4)", ext: "h0l: h+l = 4n", hand: "enantiomorphic" }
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
        const rotSign = (n === 3 && p === 2) ? -1 : 1; // 3_2 is left-handed screw (equivalent to 240 deg)
        const stepAng = (2 * Math.PI * p) / n;
        const rad = 0.25;

        // Helical trace curve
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

        // Draw discrete symmetry motifs up to cell top (and animated moving copy)
        for (let k = 0; k <= n; k++) {
          const zFrac = k / n;
          const ang = k * stepAng;
          const mx = 0.5 + rad * Math.cos(ang);
          const my = 0.5 + rad * Math.sin(ang);
          const col = k === 0 ? cssVar("--accent") : cssVar("--accent-2");
          const p2 = drawMotif3D(ctx, cx, cy, scale, mx, my, zFrac, ang, false, col, k <= prog * n ? 1.0 : 0.22);
          ctx.fillStyle = cssVar("--text-muted");
          ctx.font = "10px JetBrains Mono, monospace";
          ctx.fillText(`z=${k}/${n}`, p2[0] + 8, p2[1] - 4);
        }

        // Animated interpolating copy
        if (prog > 0 && prog < 1) {
          const aAnim = prog * stepAng;
          const zAnim = prog * (1 / n);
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
          const px = ix + (ir - 10) * Math.cos(a), py = iy - (ir - 10) * Math.sin(a);
          ctx.beginPath(); ctx.arc(px, py, 4.5, 0, Math.PI * 2);
          ctx.fillStyle = k === 0 ? cssVar("--accent") : cssVar("--accent-2");
          ctx.fill();
          ctx.fillStyle = cssVar("--text");
          ctx.font = "9px JetBrains Mono, monospace";
          ctx.fillText(`${k}/${n}`, px + 5, py + 3);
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
     LAB 4: Bragg's Law & Wave Interference Simulator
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

      // Geometry of rays (theta limited to 0–90 deg)
      const rayLen = 175;
      const sinT = Math.sin(theta), cosT = Math.cos(theta);
      const hit1 = [cx, y1];
      const hit2 = [cx, y2];

      const in1 = [hit1[0] - rayLen * cosT, hit1[1] - rayLen * sinT];
      const out1 = [hit1[0] + rayLen * cosT, hit1[1] - rayLen * sinT];
      // Direct / transmitted beam continuation past hit1 for 2θ reference
      const transLen = Math.min(110, rayLen * 0.65);
      const trans1 = [hit1[0] + transLen * cosT, hit1[1] + transLen * sinT];

      const extraPerSide = dPx * sinT;
      const in2 = [hit2[0] - (rayLen + extraPerSide) * cosT, hit2[1] - (rayLen + extraPerSide) * sinT];
      const out2 = [hit2[0] + (rayLen + extraPerSide) * cosT, hit2[1] - (rayLen + extraPerSide) * sinT];

      // Path difference points A and C on lower ray
      const A = [hit2[0] - extraPerSide * cosT, hit2[1] - extraPerSide * sinT];
      const C = [hit2[0] + extraPerSide * cosT, hit2[1] - extraPerSide * sinT];

      // Draw ray lines
      ctx.strokeStyle = cssVar("--text-muted");
      ctx.lineWidth = 1.4;
      [[in1, hit1], [hit1, out1], [in2, A], [C, out2]].forEach(([p, q]) => {
        ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke();
      });

      // Dashed transmitted beam line for 2θ scattering angle reference
      ctx.save();
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = "rgba(100, 116, 139, 0.7)";
      ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.moveTo(hit1[0], hit1[1]); ctx.lineTo(trans1[0], trans1[1]); ctx.stroke();
      ctx.restore();

      // Highlight extra path 2d sin theta
      ctx.strokeStyle = "#e11d48";
      ctx.lineWidth = 3.2;
      ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(hit2[0], hit2[1]); ctx.lineTo(C[0], C[1]); ctx.stroke();

      // Perpendicular wavefront lines
      ctx.setLineDash([4, 3]);
      ctx.strokeStyle = cssVar("--amber");
      ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.moveTo(hit1[0], hit1[1]); ctx.lineTo(A[0], A[1]); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(hit1[0], hit1[1]); ctx.lineTo(C[0], C[1]); ctx.stroke();
      ctx.setLineDash([]);

      // 2θ scattering angle arc (between diffracted ray at -theta and transmitted ray at +theta)
      const twoThetaDeg = 2 * thetaDeg;
      const rTwoTheta = 44;
      ctx.save();
      ctx.strokeStyle = "#16a34a";
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(hit1[0], hit1[1], rTwoTheta, -theta, theta);
      ctx.stroke();
      ctx.fillStyle = "#15803d";
      ctx.font = "bold 12px JetBrains Mono, monospace";
      ctx.fillText(`2θ=${twoThetaDeg.toFixed(1)}°`, hit1[0] + rTwoTheta + 6, hit1[1] + 4);
      ctx.restore();

      // Animated sine waves (clamp display wavelength >= 7px for crisp rendering at 50 keV)
      const lamPx = Math.max(7, lam * 24);
      const pathDiff = 2 * d * sinT;
      const deltaPhi = (2 * Math.PI * pathDiff) / lam;
      drawSineAlongRay(ctx, in1[0], in1[1], hit1[0], hit1[1], lamPx, phaseAnim, "rgba(29,78,216,0.5)");
      drawSineAlongRay(ctx, hit1[0], hit1[1], out1[0], out1[1], lamPx, phaseAnim - (2 * Math.PI * rayLen) / lamPx, "#1d4ed8");
      drawSineAlongRay(ctx, hit2[0], hit2[1], out2[0], out2[1], lamPx, phaseAnim - (2 * Math.PI * rayLen) / lamPx - deltaPhi, "#0f766e");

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

      ctx.fillStyle = cssVar("--text");
      ctx.font = "12px JetBrains Mono, monospace";
      ctx.fillText(`θ=${thetaDeg.toFixed(1)}°`, hit1[0] - 88, hit1[1] - 8);
      ctx.fillStyle = "#e11d48";
      ctx.fillText(`2d sinθ = ${pathDiff.toFixed(2)} Å`, hit2[0] + 18, hit2[1] + 22);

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
        eneEl.value = parseFloat(srcSel.value).toFixed(1);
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
     LAB 5A: Ewald Sphere & Reciprocal Space Simulator
     ------------------------------------------------------------------------ */
  function initEwaldLab() {
    const canvas = document.getElementById("canvas-ewald");
    if (!canvas) return;
    const W = 520, H = 380;
    const omegaEl = document.getElementById("ctrl-omega");
    const lamEl = document.getElementById("ctrl-ewald-lambda");
    const cenEl = document.getElementById("ewald-centering");
    const vOmega = document.getElementById("val-omega");
    const vLam = document.getElementById("val-ewald-lambda");
    const spinBtn = document.getElementById("ewald-spin");
    const readout = document.getElementById("ewald-readout");

    let spinning = false;

    function isAllowed(h, k, cen) {
      if (cen === "I") return ((h + k) & 1) === 0;
      if (cen === "F") return ((Math.abs(h) & 1) === (Math.abs(k) & 1));
      return true;
    }

    function draw() {
      const omegaDeg = parseFloat(omegaEl.value);
      const lam = parseFloat(lamEl.value);
      const kev = 12.39842 / lam;
      const cen = cenEl.value;
      vOmega.textContent = omegaDeg.toFixed(1);
      vLam.textContent = `${lam.toFixed(2)} (${kev.toFixed(2)} keV)`;

      const ctx = setupHiDPI(canvas, W, H);
      ctx.clearRect(0, 0, W, H);

      // Scale: 1 Å^-1 = 105 px
      const pxPerInvA = 105;
      const R_invA = 1 / lam;
      const R_px = R_invA * pxPerInvA;

      // Reciprocal origin O* fixed near right-center so incident beam enters from left
      const ox = W * 0.62;
      const oy = H * 0.5;
      const cx = ox - R_px;
      const cy = oy;

      // Ewald Circle
      ctx.beginPath();
      ctx.arc(cx, cy, R_px, 0, Math.PI * 2);
      ctx.strokeStyle = cssVar("--accent");
      ctx.lineWidth = 2.2;
      ctx.fillStyle = "rgba(29, 78, 216, 0.05)";
      ctx.fill();
      ctx.stroke();

      // Limiting sphere (radius 2/lambda centered at O*)
      ctx.beginPath();
      ctx.arc(ox, oy, 2 * R_px, 0, Math.PI * 2);
      ctx.setLineDash([5, 5]);
      ctx.strokeStyle = "rgba(100, 116, 139, 0.35)";
      ctx.lineWidth = 1.2;
      ctx.stroke();
      ctx.setLineDash([]);

      // Incident X-ray beam -> through crystal C -> O*
      ctx.strokeStyle = "#d97706";
      ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(15, oy); ctx.lineTo(ox, oy); ctx.stroke();

      // Crystal at C
      ctx.fillStyle = "#d97706";
      ctx.fillRect(cx - 5, cy - 5, 10, 10);
      ctx.font = "bold 12px Inter, sans-serif";
      ctx.fillText("C", cx - 4, cy - 10);
      ctx.fillStyle = cssVar("--text");
      ctx.fillText("O*(000)", ox + 8, oy + 14);

      // Reciprocal lattice spacing a* = 0.25 Å^-1 (a = 4.0 Å)
      const aStar = 0.25;
      const omega = omegaDeg * Math.PI / 180;
      const cosO = Math.cos(omega), sinO = Math.sin(omega);
      const activeSpots = [];

      for (let h = -5; h <= 5; h++) {
        for (let k = -5; k <= 5; k++) {
          const rx = (h * cosO - k * sinO) * aStar;
          const ry = (h * sinO + k * cosO) * aStar;
          const px = ox + rx * pxPerInvA;
          const py = oy - ry * pxPerInvA;
          if (px < 5 || px > W - 5 || py < 5 || py > H - 5) continue;

          const allowed = isAllowed(h, k, cen);
          const distFromC = Math.hypot(px - cx, py - cy);
          const onSphere = allowed && !(h === 0 && k === 0) && Math.abs(distFromC - R_px) < 4.8;

          if (onSphere) {
            activeSpots.push(`(${h},${k},0)`);
            // Diffracted beam from C through (h,k)
            const ux = (px - cx) / distFromC, uy = (py - cy) / distFromC;
            ctx.strokeStyle = "#e11d48";
            ctx.lineWidth = 2.0;
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.lineTo(cx + ux * (R_px + 65), cy + uy * (R_px + 65));
            ctx.stroke();

            ctx.beginPath();
            ctx.arc(px, py, 6.5, 0, Math.PI * 2);
            ctx.fillStyle = "#e11d48";
            ctx.fill();
            ctx.fillStyle = "#e11d48";
            ctx.font = "bold 11px JetBrains Mono, monospace";
            ctx.fillText(`(${h}${k}0)`, px + 8, py - 4);
          } else {
            ctx.beginPath();
            ctx.arc(px, py, allowed ? 3.2 : 2.3, 0, Math.PI * 2);
            if (!allowed) {
              ctx.strokeStyle = "rgba(148,163,184,0.5)";
              ctx.lineWidth = 1;
              ctx.stroke();
            } else {
              ctx.fillStyle = (h === 0 && k === 0) ? "#16a34a" : cssVar("--text-muted");
              ctx.fill();
            }
          }
        }
      }

      readout.innerHTML =
        `<div><strong>λ:</strong> ${lam.toFixed(2)} Å (${kev.toFixed(2)} keV) &nbsp;|&nbsp; <strong>${t("lblEwaldR", "Ewald Radius 1/λ")}:</strong> ${R_invA.toFixed(2)} Å⁻¹ &nbsp;|&nbsp; <strong>d<sub>min</sub>:</strong> ${(lam / 2).toFixed(2)} Å</div>` +
        `<div><strong>${t("lblActiveSpots", "Active Reflections on Sphere")}:</strong> ` +
        (activeSpots.length
          ? `<span class="stat-ok">${activeSpots.join(" ")}</span>`
          : `<span class="stat-warn">${t("lblNoneOnSphere", "None at this ω — rotate crystal!")}</span>`) +
        `</div>`;
    }

    omegaEl.addEventListener("input", draw);
    lamEl.addEventListener("input", draw);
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
     LAB 5B: 1D Fourier Electron Density & Phase Problem Lab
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
     LAB 5C: Structure Factor F(hkl) Calculator & Argand Phase Lab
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

      // Argand complex plane axes
      const maxExtent = Math.max(sumMax * 0.75, ...steps.map(p => Math.max(Math.abs(p[0]), Math.abs(p[1]))), 20);
      const cx = W * 0.5, cy = H * 0.5;
      const scale = Math.min(W, H) * 0.39 / maxExtent;

      ctx.strokeStyle = cssVar("--border");
      ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(20, cy); ctx.lineTo(W - 20, cy); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx, 16); ctx.lineTo(cx, H - 16); ctx.stroke();

      ctx.fillStyle = cssVar("--text-muted");
      ctx.font = "11px JetBrains Mono, monospace";
      ctx.fillText("Re(F)", W - 52, cy - 6);
      ctx.fillText("Im(F)", cx + 6, 26);

      // Reference F(000) circle
      ctx.beginPath();
      ctx.arc(cx, cy, Math.min(sumMax * scale, Math.min(W, H) * 0.44), 0, Math.PI * 2);
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = "rgba(148, 163, 184, 0.4)";
      ctx.stroke();
      ctx.setLineDash([]);

      // Draw head-to-tail atomic scattering vectors
      for (let i = 0; i < vecs.length; i++) {
        const p0 = steps[i], p1 = steps[i + 1];
        const x0 = cx + p0[0] * scale, y0 = cy - p0[1] * scale;
        const x1 = cx + p1[0] * scale, y1 = cy - p1[1] * scale;
        ctx.strokeStyle = vecs[i].color;
        ctx.lineWidth = 2.0;
        ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
        ctx.fillStyle = vecs[i].color;
        ctx.beginPath(); ctx.arc(x1, y1, 2.5, 0, Math.PI * 2); ctx.fill();
      }

      // Draw resultant F(hkl)
      const rx = cx + sumRe * scale, ry = cy - sumIm * scale;
      if (amp > 0.2) {
        ctx.strokeStyle = cssVar("--text");
        ctx.lineWidth = 3.0;
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(rx, ry); ctx.stroke();
        ctx.fillStyle = cssVar("--text");
        ctx.beginPath(); ctx.arc(rx, ry, 5, 0, Math.PI * 2); ctx.fill();
        ctx.font = "bold 12px JetBrains Mono, monospace";
        ctx.fillText(`F(${h}${k}${l})`, rx + 8, ry - 6);
      } else {
        ctx.beginPath(); ctx.arc(cx, cy, 7, 0, Math.PI * 2);
        ctx.strokeStyle = "#e11d48"; ctx.lineWidth = 2.4; ctx.stroke();
        ctx.fillStyle = "#e11d48";
        ctx.font = "bold 12px Inter, sans-serif";
        ctx.fillText("F = 0 (Absent!)", cx + 12, cy - 10);
      }

      const statusBadge = amp < 0.1
        ? `<span class="stat-bad">${t("sfAbsent", "SYSTEMATICALLY ABSENT (F = 0)")}</span>`
        : `<span class="stat-ok">${t("sfObserved", "ALLOWED REFLECTION")} (|F|/|F₀₀₀| = ${((amp / sumMax) * 100).toFixed(1)}%)</span>`;

      readout.innerHTML =
        `<div><strong>${model.formula}</strong> &nbsp;|&nbsp; <code>(${h}${k}${l})</code></div>` +
        `<div><strong>F(hkl):</strong> ${sumRe.toFixed(1)} + (${sumIm.toFixed(1)})i &nbsp;|&nbsp; <strong>|F|:</strong> ${amp.toFixed(1)} e⁻ &nbsp;|&nbsp; <strong>|F|²:</strong> ${fSq.toFixed(0)}</div>` +
        `<div><strong>φ(hkl):</strong> ${amp < 0.1 ? "—" : phaseDeg.toFixed(1) + "°"} &nbsp;|&nbsp; ${statusBadge}</div>` +
        `<div style="margin-top:0.35rem;font-size:0.8rem;color:var(--text-muted);">${t(model.ruleKey, "")}</div>`;
    }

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
     Bootstrap all labs & expose redraw hook for i18n/theme switches
     ------------------------------------------------------------------------ */
  window.CRYSTAL_LABS = {
    instances: [],
    initAll() {
      this.instances = [
        initBravaisLab(),
        initMillerLab(),
        initSymmetryLab(),
        initSpaceGroupLab(),
        initBraggLab(),
        initEwaldLab(),
        initFourierLab(),
        initStructureFactorLab()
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
