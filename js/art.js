// Ilustrasi: buah, botol (630x1013, rasio sama dengan toples referensi), label, adegan foto
(function () {
  let uid = 0;
  const next = (p) => p + "-" + (++uid);

  function shade(hex, amt) {
    const n = parseInt(hex.slice(1), 16);
    let r = (n >> 16) + amt, g = ((n >> 8) & 255) + amt, b = (n & 255) + amt;
    r = Math.max(0, Math.min(255, r)); g = Math.max(0, Math.min(255, g)); b = Math.max(0, Math.min(255, b));
    return "#" + ((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1);
  }

  // ---------- BUAH ----------
  const FRUITS = {
    berry: (c) => `
      <path d="M50 92C30 80 14 60 16 40c2-14 14-20 34-20s32 6 34 20c2 20-14 40-34 52z" fill="${c}"/>
      <path d="M50 92C30 80 14 60 16 40c1-6 4-11 9-14-4 18 2 42 25 66z" fill="${shade(c, -30)}" opacity=".5"/>
      ${[[34,40],[50,36],[66,40],[28,55],[44,52],[58,54],[72,55],[38,68],[52,68],[64,68],[46,80]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="1.8" ry="2.8" fill="#ffe08a"/>`).join("")}
      <path d="M50 26c-8-10-22-10-28-4 8 0 14 4 18 8-8-2-16 2-18 8 10-4 20-4 28-6 8 2 18 2 28 6-2-6-10-10-18-8 4-4 10-8 18-8-6-6-20-6-28 4z" fill="#3f8a3a"/>
      <path d="M50 26V10" stroke="#3f8a3a" stroke-width="4" stroke-linecap="round"/>`,
    citrus: (c) => `
      <circle cx="50" cy="50" r="44" fill="${c}"/>
      <circle cx="50" cy="50" r="38" fill="#fff4d6"/>
      <circle cx="50" cy="50" r="35" fill="${shade(c, 40)}"/>
      ${Array.from({length:10},(_,i)=>{const a=i*36*Math.PI/180;return `<line x1="50" y1="50" x2="${50+35*Math.cos(a)}" y2="${50+35*Math.sin(a)}" stroke="#fff4d6" stroke-width="2.4"/>`}).join("")}
      <circle cx="50" cy="50" r="5" fill="#fff4d6"/>`,
    mango: (c) => `
      <path d="M30 30c18-22 58-14 62 18 4 30-26 50-50 44C18 86 10 54 30 30z" fill="${c}"/>
      <path d="M30 30c-20 24-12 56 12 62-14-12-22-40-12-62z" fill="${shade(c, -30)}" opacity=".45"/>
      <ellipse cx="62" cy="38" rx="10" ry="6" fill="#fff" opacity=".35" transform="rotate(-30 62 38)"/>
      <path d="M44 24c-2-8 0-14 4-18" stroke="#5b3a1e" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M48 8c14-6 28 0 32 10-14 4-26 0-32-10z" fill="#3f8a3a"/>`,
    watermelon: (c) => `
      <path d="M6 30a44 44 0 0 0 88 0z" fill="#3f8a3a"/>
      <path d="M12 30a38 38 0 0 0 76 0z" fill="#d8f0b8"/>
      <path d="M16 30a34 34 0 0 0 68 0z" fill="${c}"/>
      ${[[32,42],[50,46],[68,42],[40,56],[60,56],[50,64]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="2.2" ry="3.4" fill="#2b1a1a"/>`).join("")}`,
    pineapple: (c) => `
      <circle cx="50" cy="50" r="44" fill="${shade(c, -40)}"/>
      <circle cx="50" cy="50" r="39" fill="${c}"/>
      ${Array.from({length:16},(_,i)=>{const a=i*22.5*Math.PI/180;return `<line x1="${50+10*Math.cos(a)}" y1="${50+10*Math.sin(a)}" x2="${50+37*Math.cos(a)}" y2="${50+37*Math.sin(a)}" stroke="${shade(c, 30)}" stroke-width="2"/>`}).join("")}
      <circle cx="50" cy="50" r="10" fill="#fff3c0"/>`,
    dragon: (c) => `
      <circle cx="50" cy="50" r="44" fill="${c}"/>
      <circle cx="50" cy="50" r="38" fill="${shade(c, -25)}"/>
      ${Array.from({length:40},(_,i)=>{const a=i*2.4,r=6+(i*37%30);return `<ellipse cx="${50+r*Math.cos(a)}" cy="${50+r*Math.sin(a)}" rx="1.3" ry="1.8" fill="#1a0b12"/>`}).join("")}
      <path d="M50 6l6 10-6 2-6-2z M90 40l-8 8-2-6 2-6z M10 60l8-8 2 6-2 6z" fill="#8fc24a"/>`,
    apple: (c) => `
      <path d="M50 26c-12-10-38-8-40 20-2 26 18 48 30 48 6 0 6-3 10-3s4 3 10 3c12 0 32-22 30-48-2-28-28-30-40-20z" fill="${c}"/>
      <path d="M22 40c-6 22 6 44 18 52-10-14-18-30-18-52z" fill="${shade(c, -30)}" opacity=".45"/>
      <ellipse cx="66" cy="42" rx="8" ry="5" fill="#fff" opacity=".35" transform="rotate(-30 66 42)"/>
      <path d="M50 28c0-10 2-16 6-20" stroke="#5b3a1e" stroke-width="3.5" fill="none" stroke-linecap="round"/>
      <path d="M56 14c10-8 24-6 28 2-10 6-22 6-28-2z" fill="#3f8a3a"/>`,
    passion: (c) => `
      <circle cx="50" cy="50" r="44" fill="${c}"/>
      <circle cx="50" cy="50" r="37" fill="#f6efe0"/>
      <circle cx="50" cy="50" r="33" fill="#f3b11e"/>
      ${Array.from({length:22},(_,i)=>{const a=i*2.9,r=5+(i*13%24);return `<circle cx="${50+r*Math.cos(a)}" cy="${50+r*Math.sin(a)}" r="4.2" fill="#ffd36b" opacity=".45"/><circle cx="${50+r*Math.cos(a)}" cy="${50+r*Math.sin(a)}" r="2.4" fill="#2a1a10"/>`}).join("")}`,
    leaf: () => `
      <path d="M50 92C18 72 14 34 50 8c36 26 32 64 0 84z" fill="#4d9a45"/>
      <path d="M50 90V14" stroke="#2f6d2c" stroke-width="2.5"/>
      ${[30,44,58,72].map(y=>`<path d="M50 ${y}l-16 -10 M50 ${y}l16 -10" stroke="#2f6d2c" stroke-width="2"/>`).join("")}`
  };
  const fruitInner = (type, color) => (FRUITS[type] || FRUITS.citrus)(color || "#f39200");
  function fruit(type, color) {
    return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${fruitInner(type, color)}</svg>`;
  }

  // ---------- TOPLES JUS ----------
  // viewBox 630 x 1013 — proporsi & area label sama dengan toples referensi
  // Label: y 0.27–0.87 dari tinggi, lebar 0.885 dari lebar (dipakai juga label 3D)
  const LABEL = { top: 273, bottom: 881, left: 36, right: 594 };
  const BODY = "M112 214h406c8 0 14 6 14 14v18c44 8 70 30 70 74v600c0 46-34 80-80 80H108c-46 0-80-34-80-80V320c0-44 26-66 70-74v-18c0-8 6-14 14-14z";

  // pola buah gelap di latar label (siluet seperti label referensi)
  function blobs(seed, w, h, n) {
    const out = []; let s = seed;
    const r = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
    for (let i = 0; i < n; i++) out.push({ x: r() * w, y: r() * h, r: 40 + r() * 90 });
    return out;
  }

  function staticLabel(p) {
    const cx = 315, L = LABEL, w = L.right - L.left, h = L.bottom - L.top;
    const bg = shade(p.liquid, -18), dark = shade(p.liquid, -52);
    const fs = p.short.length > 7 ? 92 : 118;
    return `
    <g class="bottle-label">
      <rect x="${L.left}" y="${L.top}" width="${w}" height="${h}" fill="${bg}"/>
      ${blobs(p.slug.length * 7, w, h, 9).map(b => `<circle cx="${L.left + b.x}" cy="${L.top + b.y}" r="${b.r}" fill="${dark}" opacity=".55"/>`).join("")}
      <text x="${cx}" y="${L.top + 120}" text-anchor="middle" font-family="'Playfair Display', serif" font-size="66" fill="#fdf3eb">RUMA BUAH</text>
      <text x="${cx}" y="${L.top + 172}" text-anchor="middle" font-family="'Playfair Display', serif" font-style="italic" font-size="44" fill="#fdf3eb">jus alami</text>
      <text x="${cx}" y="${L.top + 236}" text-anchor="middle" font-family="Jost, sans-serif" font-size="26" letter-spacing="6" fill="#fdf3eb">${p.category.toUpperCase()}</text>
      <text x="${cx}" y="${L.top + 236 + fs}" text-anchor="middle" font-family="'Playfair Display', serif" font-size="${fs}" fill="#fdf3eb">${p.short.toUpperCase()}</text>
      <g transform="translate(${cx - 46} ${L.top + 410}) scale(.92)"><circle cx="50" cy="50" r="50" fill="#fdf3eb"/><g transform="translate(14 14) scale(.72)">${fruitInner(p.fruit, p.fruitColor)}</g></g>
      <text x="${cx}" y="${L.top + 560}" text-anchor="middle" font-family="Jost, sans-serif" font-size="28" letter-spacing="4" fill="#fdf3eb">${p.sizes[0]}</text>
    </g>`;
  }

  function bottle(p, opts = {}) {
    const g = next("liq"), gl = next("gls"), cl = next("clip"), cap = next("cap");
    return `
<svg class="bottle-svg" viewBox="0 0 630 1013" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Botol ${p.name}" preserveAspectRatio="xMidYMid meet">
  <defs>
    <linearGradient id="${g}" x1="0" x2="1">
      <stop offset="0" stop-color="${shade(p.liquid, -45)}"/>
      <stop offset=".35" stop-color="${p.liquid}"/>
      <stop offset=".62" stop-color="${p.liquid2}"/>
      <stop offset="1" stop-color="${shade(p.liquid, -55)}"/>
    </linearGradient>
    <linearGradient id="${gl}" x1="0" x2="1">
      <stop offset="0" stop-color="#fff" stop-opacity="0"/>
      <stop offset=".12" stop-color="#fff" stop-opacity=".45"/>
      <stop offset=".22" stop-color="#fff" stop-opacity="0"/>
      <stop offset=".86" stop-color="#fff" stop-opacity="0"/>
      <stop offset=".93" stop-color="#fff" stop-opacity=".25"/>
      <stop offset="1" stop-color="#fff" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="${cap}" x1="0" x2="1">
      <stop offset="0" stop-color="#4f1219"/>
      <stop offset=".3" stop-color="#8a2f3b"/>
      <stop offset=".55" stop-color="#762530"/>
      <stop offset="1" stop-color="#3f0e14"/>
    </linearGradient>
    <clipPath id="${cl}"><path d="${BODY}"/></clipPath>
  </defs>
  <path d="M100 40c0-18 14-30 32-30h366c18 0 32 12 32 30v160c0 10-8 18-18 18H118c-10 0-18-8-18-18z" fill="url(#${cap})"/>
  ${Array.from({length:22},(_,i)=>`<rect x="${122+i*18}" y="34" width="4" height="168" rx="2" fill="#000" opacity=".16"/>`).join("")}
  <rect x="100" y="186" width="430" height="10" fill="#000" opacity=".18"/>
  <g clip-path="url(#${cl})">
    <rect x="0" y="210" width="630" height="803" fill="url(#${g})"/>
    <rect x="0" y="210" width="630" height="26" fill="#fff" opacity=".22"/>
    ${opts.label === false ? "" : staticLabel(p)}
    <rect x="0" y="210" width="630" height="803" fill="url(#${gl})"/>
  </g>
  <path d="${BODY}" fill="none" stroke="#000" stroke-opacity=".12" stroke-width="4"/>
</svg>`;
  }

  // Tekstur label untuk silinder 3D (dibungkus mengelilingi toples, seperti referensi)
  function drawLabelTexture(p) {
    const W = 2048, H = 782;
    const c = document.createElement("canvas");
    c.width = W; c.height = H;
    const x = c.getContext("2d");
    x.fillStyle = shade(p.liquid, -18); x.fillRect(0, 0, W, H);
    x.fillStyle = shade(p.liquid, -52); x.globalAlpha = .55;
    blobs(p.slug.length * 7, W, H, 26).forEach(b => { x.beginPath(); x.arc(b.x, b.y, b.r * 1.3, 0, Math.PI * 2); x.fill(); });
    x.globalAlpha = 1;
    const front = Math.round(W * 0.5556), cream = "#fdf3eb";
    x.textAlign = "center"; x.fillStyle = cream;
    x.font = "400 92px 'Playfair Display', serif"; x.fillText("RUMA BUAH", front, 160);
    x.font = "italic 400 60px 'Playfair Display', serif"; x.fillText("jus alami", front, 232);
    x.font = "500 34px Jost, sans-serif"; spaced(x, p.category.toUpperCase(), front, 318, 9);
    const fs = p.short.length > 7 ? 128 : 168;
    x.font = `400 ${fs}px 'Playfair Display', serif`; x.fillText(p.short.toUpperCase(), front, 318 + fs + 6);
    x.beginPath(); x.arc(front, 610, 58, 0, Math.PI * 2); x.fill();
    x.font = "500 38px Jost, sans-serif"; spaced(x, p.sizes[0], front, 740, 6);
    // sisi samping: komposisi & keterangan (terlihat saat label berputar)
    const side = (cx, title, body) => {
      x.fillStyle = cream; x.font = "600 30px Jost, sans-serif"; spaced(x, title, cx, 150, 6);
      x.font = "400 32px Jost, sans-serif"; wrap(x, body, cx, 215, 400, 46);
    };
    side(Math.round(W * 0.24), "KOMPOSISI", p.ingredients);
    side(Math.round(W * 0.86), "100% BUAH", `Tanpa gula tambahan. Tanpa pengawet. Simpan dingin 2–6°C. Masa simpan ${p.shelf}. Kocok sebelum diminum.`);
    // tabel kecil di sisi kiri bawah, gaya label belakang
    x.strokeStyle = cream; x.lineWidth = 2;
    x.strokeRect(Math.round(W * 0.24) - 200, 470, 400, 220);
    x.font = "500 26px Jost, sans-serif"; x.textAlign = "left";
    [["Energi", "48 kkal"], ["Gula alami", "10 g"], ["Vitamin C", "35 mg"]].forEach(([k, v], i) => {
      const yy = 530 + i * 64, lx = Math.round(W * 0.24) - 180;
      x.fillText(k, lx, yy); x.textAlign = "right"; x.fillText(v, lx + 360, yy); x.textAlign = "left";
      if (i < 2) { x.beginPath(); x.moveTo(lx, yy + 22); x.lineTo(lx + 360, yy + 22); x.stroke(); }
    });
    x.textAlign = "center";
    // ikon buah sederhana di dalam lingkaran
    x.fillStyle = p.fruitColor; x.beginPath(); x.arc(front, 610, 40, 0, Math.PI * 2); x.fill();
    x.fillStyle = shade(p.fruitColor, 50); x.beginPath(); x.arc(front - 12, 598, 12, 0, Math.PI * 2); x.fill();
    return c;
  }
  function spaced(x, t, cx, y, sp) {
    const chars = [...t]; const w = chars.reduce((a, ch) => a + x.measureText(ch).width + sp, -sp);
    let px = cx - w / 2; x.textAlign = "left";
    chars.forEach(ch => { x.fillText(ch, px, y); px += x.measureText(ch).width + sp; });
    x.textAlign = "center";
  }
  function wrap(x, t, cx, y, maxW, lh) {
    const words = t.split(" "); let line = "";
    words.forEach(w => { const test = line ? line + " " + w : w; if (x.measureText(test).width > maxW) { x.fillText(line, cx, y); y += lh; line = w; } else line = test; });
    if (line) x.fillText(line, cx, y);
  }

  // ---------- ADEGAN (pengganti foto) ----------
  function scene(p, v) {
    const W = 1600, H = 1000;
    const fr = (x, y, s, r, t, c) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s}) translate(-50 -50)">${fruitInner(t, c || p.fruitColor)}</g>`;
    const bottleG = (x, y, s, r) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s}) translate(-315 -506)">${bottle(p).replace(/<svg[^>]*>|<\/svg>/g, "")}</g>`;
    let body = "";
    if (v === 0) {
      body = `
        <rect width="${W}" height="${H}" fill="${p.bg}"/>
        <rect y="${H * .68}" width="${W}" height="${H * .32}" fill="${shade(p.bg, -18)}"/>
        <ellipse cx="${W/2}" cy="${H*.86}" rx="360" ry="40" fill="${shade(p.bg, -40)}" opacity=".35"/>
        ${fr(330,700,3.2,-20,p.fruit)}${fr(1260,720,2.6,25,p.fruit)}${fr(1180,300,1.8,-35,"leaf")}${fr(300,280,1.4,20,p.fruit)}
        ${bottleG(W/2,H*.5,.78,-4)}`;
    } else if (v === 1) {
      body = `
        <rect width="${W}" height="${H}" fill="${p.liquid}"/>
        <rect y="${H*0.64}" width="${W}" height="${H*0.36}" fill="${shade(p.liquid,-34)}"/>
        ${Array.from({length:8},(_,i)=>fr(110+i*196, 860 - (i%2)*60, 2.1, i*40, p.fruit)).join("")}
        ${bottleG(600,470,.62,0)}${bottleG(1000,500,.56,8)}
        <circle cx="1360" cy="200" r="92" fill="#fdf3eb" opacity=".9"/>`;
    } else {
      body = `
        <rect width="${W}" height="${H}" fill="#fdf3eb"/>
        <path d="M0 ${H} C 300 560 700 760 900 470 S 1400 200 ${W} 330 V ${H}z" fill="${p.bg}"/>
        ${fr(1000,470,7,-12,p.fruit)}
        ${bottleG(470,520,.74,-10)}
        ${fr(1380,820,2,30,"leaf")}${fr(190,200,1.6,-10,p.fruit)}`;
    }
    return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${body}</svg>`;
  }

  // Adegan besar untuk sampul hero beranda
  function heroScene(products) {
    const W = 1600, H = 1300;
    const bottleG = (p, x, y, s, r) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s}) translate(-315 -506)">${bottle(p).replace(/<svg[^>]*>|<\/svg>/g, "")}</g>`;
    const fr = (x, y, s, r, t, c) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s}) translate(-50 -50)">${fruitInner(t, c)}</g>`;
    return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect width="${W}" height="${H}" fill="#f6c27a"/>
      <rect y="${H*.62}" width="${W}" height="${H*.38}" fill="#e9a04f"/>
      <rect y="${H*.62}" width="${W}" height="16" fill="#d88a3a"/>
      ${[0,1,2,3,4,5].map(i=>`<rect x="${i*280+40}" y="${H*.62+60}" width="220" height="${H*.38}" fill="#e39647" opacity=".55"/>`).join("")}
      ${fr(180,860,3,-12,"citrus","#f39200")}${fr(1420,880,3.4,22,"watermelon","#f0566a")}${fr(1300,640,1.8,-20,"leaf")}${fr(330,600,1.6,30,"berry","#d8323f")}
      ${fr(820,900,2.2,0,"dragon","#d6237a")}${fr(1060,940,1.8,40,"pineapple","#e9b81f")}
      ${bottleG(products[0],520,560,.62,-6)}${bottleG(products[1],800,540,.68,0)}${bottleG(products[5],1080,570,.6,7)}
    </svg>`;
  }

  window.ART = { fruit, bottle, scene, heroScene, shade, drawLabelTexture, LABEL };
})();
