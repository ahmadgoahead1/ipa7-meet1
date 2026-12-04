// Semua ilustrasi dibuat dengan SVG (tanpa gambar dari luar), sehingga ringan dan tajam di proyektor.
(function () {
  const A = {};

  // ---------- Ikon pilihan jawaban ----------
  A.icons = [
    // bintang
    '<svg viewBox="0 0 100 100"><path d="M50 6l12.9 28.3 30.9 3.4-23 20.9 6.5 30.4L50 73.6 22.7 89l6.5-30.4-23-20.9 30.9-3.4z" fill="#fff"/></svg>',
    // petir
    '<svg viewBox="0 0 100 100"><path d="M58 4L18 58h26l-8 38 46-58H54z" fill="#fff"/></svg>',
    // tetes
    '<svg viewBox="0 0 100 100"><path d="M50 6C50 6 18 46 18 64a32 32 0 0064 0C82 46 50 6 50 6z" fill="#fff"/></svg>',
    // daun
    '<svg viewBox="0 0 100 100"><path d="M86 12C40 12 14 36 14 66c0 8 2 14 5 20 4-16 18-34 40-44-18 14-28 30-32 46 6 3 12 4 18 4 30 0 41-30 41-80z" fill="#fff"/></svg>'
  ];
  A.tfIcons = [
    '<svg viewBox="0 0 100 100"><path d="M14 52l24 24 48-52" stroke="#fff" stroke-width="16" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    '<svg viewBox="0 0 100 100"><path d="M22 22l56 56M78 22L22 78" stroke="#fff" stroke-width="16" fill="none" stroke-linecap="round"/></svg>'
  ];

  // ---------- Maskot ----------
  // mood: idle | happy | sad | think
  function face(cx, cy, mood, s) {
    s = s || 1;
    const e = 7 * s, gap = 16 * s;
    let eyes;
    if (mood === "happy") {
      eyes = `<path d="M${cx - gap - e} ${cy} q${e} ${-e * 1.4} ${e * 2} 0" stroke="#1d1433" stroke-width="${4 * s}" fill="none" stroke-linecap="round"/>
              <path d="M${cx + gap - e} ${cy} q${e} ${-e * 1.4} ${e * 2} 0" stroke="#1d1433" stroke-width="${4 * s}" fill="none" stroke-linecap="round"/>`;
    } else {
      eyes = `<g class="blink"><ellipse cx="${cx - gap}" cy="${cy}" rx="${e}" ry="${e * 1.2}" fill="#1d1433"/><ellipse cx="${cx + gap}" cy="${cy}" rx="${e}" ry="${e * 1.2}" fill="#1d1433"/>
              <circle cx="${cx - gap + 2.5 * s}" cy="${cy - 3 * s}" r="${2.4 * s}" fill="#fff"/><circle cx="${cx + gap + 2.5 * s}" cy="${cy - 3 * s}" r="${2.4 * s}" fill="#fff"/></g>`;
    }
    let mouth;
    const my = cy + 18 * s;
    if (mood === "happy") mouth = `<path d="M${cx - 14 * s} ${my - 4 * s} q${14 * s} ${20 * s} ${28 * s} 0 z" fill="#1d1433"/><path d="M${cx - 7 * s} ${my + 5 * s} q${7 * s} ${5 * s} ${14 * s} 0" fill="#ff7a9c"/>`;
    else if (mood === "sad") mouth = `<path d="M${cx - 11 * s} ${my + 6 * s} q${11 * s} ${-12 * s} ${22 * s} 0" stroke="#1d1433" stroke-width="${4 * s}" fill="none" stroke-linecap="round"/>`;
    else if (mood === "think") mouth = `<ellipse cx="${cx + 4 * s}" cy="${my + 2 * s}" rx="${5 * s}" ry="${4 * s}" fill="#1d1433"/>`;
    else mouth = `<path d="M${cx - 10 * s} ${my} q${10 * s} ${10 * s} ${20 * s} 0" stroke="#1d1433" stroke-width="${4 * s}" fill="none" stroke-linecap="round"/>`;
    const cheeks = `<ellipse cx="${cx - gap - 10 * s}" cy="${cy + 13 * s}" rx="${6 * s}" ry="${3.5 * s}" fill="#ff7a9c" opacity=".55"/><ellipse cx="${cx + gap + 10 * s}" cy="${cy + 13 * s}" rx="${6 * s}" ry="${3.5 * s}" fill="#ff7a9c" opacity=".55"/>`;
    return eyes + mouth + cheeks;
  }

  A.mascot = function (kind, mood) {
    mood = mood || "idle";
    let body = "";
    if (kind === "flask") {
      body = `
        <path d="M80 18h40v8h-6v44l46 78c8 14-2 30-18 30H58c-16 0-26-16-18-30l46-78V26h-6z" fill="#eef6ff" stroke="#1d1433" stroke-width="5" stroke-linejoin="round"/>
        <path d="M62 120h76l14 24c6 10-1 20-12 20H60c-11 0-18-10-12-20z" fill="#3ee6c1"/>
        <circle cx="84" cy="138" r="5" fill="#fff" opacity=".8"><animate attributeName="cy" values="150;118;150" dur="2.4s" repeatCount="indefinite"/></circle>
        <circle cx="118" cy="146" r="3.5" fill="#fff" opacity=".8"><animate attributeName="cy" values="152;122;152" dur="1.9s" repeatCount="indefinite"/></circle>
        ${face(100, 92, mood, 0.9)}`;
    } else if (kind === "drop") {
      body = `
        <path d="M100 14C100 14 40 88 40 124a60 60 0 00120 0C160 88 100 14 100 14z" fill="#59c3ff" stroke="#0c2a4a" stroke-width="5"/>
        <path d="M66 110c0-14 10-32 18-44" stroke="#fff" stroke-width="8" stroke-linecap="round" fill="none" opacity=".6"/>
        ${face(100, 118, mood, 1)}`;
    } else if (kind === "thermo") {
      body = `
        <rect x="74" y="10" width="52" height="128" rx="26" fill="#fff4ec" stroke="#2a0f1f" stroke-width="5"/>
        <circle cx="100" cy="152" r="38" fill="#ff5e3a" stroke="#2a0f1f" stroke-width="5"/>
        <rect x="90" y="40" width="20" height="100" rx="10" fill="#ff5e3a"/>
        <g stroke="#2a0f1f" stroke-width="3" opacity=".5"><path d="M126 34h12M126 54h8M126 74h12M126 94h8M126 114h12"/></g>
        ${face(100, 152, mood, 0.75)}`;
    } else if (kind === "rocket") {
      body = `
        <g class="flame"><path d="M82 160c0 20 18 34 18 34s18-14 18-34z" fill="#ffcc00"/><path d="M90 160c0 12 10 22 10 22s10-10 10-22z" fill="#ff6a00"/></g>
        <path d="M100 8c30 22 42 60 36 110H64C58 68 70 30 100 8z" fill="#f4f6fb" stroke="#14161c" stroke-width="5"/>
        <path d="M64 118l-24 34 26-6zM136 118l24 34-26-6z" fill="#ff3d5a" stroke="#14161c" stroke-width="5" stroke-linejoin="round"/>
        <path d="M70 118h60l-6 42H76z" fill="#ff3d5a" stroke="#14161c" stroke-width="5" stroke-linejoin="round"/>
        <circle cx="100" cy="58" r="16" fill="#59c3ff" stroke="#14161c" stroke-width="5"/>
        ${face(100, 92, mood, 0.7)}`;
    }
    return `<svg class="mascot mood-${mood}" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
  };

  // ---------- Dekorasi latar per tema ----------
  A.deco = function (theme) {
    const rnd = (a, b) => a + Math.random() * (b - a);
    let items = "";
    const n = 14;
    for (let i = 0; i < n; i++) {
      const x = rnd(0, 100), size = rnd(28, 80), dur = rnd(14, 30), delay = -rnd(0, 30), op = rnd(0.08, 0.22);
      let svg = "";
      if (theme === "lab") {
        const k = i % 3;
        if (k === 0) svg = `<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="16" fill="none" stroke="#3ee6c1" stroke-width="3"/></svg>`;
        else if (k === 1) svg = `<svg viewBox="0 0 40 40"><g fill="none" stroke="#c9b6ff" stroke-width="2.4"><ellipse cx="20" cy="20" rx="18" ry="7"/><ellipse cx="20" cy="20" rx="18" ry="7" transform="rotate(60 20 20)"/><ellipse cx="20" cy="20" rx="18" ry="7" transform="rotate(120 20 20)"/></g><circle cx="20" cy="20" r="3.5" fill="#3ee6c1"/></svg>`;
        else svg = `<svg viewBox="0 0 40 40"><path d="M15 4h10v10l10 20c2 3 0 6-3 6H8c-3 0-5-3-3-6l10-20z" fill="none" stroke="#c9b6ff" stroke-width="2.4" stroke-linejoin="round"/></svg>`;
      } else if (theme === "partikel") {
        const c = ["#ffd23f", "#59c3ff", "#ff7ab6"][i % 3];
        svg = `<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="13" fill="${c}"/><circle cx="15" cy="15" r="4" fill="#fff" opacity=".6"/></svg>`;
      } else if (theme === "kalor") {
        if (i % 2 === 0) svg = `<svg viewBox="0 0 40 40"><path d="M20 2c4 8 12 12 12 22a12 12 0 01-24 0c0-6 4-9 6-14 2 4 4 5 6 5 0-5-2-9 0-13z" fill="#ff7a3a"/></svg>`;
        else svg = `<svg viewBox="0 0 40 40"><g stroke="#8be9ff" stroke-width="3" stroke-linecap="round"><path d="M20 3v34M5 11l30 18M35 11L5 29"/><path d="M16 6l4 4 4-4M16 34l4-4 4 4"/></g></svg>`;
      } else if (theme === "newton") {
        const k = i % 3;
        if (k === 0) svg = `<svg viewBox="0 0 40 40"><path d="M2 20h36" stroke="#ffcc00" stroke-width="4" stroke-linecap="round"/></svg>`;
        else if (k === 1) svg = `<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="12" fill="#ff3d5a"/><ellipse cx="20" cy="20" rx="19" ry="5" fill="none" stroke="#ffcc00" stroke-width="2.5"/></svg>`;
        else svg = `<svg viewBox="0 0 40 40"><path d="M20 4l4 12h12l-10 7 4 12-10-7-10 7 4-12-10-7h12z" fill="#fff"/></svg>`;
      }
      items += `<span class="deco-item" style="--y:${rnd(4, 92).toFixed(1)};left:${x}%;width:${size}px;height:${size}px;opacity:${op};animation-duration:${dur}s;animation-delay:${delay}s">${svg}</span>`;
    }
    return items;
  };

  // ---------- Ilustrasi soal ----------
  const ink = "#1d1433";
  const lbl = (x, y, t, o) => `<text x="${x}" y="${y}" font-size="${(o && o.s) || 15}" font-weight="${(o && o.w) || 700}" fill="${(o && o.c) || ink}" text-anchor="${(o && o.a) || "middle"}" font-family="Nunito,sans-serif">${t}</text>`;

  A.img = {
    ghs() {
      return `<svg viewBox="0 0 220 220"><rect x="40" y="40" width="140" height="140" rx="8" transform="rotate(45 110 110)" fill="#fff" stroke="#e11d48" stroke-width="12"/>
        <ellipse cx="110" cy="98" rx="30" ry="28" fill="${ink}"/><rect x="94" y="112" width="32" height="20" rx="4" fill="${ink}"/>
        <circle cx="99" cy="98" r="8" fill="#fff"/><circle cx="121" cy="98" r="8" fill="#fff"/><path d="M106 116h8l-4-8z" fill="#fff"/>
        <path d="M76 140l68 22M144 140l-68 22" stroke="${ink}" stroke-width="10" stroke-linecap="round"/></svg>`;
    },
    gelasukur() {
      const cyl = (x, level, stone) => {
        let ticks = "";
        for (let v = 0; v <= 80; v += 10) {
          const y = 180 - v * 1.8;
          ticks += `<path d="M${x + 4} ${y}h${v % 20 === 0 ? 14 : 8}" stroke="${ink}" stroke-width="2"/>`;
          if (v % 20 === 0) ticks += lbl(x - 14, y + 5, v, { s: 12, w: 600 });
        }
        const ly = 180 - level * 1.8;
        return `<path d="M${x} 24v158q0 8 8 8h44q8 0 8-8V24" fill="#f3f8ff" stroke="${ink}" stroke-width="3"/>
          <path d="M${x + 2} ${ly - 3}q28 8 56 0V182q0 6-6 6H${x + 8}q-6 0-6-6z" fill="#59c3ff" opacity=".75"/>
          ${stone ? `<path d="M${x + 16} 182c-4-14 6-24 16-22s16 10 12 22z" fill="#8a7f72" stroke="${ink}" stroke-width="2"/>` : ""}
          ${ticks}${lbl(x + 30, 214, level + " mL", { s: 16 })}`;
      };
      return `<svg viewBox="0 0 300 225">${cyl(50, 50, false)}<path d="M120 110h28" stroke="#ff7a3a" stroke-width="5" marker-end="url(#ah)"/>${cyl(190, 68, true)}
        <defs><marker id="ah" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0L10 5L0 10z" fill="#ff7a3a"/></marker></defs></svg>`;
    },
    partikel() {
      let d = "";
      for (let r = 0; r < 5; r++) for (let c = 0; c < 6; c++) d += `<circle cx="${70 + c * 32}" cy="${50 + r * 32}" r="14" fill="#59c3ff" stroke="${ink}" stroke-width="2"><animate attributeName="cx" values="${70 + c * 32};${72 + c * 32};${68 + c * 32};${70 + c * 32}" dur="${0.3 + ((r + c) % 3) * 0.07}s" repeatCount="indefinite"/></circle>`;
      return `<svg viewBox="0 0 300 220"><rect x="40" y="22" width="220" height="176" rx="12" fill="#f3f8ff" stroke="${ink}" stroke-width="3"/>${d}</svg>`;
    },
    grafikes() {
      return `<svg viewBox="0 0 320 220"><path d="M50 20v170h260" stroke="${ink}" stroke-width="3" fill="none"/>
        <path d="M50 180L80 140H120L170 70H260L290 40" stroke="#ff5e3a" stroke-width="5" fill="none" stroke-linejoin="round"/>
        <path d="M80 140H120" stroke="#3ee6c1" stroke-width="9" stroke-linecap="round"/>
        <path d="M46 140h8M46 70h8" stroke="${ink}" stroke-width="3"/>${lbl(32, 145, "0", { s: 14 })}${lbl(28, 75, "100", { s: 13 })}
        ${lbl(100, 128, "?", { s: 22, c: "#0e9f82" })}${lbl(22, 16, "T (°C)", { s: 13, a: "start" })}${lbl(300, 210, "waktu", { s: 13, a: "end" })}
        ${lbl(44, 186, "−20", { s: 12, a: "end" })}</svg>`;
    },
    apung() {
      return `<svg viewBox="0 0 300 220"><path d="M70 30v164q0 10 10 10h140q10 0 10-10V30" fill="#f3f8ff" stroke="${ink}" stroke-width="3"/>
        <path d="M72 70h156v124q0 8-8 8H80q-8 0-8-8z" fill="#9fdcff" opacity=".8"/>
        <ellipse cx="150" cy="135" rx="24" ry="31" fill="#fff3dc" stroke="${ink}" stroke-width="3"/>
        <g fill="#fff">${[90, 120, 180, 205, 110, 190].map((x, i) => `<rect x="${x}" y="${90 + (i * 23) % 90}" width="6" height="6" opacity=".9" transform="rotate(30 ${x} ${90 + (i * 23) % 90})"/>`).join("")}</g>
        ${lbl(150, 24, "air garam", { s: 15 })}</svg>`;
    },
    termometer() {
      return `<svg viewBox="0 0 300 220"><rect x="128" y="14" width="44" height="160" rx="22" fill="#fff4ec" stroke="${ink}" stroke-width="3"/>
        <circle cx="150" cy="184" r="28" fill="#ff5e3a" stroke="${ink}" stroke-width="3"/><rect x="142" y="70" width="16" height="110" rx="8" fill="#ff5e3a"/>
        ${lbl(118, 76, "37 °C", { s: 18, a: "end" })}${lbl(184, 76, "? °F", { s: 18, a: "start", c: "#ff5e3a" })}
        <path d="M120 70h60" stroke="${ink}" stroke-width="2" stroke-dasharray="4 4"/></svg>`;
    },
    kalor3() {
      return `<svg viewBox="0 0 320 220"><circle cx="72" cy="80" r="42" fill="#ffcc00"/><g stroke="#ffcc00" stroke-width="5" stroke-linecap="round">${[0, 45, 90, 135, 180, 225, 270, 315].map(a => { const r = a * Math.PI / 180; return `<path d="M${72 + Math.cos(r) * 52} ${80 + Math.sin(r) * 52}L${72 + Math.cos(r) * 64} ${80 + Math.sin(r) * 64}"/>`; }).join("")}</g>
        ${[0, 1, 2].map(i => `<path d="M118 ${62 + i * 20} q15 -10 30 0 t30 0 t30 0 t30 0" stroke="#ff7a3a" stroke-width="4" fill="none"/>`).join("")}
        <circle cx="275" cy="130" r="38" fill="#2f8cff"/><path d="M252 110c10 8 18 2 26 10s0 18 10 24M262 150c6-6 14-2 16 6" stroke="#2fbf71" stroke-width="7" fill="none" stroke-linecap="round"/>
        ${lbl(180, 200, "ruang hampa", { s: 15, c: "#555" })}</svg>`;
    },
    bimetal() {
      return `<svg viewBox="0 0 320 200"><rect x="30" y="70" width="260" height="16" fill="#d9822b" stroke="${ink}" stroke-width="2"/><rect x="30" y="86" width="260" height="16" fill="#9aa4b1" stroke="${ink}" stroke-width="2"/>
        ${lbl(160, 83, "tembaga", { s: 12, c: "#fff" })}${lbl(160, 99, "besi", { s: 12, c: "#fff" })}
        <g transform="translate(160 150)">${[-30, -15, 0, 15, 30].map(x => `<path d="M${x} 30c-8-10 8-16 0-28 10 8 12 20 0 28z" fill="#ff7a3a"/>`).join("")}</g>
        ${lbl(160, 40, "dipanaskan → melengkung ke mana?", { s: 15 })}</svg>`;
    },
    glb() {
      return `<svg viewBox="0 0 320 210"><path d="M50 16v164h250" stroke="${ink}" stroke-width="3" fill="none"/>
        <path d="M50 90H290" stroke="#ff3d5a" stroke-width="6" stroke-linecap="round"/>
        ${lbl(26, 20, "v (m/s)", { s: 13, a: "start" })}${lbl(298, 200, "t (s)", { s: 13, a: "end" })}${lbl(40, 95, "10", { s: 13, a: "end" })}</svg>`;
    },
    vt() {
      const X = t => 50 + t * 24, Y = v => 180 - v * 13;
      let grid = "";
      for (let t = 0; t <= 10; t += 2) grid += lbl(X(t), 198, t, { s: 12, w: 600 }) + `<path d="M${X(t)} 180v-150" stroke="#ddd" stroke-width="1"/>`;
      return `<svg viewBox="0 0 320 215">${grid}<path d="M50 16v164h260" stroke="${ink}" stroke-width="3" fill="none"/>
        <path d="M${X(0)} ${Y(0)}L${X(4)} ${Y(10)}H${X(10)}V180H${X(0)}z" fill="#ffcc00" opacity=".25"/>
        <path d="M${X(0)} ${Y(0)}L${X(4)} ${Y(10)}H${X(10)}" stroke="#ff3d5a" stroke-width="5" fill="none" stroke-linejoin="round"/>
        <path d="M46 ${Y(10)}h8" stroke="${ink}" stroke-width="3"/>${lbl(40, Y(10) + 5, "10", { s: 13, a: "end" })}
        ${lbl(26, 14, "v (m/s)", { s: 13, a: "start" })}${lbl(312, 172, "t (s)", { s: 13, a: "end" })}</svg>`;
    },
    tambang() {
      const person = (x, flip) => `<g transform="translate(${x} 0) scale(${flip ? -1 : 1} 1)"><circle cx="0" cy="88" r="12" fill="#ffd6a5" stroke="${ink}" stroke-width="2.5"/><path d="M0 100l-8 34M-8 134l-14 30M-8 134l10 30M-2 112l20 6" stroke="${ink}" stroke-width="5" stroke-linecap="round" fill="none"/></g>`;
      return `<svg viewBox="0 0 340 200"><path d="M40 118H300" stroke="#a0703a" stroke-width="6"/>
        ${person(70, false)}${person(100, false)}${person(240, true)}${person(270, true)}
        <path d="M150 46H40" stroke="#ff3d5a" stroke-width="7" marker-end="url(#ar)"/>${lbl(95, 20, "A: 1.250 N", { s: 15, c: "#ff3d5a" })}
        <path d="M190 46H290" stroke="#2f8cff" stroke-width="6" marker-end="url(#ab)"/>${lbl(245, 20, "B: 1.100 N", { s: 15, c: "#2f8cff" })}
        <path d="M170 105v26" stroke="${ink}" stroke-width="3" stroke-dasharray="4 3"/>
        <defs><marker id="ar" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0L10 5L0 10z" fill="#ff3d5a"/></marker>
        <marker id="ab" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0L10 5L0 10z" fill="#2f8cff"/></marker></defs></svg>`;
    }
  };

  window.ART = A;
})();
