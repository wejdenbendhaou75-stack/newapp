// =====================================
// CERTIFICAT (fictif) — dépend de : common.js, courses.js
// =====================================

const certCourse = courses.find(c => c.id === Number(new URLSearchParams(location.search).get("id")));
const certUser = Auth.current();

function deny(title, text, linkText, linkHref) {
    document.getElementById("certDenied").hidden = false;
    document.getElementById("deniedTitle").textContent = title;
    document.getElementById("deniedText").textContent = text;
    const link = document.getElementById("deniedLink");
    link.textContent = linkText;
    link.href = linkHref;
}

if (!certCourse) {
    deny("Formation introuvable", "Choisissez une formation dans le catalogue.", "Retour au catalogue", "formations.html");
} else {
    const st = Shell.certificateStatus(certCourse);
    if (!st.eligible) {
        deny("Certificat non disponible",
            "Pour l'obtenir : terminer tous les modules (" + st.done + "/" + certCourse.modules +
            ") et réussir le quiz avec au moins 50 % (meilleur score : " + st.best + " %).",
            "Retour à la formation", "detail.html?id=" + certCourse.id);
    } else {
        document.getElementById("certificate").hidden = false;
        document.getElementById("certActions").hidden = false;
        document.getElementById("certName").textContent = certUser.name;
        document.getElementById("certCourse").textContent = certCourse.title;
        document.getElementById("certMeta").textContent =
            certCourse.domain + " · niveau " + certCourse.level + " · " + certCourse.duration + " heures · quiz : " + st.best + " %";
        document.getElementById("certDate").textContent = new Date().toLocaleDateString("fr-FR");
        document.getElementById("certRef").textContent =
            "SA-" + String(certCourse.id).padStart(2, "0") + "-" + (certUser.email.length * 7919 % 9000 + 1000);
        document.getElementById("printBtn").addEventListener("click", () => window.print());
    }
}
