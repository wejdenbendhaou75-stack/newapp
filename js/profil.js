// =====================================
// PROFIL : informations, badges, certificats, paramètres
// Dépend de : common.js, courses.js
// =====================================

const user = Auth.current();
const progress = Shell.read("skillAcademyProgress", {});
const attempts = Shell.read("skillAcademyAttempts", []);
const goal = Number(Shell.read("skillAcademyGoal", 3)) || 3;

document.getElementById("profileEmail").textContent = user.email;
document.getElementById("profileSince").textContent =
    "Membre depuis le " + new Date(user.created).toLocaleDateString("fr-FR");

// ----- Statistiques utilisées par les badges -----
const enrolled = courses.filter(c => progress[c.id] && progress[c.id].enrolled);
const finished = enrolled.filter(c => progress[c.id].completedModules.length >= c.modules);
const modulesDone = enrolled.reduce((n, c) => n + progress[c.id].completedModules.length, 0);
const domains = new Set(enrolled.map(c => c.domain));

const badges = [
    { icon: "🚀", name: "Premier pas", text: "S'inscrire à une formation", ok: enrolled.length >= 1 },
    { icon: "📘", name: "Studieux", text: "Terminer 5 modules", ok: modulesDone >= 5 },
    { icon: "🎓", name: "Diplômé(e)", text: "Terminer une formation", ok: finished.length >= 1 },
    { icon: "🧠", name: "Esprit curieux", text: "Réaliser 3 quiz", ok: attempts.length >= 3 },
    { icon: "💯", name: "Sans faute", text: "Obtenir 100 % à un quiz", ok: attempts.some(a => a.percentage === 100) },
    { icon: "🌍", name: "Polyvalent(e)", text: "S'inscrire dans 3 domaines", ok: domains.size >= 3 },
    { icon: "🎯", name: "Objectif atteint", text: "Atteindre votre objectif personnel", ok: finished.length >= goal }
];

document.getElementById("badgeCount").textContent =
    "(" + badges.filter(b => b.ok).length + " / " + badges.length + ")";

document.getElementById("badgeGrid").innerHTML = badges.map(b => `
    <div class="badge ${b.ok ? "" : "locked"}">
        <span class="badge-icon">${b.ok ? b.icon : "🔒"}</span>
        <strong>${b.name}</strong>
        <small>${b.text}</small>
    </div>`).join("");

// ----- Certificats -----
const certList = document.getElementById("certList");
const earned = courses.filter(c => Shell.certificateStatus(c).eligible);

certList.innerHTML = earned.length
    ? earned.map(c => `
        <div class="cert-item">
            <span class="cert-icon">${c.icon}</span>
            <div><strong>${c.title}</strong><small>${c.domain} · ${c.duration} h</small></div>
            <a class="btn-primary" href="certificat.html?id=${c.id}">Voir le certificat</a>
        </div>`).join("")
    : '<p class="chart-empty">Aucun certificat pour le moment. Terminez une formation et réussissez son quiz pour en obtenir un.</p>';

// ----- Modifier le nom -----
const newName = document.getElementById("newName");
newName.value = user.name;

document.getElementById("nameForm").addEventListener("submit", function (e) {
    e.preventDefault();
    const msg = document.getElementById("nameMessage");
    if (newName.value.trim().length < 2) {
        msg.className = "form-message error";
        msg.textContent = "Le nom doit contenir au moins 2 caractères.";
        return;
    }
    Auth.updateName(newName.value);
    msg.className = "form-message ok";
    msg.textContent = "Nom mis à jour.";
    document.querySelectorAll("[data-user-fullname]").forEach(el => el.textContent = newName.value.trim());
    document.querySelectorAll("[data-user-initials]").forEach(el => el.textContent = Shell.initials(newName.value));
    document.querySelectorAll(".user-name").forEach(el => el.textContent = newName.value.trim().split(" ")[0]);
    document.querySelectorAll(".user-chip .avatar").forEach(el => el.textContent = Shell.initials(newName.value));
});

// ----- Changer le mot de passe -----
document.getElementById("passwordForm").addEventListener("submit", function (e) {
    e.preventDefault();
    const msg = document.getElementById("passwordMessage");
    const oldP = document.getElementById("oldPassword");
    const newP = document.getElementById("newPassword");
    msg.className = "form-message error";

    if (oldP.value === "") { msg.textContent = "Saisissez votre mot de passe actuel."; return; }
    if (newP.value.length < 6) { msg.textContent = "Le nouveau mot de passe doit contenir au moins 6 caractères."; return; }

    const result = Auth.changePassword(oldP.value, newP.value);
    if (!result.ok) { msg.textContent = result.error; return; }

    msg.className = "form-message ok";
    msg.textContent = "Mot de passe mis à jour.";
    oldP.value = "";
    newP.value = "";
});

// ----- Supprimer le compte -----
document.getElementById("deleteAccount").addEventListener("click", function () {
    if (confirm("Supprimer définitivement votre compte et toutes ses données ?")) Auth.deleteAccount();
});
