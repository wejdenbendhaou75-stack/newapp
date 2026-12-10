// =====================================
// COMMON.JS — authentification simulée, navigation, pied de page,
// illustrations de cours. À charger dans le <head> de chaque page.
//
// ATTENTION : l'authentification est SIMULÉE (LocalStorage, pas de serveur).
// Elle sert à la démonstration et n'offre aucune sécurité réelle.
// =====================================

const ROOT = new URL("../", document.currentScript.src).href;
const LOGIN_URL = ROOT + "pages/connexion.html";

const Auth = (() => {
    const USERS = "skillAcademyUsers";
    const SESSION = "skillAcademySession";

    const read = (k, f) => { try { return JSON.parse(localStorage.getItem(k)) ?? f; } catch (e) { return f; } };

    // Hachage pédagogique (non sécurisé) : le mot de passe n'est pas stocké en clair
    const hash = (text) => {
        let h = 5381;
        for (const c of text) h = ((h << 5) + h + c.charCodeAt(0)) >>> 0;
        return h.toString(16);
    };

    return {
        users: () => read(USERS, {}),

        current() {
            const email = localStorage.getItem(SESSION);
            return email ? (this.users()[email] || null) : null;
        },

        // Clé LocalStorage propre à l'utilisateur connecté
        key(base) {
            const u = this.current();
            return u ? base + ":" + u.email : base;
        },

        register(name, email, password) {
            email = email.trim().toLowerCase();
            const users = this.users();
            if (users[email]) return { ok: false, error: "Un compte existe déjà avec cet e-mail." };
            users[email] = { name: name.trim(), email, hash: hash(email + password), created: new Date().toISOString() };
            localStorage.setItem(USERS, JSON.stringify(users));
            localStorage.setItem(SESSION, email);
            return { ok: true };
        },

        login(email, password) {
            email = email.trim().toLowerCase();
            const user = this.users()[email];
            if (!user) return { ok: false, error: "Aucun compte ne correspond à cet e-mail." };
            if (user.hash !== hash(email + password)) return { ok: false, error: "Mot de passe incorrect." };
            localStorage.setItem(SESSION, email);
            return { ok: true };
        },

        updateName(name) {
            const users = this.users();
            const u = this.current();
            if (!u) return false;
            users[u.email].name = name.trim();
            localStorage.setItem(USERS, JSON.stringify(users));
            return true;
        },

        changePassword(oldPassword, newPassword) {
            const users = this.users();
            const u = this.current();
            if (!u || u.hash !== hash(u.email + oldPassword)) return { ok: false, error: "Mot de passe actuel incorrect." };
            users[u.email].hash = hash(u.email + newPassword);
            localStorage.setItem(USERS, JSON.stringify(users));
            return { ok: true };
        },

        // Supprime le compte et toutes ses données locales
        deleteAccount() {
            const u = this.current();
            if (!u) return;
            const users = this.users();
            delete users[u.email];
            localStorage.setItem(USERS, JSON.stringify(users));
            Object.keys(localStorage).filter(k => k.endsWith(":" + u.email)).forEach(k => localStorage.removeItem(k));
            this.logout();
        },

        logout() {
            localStorage.removeItem(SESSION);
            location.href = LOGIN_URL;
        }
    };
})();

// ----- Protection des pages -----
const onLoginPage = location.pathname.endsWith("connexion.html");
if (!Auth.current() && !onLoginPage) location.replace(LOGIN_URL);
if (Auth.current() && onLoginPage) location.replace(ROOT + "index.html");


// Active l'animation d'apparition (le contenu reste visible si JavaScript échoue)
document.documentElement.classList.add("js-reveal");

const Shell = {

    esc(text) {
        const d = document.createElement("div");
        d.textContent = text;
        return d.innerHTML;
    },

    initials(name) {
        return name.split(/\s+/).filter(Boolean).slice(0, 2).map(w => w[0].toUpperCase()).join("") || "?";
    },

    // Lecture d'une donnée de l'utilisateur connecté
    read(base, fallback) {
        try { return JSON.parse(localStorage.getItem(Auth.key(base))) ?? fallback; }
        catch (e) { return fallback; }
    },

    // Certificat : tous les modules terminés ET un quiz réussi (>= 50 %)
    certificateStatus(course) {
        const p = this.read("skillAcademyProgress", {})[course.id];
        const done = p ? p.completedModules.length : 0;
        const scores = this.read("skillAcademyAttempts", []).filter(a => a.courseId === course.id).map(a => a.percentage);
        const best = Math.max(0, ...scores);
        const enrolled = !!(p && p.enrolled);
        return { done, best, enrolled, eligible: enrolled && done >= course.modules && best >= 50 };
    },

    // Données de démonstration pour l'utilisateur connecté
    seedDemo() {
        const day = n => new Date(Date.now() - n * 86400000).toISOString();
        localStorage.setItem(Auth.key("skillAcademyProgress"), JSON.stringify({
            1: { enrolled: true, completedModules: [0, 1, 2, 3, 4] },
            2: { enrolled: true, completedModules: [0, 1, 2] },
            3: { enrolled: true, completedModules: [] },
            5: { enrolled: true, completedModules: [0, 1, 2, 3] },
            9: { enrolled: true, completedModules: [0] }
        }));
        localStorage.setItem(Auth.key("skillAcademyAttempts"), JSON.stringify([
            { courseId: 1, courseTitle: "HTML et CSS pour débutants", score: 3, total: 5, percentage: 60, date: day(6) },
            { courseId: 1, courseTitle: "HTML et CSS pour débutants", score: 5, total: 5, percentage: 100, date: day(4) },
            { courseId: 2, courseTitle: "JavaScript moderne", score: 2, total: 5, percentage: 40, date: day(2) },
            { courseId: 5, courseTitle: "Marketing digital", score: 4, total: 5, percentage: 80, date: day(1) }
        ]));
        localStorage.setItem(Auth.key("skillAcademyGoal"), "3");
    },

    // Illustration d'un cours (voir art.js)
    cover(course) {
        return Art.course(course);
    }
};


// ----- Navigation : menu utilisateur, menu mobile, pied de page -----
document.addEventListener("DOMContentLoaded", function () {
    const user = Auth.current();

    // Textes dynamiques : <span data-user-name>, <span data-user-initials>
    if (user) {
        document.querySelectorAll("[data-user-name]").forEach(el => el.textContent = user.name.split(" ")[0]);
        document.querySelectorAll("[data-user-fullname]").forEach(el => el.textContent = user.name);
        document.querySelectorAll("[data-user-initials]").forEach(el => el.textContent = Shell.initials(user.name));
    }

    const navbar = document.querySelector(".navbar");
    if (navbar && user) {
        const button = navbar.querySelector(".nav-button");
        const menu = document.createElement("div");
        menu.className = "user-menu";
        menu.innerHTML = `
            <a class="user-chip" href="${ROOT}pages/profil.html" title="Mon profil">
                <span class="avatar">${Shell.esc(Shell.initials(user.name))}</span>
                <span class="user-name">${Shell.esc(user.name.split(" ")[0])}</span>
            </a>
            <button type="button" class="logout-btn">Déconnexion</button>`;
        if (button) button.replaceWith(menu); else navbar.appendChild(menu);
        menu.querySelector(".logout-btn").addEventListener("click", () => Auth.logout());
    }

    // Méga-menu « Formations » : catégories + formations populaires
    const formationsLink = navbar && navbar.querySelector('.nav-links a[href$="formations.html"]');
    if (formationsLink && typeof courses !== "undefined" && typeof Art !== "undefined") {
        const icons = { "Informatique": "💻", "Business": "📊", "Design": "🎨", "Langues": "🌍" };
        const li = formationsLink.closest("li");
        li.classList.add("has-menu");
        li.insertAdjacentHTML("beforeend", `
            <div class="mega">
                <div class="mega-col">
                    <p class="mega-title">Catégories</p>
                    ${Object.keys(icons).map(d => `
                        <a class="mega-row" href="${ROOT}pages/formations.html?domain=${d}">
                            <span class="mega-icon">${icons[d]}</span>${d}
                            <small>${courses.filter(c => c.domain === d).length}</small>
                        </a>`).join("")}
                    <a class="mega-all" href="${ROOT}pages/formations.html">Voir toutes les formations →</a>
                </div>
                <div class="mega-col">
                    <p class="mega-title">Formations populaires</p>
                    ${courses.filter(c => c.popular).slice(0, 4).map(c => `
                        <a class="mega-course" href="${ROOT}pages/detail.html?id=${c.id}">
                            <span class="mega-thumb">${Art.course(c)}</span>
                            <span><strong>${Shell.esc(c.title)}</strong><small>${c.level} · ${c.duration} h</small></span>
                        </a>`).join("")}
                </div>
            </div>`);
    }

    // Apparition douce des éléments au défilement
    const revealItems = document.querySelectorAll("[data-reveal]");
    if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver(entries => entries.forEach(e => {
            if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
        }), { threshold: 0.12 });
        revealItems.forEach((el, i) => { el.style.transitionDelay = (i % 4) * 70 + "ms"; io.observe(el); });
    } else {
        revealItems.forEach(el => el.classList.add("in"));
    }

    // Menu hamburger (mobile)
    if (navbar && navbar.querySelector(".nav-links")) {
        const toggle = document.createElement("button");
        toggle.type = "button";
        toggle.className = "menu-toggle";
        toggle.setAttribute("aria-label", "Ouvrir le menu");
        toggle.setAttribute("aria-expanded", "false");
        toggle.innerHTML = "<span></span><span></span><span></span>";
        toggle.addEventListener("click", () => {
            const open = navbar.classList.toggle("nav-open");
            toggle.setAttribute("aria-expanded", open);
        });
        navbar.insertBefore(toggle, navbar.querySelector(".nav-links"));
    }

    // Pied de page enrichi
    const footer = document.querySelector("footer");
    if (footer && user) {
        footer.classList.add("site-footer");
        footer.innerHTML = `
            <div class="footer-grid">
                <div>
                    <a href="${ROOT}index.html" class="logo footer-logo">Skill<span>Academy</span></a>
                    <p>Plateforme d'apprentissage en ligne : formations, quiz et suivi de progression.</p>
                </div>
                <div><h4>Plateforme</h4>
                    <a href="${ROOT}index.html">Accueil</a>
                    <a href="${ROOT}pages/formations.html">Formations</a>
                    <a href="${ROOT}pages/quiz.html">Quiz</a>
                </div>
                <div><h4>Domaines</h4>
                    <a href="${ROOT}pages/formations.html?domain=Informatique">Informatique</a>
                    <a href="${ROOT}pages/formations.html?domain=Business">Business</a>
                    <a href="${ROOT}pages/formations.html?domain=Design">Design</a>
                    <a href="${ROOT}pages/formations.html?domain=Langues">Langues</a>
                </div>
                <div><h4>Mon espace</h4>
                    <a href="${ROOT}pages/apprentissage.html">Mon apprentissage</a>
                    <a href="${ROOT}pages/profil.html">Mon profil et certificats</a>
                </div>
            </div>
            <p class="footer-note">© 2026 SkillAcademy — Projet universitaire, Polytechnique Sousse. Données fictives.</p>`;
    }
});
