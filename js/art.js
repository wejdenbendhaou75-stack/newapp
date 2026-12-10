// =====================================
// ART.JS — illustrations vectorielles (SVG) propres à chaque formation
// et à chaque domaine. Aucune image externe : tout fonctionne hors ligne.
// Pour utiliser une photo à la place : ajouter  image: "img/xxx.jpg"  dans courses.js
// =====================================

const Art = (() => {

    // [début du dégradé, fin du dégradé, couleur d'accent]
    const THEMES = {
        "Informatique": ["#1d1470", "#6c47ff", "#22d3ee"],
        "Business": ["#7c2d12", "#f97316", "#fde047"],
        "Design": ["#7a0f45", "#ec4899", "#c4b5fd"],
        "Langues": ["#064e3b", "#10b981", "#fef08a"]
    };

    // ----- Petites briques de dessin -----
    const r = (x, y, w, h, f, rx = 4, op = 1) =>
        `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}" opacity="${op}"/>`;
    const c = (x, y, rad, f, op = 1) =>
        `<circle cx="${x}" cy="${y}" r="${rad}" fill="${f}" opacity="${op}"/>`;
    const ln = (x, y, w, f, h = 6) => r(x, y, w, h, f, 3);
    const t = (x, y, txt, size, f, extra = "") =>
        `<text x="${x}" y="${y}" font-size="${size}" fill="${f}" font-weight="800" font-family="Segoe UI, system-ui, sans-serif" ${extra}>${txt}</text>`;
    const mono = (x, y, txt, size, f) =>
        `<text x="${x}" y="${y}" font-size="${size}" fill="${f}" font-weight="700" font-family="Consolas, 'Courier New', monospace">${txt}</text>`;
    const star = (x, y, s, f, op = 1) =>
        `<path d="M${x} ${y - s}Q${x} ${y} ${x + s} ${y}Q${x} ${y} ${x} ${y + s}Q${x} ${y} ${x - s} ${y}Q${x} ${y} ${x} ${y - s}Z" fill="${f}" opacity="${op}"/>`;
    const win = (x, y, w, h, dark) =>
        r(x, y, w, h, dark ? "#0f172a" : "#ffffff", 12) +
        r(x, y, w, 24, dark ? "#1e293b" : "#ede9fe", 12) + r(x, y + 12, w, 12, dark ? "#1e293b" : "#ede9fe", 0) +
        c(x + 15, y + 12, 4, "#f87171") + c(x + 29, y + 12, 4, "#fbbf24") + c(x + 43, y + 12, 4, "#34d399");
    const bubble = (x, y, w, h, f, tailLeft) =>
        r(x, y, w, h, f, 16) +
        `<path d="${tailLeft ? `M${x + 20} ${y + h - 2}l-10 18 24 -16z` : `M${x + w - 20} ${y + h - 2}l10 18 -24 -16z`}" fill="${f}"/>`;

    // ----- Une scène par formation (viewBox 400 x 250) -----
    const scenes = {

        1: a => win(36, 36, 220, 160, true) +
            ln(54, 76, 46, "#f472b6") + ln(106, 76, 76, "#93c5fd") + ln(70, 94, 96, "#a7f3d0") +
            ln(70, 112, 62, "#fde68a") + ln(70, 130, 118, "#93c5fd") + ln(54, 148, 40, "#f472b6") + ln(54, 166, 84, "#a7f3d0") +
            r(200, 92, 160, 122, "#fff", 14) + r(213, 105, 134, 46, a, 9) + ln(213, 163, 96, "#cbd5e1") +
            ln(213, 179, 116, "#e2e8f0") + r(213, 195, 54, 12, "#6c47ff", 6) +
            mono(298, 64, "&lt;/&gt;", 40, "#fff") + star(60, 222, 10, "#fff", .9),

        2: a => win(40, 40, 230, 165, true) +
            ln(58, 80, 40, "#c084fc") + ln(104, 80, 90, "#fde68a") + ln(74, 98, 120, "#93c5fd") + ln(74, 116, 80, "#a7f3d0") +
            ln(74, 134, 130, "#f9a8d4") + ln(58, 152, 36, "#c084fc") + ln(58, 170, 96, "#fde68a") + r(160, 168, 3, 14, a, 1) +
            r(250, 90, 100, 100, "#facc15", 24) + t(274, 160, "JS", 52, "#1e1b4b") +
            mono(300, 62, "{ }", 34, "#fff") + star(60, 225, 10, a),

        3: a => win(36, 52, 210, 140, true) +
            mono(54, 96, "&gt;&gt;&gt; print(\"Salut\")", 13, "#a7f3d0") + mono(54, 118, "Salut", 13, "#fff") +
            mono(54, 140, "&gt;&gt;&gt; 2 + 3", 13, "#a7f3d0") + mono(54, 162, "5", 13, "#fff") + r(54, 172, 8, 12, a, 1) +
            r(236, 60, 88, 88, "#3b82f6", 28) + r(280, 104, 88, 88, "#facc15", 28) +
            c(262, 86, 6, "#fff") + c(346, 168, 6, "#1e1b4b") + star(350, 50, 12, "#fff", .9),

        4: a => win(120, 24, 160, 66, false) + ln(134, 58, 80, "#c4b5fd") + ln(134, 72, 110, "#e2e8f0") +
            `<path d="M200 94v14m-6-6l6 8 6-8" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` +
            r(120, 114, 160, 42, "#fff", 12) + c(142, 135, 6, "#34d399") + c(160, 135, 6, a) + ln(182, 132, 80, "#cbd5e1") +
            `<path d="M200 160v10m-6-4l6 8 6-8" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` +
            `<ellipse cx="200" cy="198" rx="52" ry="12" fill="#e0e7ff"/><rect x="148" y="198" width="104" height="30" fill="#fff"/>` +
            `<ellipse cx="200" cy="228" rx="52" ry="12" fill="#fff"/><ellipse cx="200" cy="198" rx="52" ry="12" fill="#c7d2fe"/>` +
            r(40, 50, 58, 28, a, 14) + t(55, 69, "UI", 16, "#1e1b4b") + r(302, 124, 62, 28, a, 14) + t(314, 143, "API", 16, "#1e1b4b") +
            r(40, 190, 62, 28, a, 14) + t(52, 209, "SQL", 16, "#1e1b4b"),

        5: a => `<path d="M52 128L128 90V172L52 150Z" fill="#fff"/>` + r(44, 124, 14, 30, "#e2e8f0", 4) + r(70, 160, 22, 38, "#e2e8f0", 6) +
            `<path d="M146 112Q168 131 146 150M160 98Q196 131 160 164" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>` +
            r(214, 70, 150, 134, "#fff", 16) + r(230, 154, 22, 34, "#fed7aa", 5) + r(262, 134, 22, 54, "#fdba74", 5) +
            r(294, 112, 22, 76, a, 5) + r(326, 90, 22, 98, "#f97316", 5) +
            `<path d="M230 140L262 118L294 126L346 82" stroke="#14112b" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` +
            r(300, 28, 54, 36, "#fff", 18) + t(317, 54, "♥", 22, "#ef4444") + c(70, 60, 22, "#fff", .9) + t(60, 70, "@", 26, "#f97316"),

        6: a => r(42, 36, 316, 178, "#fff", 16) + [0, 1, 2, 3, 4].map(i => r(60 + i * 56, 52, 40, 8, "#e2e8f0", 4)).join("") +
            ln(60, 82, 60, "#cbd5e1") + r(130, 78, 90, 14, "#6c47ff", 7) +
            ln(60, 112, 60, "#cbd5e1") + r(176, 108, 100, 14, a, 7) +
            ln(60, 142, 60, "#cbd5e1") + r(230, 138, 80, 14, "#f97316", 7) +
            ln(60, 172, 60, "#cbd5e1") + r(262, 168, 70, 14, "#10b981", 7) +
            c(236, 85, 9, "#10b981") + `<path d="M231 85l4 4 7-8" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>` +
            r(318, 20, 4, 36, "#fff", 2) + `<path d="M322 22h34l-8 10 8 10h-34z" fill="${a}"/>`,

        7: a => c(76, 88, 30, "#fff") + r(64, 116, 24, 12, "#e2e8f0", 4) + r(68, 130, 16, 6, "#cbd5e1", 3) + `<path d="M68 84l8 12 8-12" stroke="${a}" stroke-width="4" fill="none" stroke-linecap="round"/>` +
            c(330, 70, 18, "#fff", .25) + c(60, 200, 24, "#fff", .18) +
            `<g transform="rotate(36 205 125)"><path d="M205 30C238 62 242 124 226 172H184C168 124 172 62 205 30Z" fill="#fff"/><circle cx="205" cy="96" r="16" fill="${a}"/><path d="M186 140L158 186L192 172Z" fill="${a}"/><path d="M224 140L252 186L218 172Z" fill="${a}"/><path d="M196 174Q205 222 214 174Z" fill="#fde047"/></g>` +
            `<path d="M60 220Q130 200 190 205" stroke="#fff" stroke-width="3" fill="none" stroke-dasharray="2 10" stroke-linecap="round"/>` +
            star(340, 150, 14, "#fff", .9) + star(110, 40, 9, "#fff", .8),

        8: a => r(54, 40, 118, 172, "#fff", 16) + r(68, 54, 90, 36, "#14112b", 8) + t(94, 80, "1 250", 24, "#a7f3d0") +
            [0, 1, 2].map(i => [0, 1, 2, 3].map(j => r(68 + i * 32, 102 + j * 26, 26, 20, j === 3 && i === 2 ? "#f97316" : "#e2e8f0", 6)).join("")).join("") +
            r(196, 62, 156, 146, "#fff", 12) + r(196, 62, 156, 26, "#fff7ed", 12) + r(196, 76, 156, 12, "#fff7ed", 0) +
            ln(208, 72, 40, "#9a3412", 8) + ln(300, 72, 40, "#9a3412", 8) +
            [0, 1, 2, 3, 4].map(i => ln(208, 104 + i * 20, 52, "#cbd5e1") + ln(296, 104 + i * 20, 44, i % 2 ? "#fdba74" : "#e2e8f0")).join("") +
            c(340, 46, 20, a) + t(329, 52, "DT", 14, "#7c2d12") + c(300, 36, 12, "#fff", .6),

        9: a => c(142, 128, 76, "#fff") + c(190, 170, 16, "rgba(0,0,0,.25)") +
            c(104, 92, 14, "#ec4899") + c(142, 70, 14, "#facc15") + c(182, 84, 14, "#22d3ee") + c(110, 136, 14, "#8b5cf6") + c(126, 174, 14, "#10b981") +
            `<path d="M300 44L334 106L318 176H282L266 106Z" fill="#fff"/><circle cx="300" cy="118" r="9" fill="${a}"/><path d="M300 127V176" stroke="${a}" stroke-width="4"/>` +
            `<path d="M342 190l16 28h-32z" fill="#fde047"/>` + c(262, 200, 14, "#fff", .9) + r(212, 196, 30, 30, a, 6) + star(236, 44, 11, "#fff", .9) +
            r(262, 216, 90, 10, "#fff", 5, .5),

        10: a => r(60, 32, 96, 178, "#fff", 20) + r(72, 52, 72, 24, a, 8) + r(72, 86, 72, 40, "#ede9fe", 8) + r(72, 134, 34, 28, "#e2e8f0", 6) + r(110, 134, 34, 28, "#e2e8f0", 6) + r(72, 172, 72, 18, "#6c47ff", 9) +
            win(176, 70, 186, 124, false) + r(190, 102, 70, 52, "#e2e8f0", 8) + `<path d="M190 102L260 154M260 102L190 154" stroke="#cbd5e1" stroke-width="2"/>` +
            ln(272, 106, 76, "#cbd5e1") + ln(272, 122, 56, "#e2e8f0") + r(272, 140, 44, 14, a, 7) + ln(190, 168, 150, "#e2e8f0") +
            `<path d="M312 150V182l9-8 8 18 8-4-8-17 12-1z" fill="#fff" stroke="#14112b" stroke-width="2.5" stroke-linejoin="round"/>` +
            `<g transform="rotate(8 350 50)">${r(326, 24, 44, 44, "#fde047", 4)}${ln(334, 36, 28, "#a16207", 4)}${ln(334, 46, 20, "#a16207", 4)}</g>`,

        11: a => bubble(46, 42, 160, 62, "#fff", true) + t(70, 85, "Hello!", 32, "#14112b") +
            bubble(176, 124, 180, 62, a, false) + t(194, 164, "Nice to meet you", 19, "#14112b") +
            `<circle cx="326" cy="62" r="34" fill="none" stroke="#fff" stroke-width="4"/><ellipse cx="326" cy="62" rx="14" ry="34" fill="none" stroke="#fff" stroke-width="3"/><path d="M292 62h68M298 44h56M298 80h56" stroke="#fff" stroke-width="3"/>` +
            `<g transform="translate(46 150)"><rect width="76" height="48" rx="6" fill="#1d4ed8"/><path d="M0 0L76 48M76 0L0 48" stroke="#fff" stroke-width="9"/><path d="M0 0L76 48M76 0L0 48" stroke="#ef4444" stroke-width="3"/><rect x="30" width="16" height="48" fill="#fff"/><rect y="16" width="76" height="16" fill="#fff"/><rect x="33" width="10" height="48" fill="#ef4444"/><rect y="19" width="76" height="10" fill="#ef4444"/></g>` +
            star(150, 214, 10, "#fff", .9),

        12: a => bubble(46, 38, 164, 62, "#fff", true) + t(68, 81, "Bonjour !", 30, "#14112b") +
            bubble(190, 112, 150, 56, a, false) + t(210, 148, "Ça va ?", 28, "#14112b") +
            `<clipPath id="frFlag"><rect x="46" y="150" width="90" height="56" rx="8"/></clipPath><g clip-path="url(#frFlag)"><rect x="46" y="150" width="30" height="56" fill="#1d4ed8"/><rect x="76" y="150" width="30" height="56" fill="#fff"/><rect x="106" y="150" width="30" height="56" fill="#ef4444"/></g>` +
            `<path d="M268 196L318 186L368 196V226L318 216L268 226Z" fill="#fff"/><path d="M318 186V216" stroke="#cbd5e1" stroke-width="3"/>` + ln(280, 200, 28, "#cbd5e1", 4) + ln(328, 200, 28, "#cbd5e1", 4) +
            star(340, 50, 13, "#fff", .9)
    };

    // Dessine l'illustration d'un cours.
    // opts.bare = true : sans fond (pour les cadres en arche de l'accueil)
    function course(courseData, opts = {}) {
        if (courseData.image && !opts.bare) {
            return `<img class="cover-img" src="${ROOT}${courseData.image}" alt="" loading="lazy">`;
        }
        const [c1, c2, accent] = THEMES[courseData.domain] || THEMES["Informatique"];
        const gid = "bg" + courseData.domain.slice(0, 3) + courseData.id;
        const scene = (scenes[courseData.id] || scenes[1])(accent);
        const label = Shell.esc(courseData.title);
        const background = opts.bare ? "" : `
            <defs><linearGradient id="${gid}" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs>
            <rect width="400" height="250" fill="url(#${gid})"/>
            ${c(360, 20, 100, "#fff", .08)}${c(20, 240, 90, "#fff", .07)}
            ${Array.from({ length: 18 }, (_, i) => c(300 + (i % 6) * 12, 214 + Math.floor(i / 6) * 12, 1.8, "#fff", .35)).join("")}`;
        return `<svg class="cover-svg" viewBox="0 0 400 250" preserveAspectRatio="xMidYMid ${opts.bare ? "meet" : "slice"}" role="img" aria-label="Illustration : ${label}">${background}${scene}</svg>`;
    }

    // Illustration d'un domaine : on réutilise la scène de sa formation vedette.
    const FEATURED = { "Informatique": 2, "Business": 5, "Design": 9, "Langues": 11 };
    function domain(name, opts) {
        const base = courses.find(x => x.id === FEATURED[name]) || courses[0];
        return course(base, opts);
    }

    function gradient(name) {
        const [c1, c2] = THEMES[name] || THEMES["Informatique"];
        return `linear-gradient(135deg, ${c1}, ${c2})`;
    }

    return { course, domain, gradient, star };
})();
