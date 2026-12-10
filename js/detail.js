// =====================================
// DÉTAIL D'UNE FORMATION : chapitres, leçons, exercices, progression
// Dépend de : common.js, art.js, courses.js, course-lessons-*.js
// =====================================

const params = new URLSearchParams(window.location.search);
const courseId = Number(params.get("id"));
const course = courses.find(c => c.id === courseId);

const LAST_KEY = Auth.key("skillAcademyLastCourse");

// Formation à ouvrir quand aucune n'est choisie : la dernière consultée,
// sinon la première formation suivie, sinon la première du catalogue.
function defaultCourseId() {
    const last = Number(localStorage.getItem(LAST_KEY));
    if (courses.some(c => c.id === last)) return last;
    const progress = Shell.read("skillAcademyProgress", {});
    const followed = courses.find(c => progress[c.id] && progress[c.id].enrolled);
    return followed ? followed.id : courses[0].id;
}

if (!course) {

    // Lien « Détail » du menu, ou identifiant inconnu : on ouvre une vraie formation
    document.querySelector(".detail-section").hidden = true;
    location.replace("detail.html?id=" + defaultCourseId());

} else {

    localStorage.setItem(LAST_KEY, courseId);

    const data = courseLessons[courseId];
    const chapters = data.chapters;
    const esc = Shell.esc;
    const lessonCount = chapters.reduce((n, ch) => n + ch.parts.length, 0);
    const exerciseCount = chapters.reduce((n, ch) => n + ch.ex.length, 0);

    // ----- Informations générales -----
    document.title = course.title + " | SkillAcademy";
    document.getElementById("courseTitle").textContent = course.title;
    document.getElementById("courseDomain").textContent = course.domain;
    document.getElementById("courseDescription").textContent = course.description;
    document.getElementById("courseLevel").textContent = course.level;
    document.getElementById("courseDuration").textContent = course.duration + " heures";
    document.getElementById("courseModules").textContent =
        course.modules + " chapitres · " + lessonCount + " leçons";
    document.getElementById("detailCover").innerHTML = Shell.cover(course);
    document.getElementById("cheatText").textContent = data.cheat;

    // ----- Sélecteur de formation -----
    const switcher = document.getElementById("courseSwitcher");
    switcher.innerHTML = courses.map(c =>
        `<option value="${c.id}" ${c.id === courseId ? "selected" : ""}>${esc(c.title)}</option>`).join("");
    switcher.addEventListener("change", () => {
        location.href = "detail.html?id=" + switcher.value;
    });

    // ----- Objectifs -----
    const objectives = chapters.slice(0, 3).map(ch => "Comprendre : " + course.moduleTitles[chapters.indexOf(ch)]);
    objectives.push("Appliquer chaque notion avec " + exerciseCount + " exercices corrigés");
    objectives.push("Valider vos acquis avec un quiz de 5 questions");
    document.getElementById("objectivesList").innerHTML =
        objectives.map(o => `<li>${esc(o)}</li>`).join("");

    // ----- Fiches de révision (points à retenir de chaque chapitre) -----
    document.getElementById("resourcesList").innerHTML = chapters.map((ch, i) => `
        <details class="fiche">
            <summary>Fiche du chapitre ${i + 1} : ${esc(course.moduleTitles[i])}</summary>
            <ul>${ch.keys.map(k => `<li>${esc(k)}</li>`).join("")}</ul>
        </details>`).join("");

    // ----- Notes de cours téléchargeables (fichier texte généré localement) -----
    document.getElementById("downloadNotes").addEventListener("click", function () {
        let text = course.title.toUpperCase() + "\n" + "=".repeat(course.title.length) + "\n\n" +
            "Aide-mémoire : " + data.cheat + "\n\n";
        chapters.forEach((ch, i) => {
            text += "CHAPITRE " + (i + 1) + " : " + course.moduleTitles[i] + "\n" + "-".repeat(40) + "\n" + ch.intro + "\n\n";
            ch.parts.forEach((p, j) => {
                text += (i + 1) + "." + (j + 1) + " " + p[0] + "\n" + p[1] + "\n" + (p[2] ? "Exemple :\n" + p[2] + "\n" : "") + "\n";
            });
            text += "À retenir :\n" + ch.keys.map(k => " - " + k).join("\n") + "\n\nExercices :\n";
            ch.ex.forEach((e, k) => { text += " " + (k + 1) + ". " + e[0] + "\n    Correction : " + e[1] + "\n"; });
            text += "\n";
        });
        const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
        const link = document.createElement("a");
        link.href = URL.createObjectURL(blob);
        link.download = "cours-" + course.title.toLowerCase().replace(/[^a-z0-9]+/g, "-") + ".txt";
        document.body.appendChild(link);
        link.click();
        link.remove();
        URL.revokeObjectURL(link.href);
    });

    // ----- LocalStorage (propre à l'utilisateur) -----
    const STORAGE_KEY = Auth.key("skillAcademyProgress");
    let progressData = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");

    if (!progressData[courseId]) {
        progressData[courseId] = { enrolled: false, completedModules: [] };
    }

    function saveProgress() {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(progressData));
    }

    // ----- Inscription -----
    const enrollBtn = document.getElementById("enrollBtn");
    const enrollMessage = document.getElementById("enrollMessage");

    function updateEnrollmentButton() {
        if (progressData[courseId].enrolled) {
            enrollBtn.textContent = "Formation commencée ✓";
            enrollBtn.disabled = true;
            enrollMessage.textContent = "Vous êtes inscrit(e) à cette formation.";
        }
    }

    enrollBtn.addEventListener("click", function () {
        progressData[courseId].enrolled = true;
        saveProgress();
        updateEnrollmentButton();
    });

    // ----- Chapitres : leçons, points à retenir, exercices corrigés -----
    const modulesList = document.getElementById("modulesList");

    chapters.forEach((ch, i) => {
        const title = course.moduleTitles[i];
        const words = JSON.stringify(ch).split(/\s+/).length;
        const minutes = Math.max(5, Math.round(words / 130));

        const item = document.createElement("div");
        item.className = "module-item";
        item.innerHTML = `
            <div class="module-head">
                <button type="button" class="module-toggle" aria-expanded="false" aria-controls="lesson-${i}">
                    <span class="module-number">${i + 1}</span>
                    <span class="module-text">
                        <strong>${esc(title)}</strong>
                        <small>Chapitre ${i + 1} · ${ch.parts.length} leçons · ${ch.ex.length} exercices · ≈ ${minutes} min</small>
                    </span>
                    <span class="chevron" aria-hidden="true">▾</span>
                </button>
                <button class="module-btn" data-index="${i}">Terminer</button>
            </div>

            <div class="lesson" id="lesson-${i}" hidden>
                <p class="lesson-intro">${esc(ch.intro)}</p>

                ${ch.parts.map((p, j) => `
                <section class="lesson-part">
                    <h4><span class="lp-num">${i + 1}.${j + 1}</span>${esc(p[0])}</h4>
                    <p>${esc(p[1])}</p>
                    ${p[2] ? `<pre class="example">${esc(p[2])}</pre>` : ""}
                </section>`).join("")}

                <div class="keys">
                    <strong>🔑 À retenir</strong>
                    <ul>${ch.keys.map(k => `<li>${esc(k)}</li>`).join("")}</ul>
                </div>

                <h4 class="ex-title">✍️ Exercices corrigés</h4>
                ${ch.ex.map((e, k) => `
                <div class="exercise">
                    <p><strong>Exercice ${k + 1}.</strong> ${esc(e[0])}</p>
                    <button type="button" class="answer-toggle">Afficher la correction</button>
                    <p class="answer" hidden>✔ ${esc(e[1])}</p>
                </div>`).join("")}
            </div>`;
        modulesList.appendChild(item);

        item.querySelector(".module-toggle").addEventListener("click", () => toggleChapter(item));

        item.querySelectorAll(".answer-toggle").forEach(btn => {
            btn.addEventListener("click", function () {
                const answer = this.nextElementSibling;
                answer.hidden = !answer.hidden;
                this.textContent = answer.hidden ? "Afficher la correction" : "Masquer la correction";
            });
        });
    });

    function toggleChapter(item, forceOpen) {
        const panel = item.querySelector(".lesson");
        const open = forceOpen === undefined ? panel.hidden : forceOpen;
        panel.hidden = !open;
        item.querySelector(".module-toggle").setAttribute("aria-expanded", open);
        item.classList.toggle("open", open);
    }

    document.getElementById("expandAll").addEventListener("click", () =>
        document.querySelectorAll(".module-item").forEach(it => toggleChapter(it, true)));
    document.getElementById("collapseAll").addEventListener("click", () =>
        document.querySelectorAll(".module-item").forEach(it => toggleChapter(it, false)));

    // ----- Terminer un chapitre -----
    function updateModules() {
        const completed = progressData[courseId].completedModules;

        document.querySelectorAll(".module-btn").forEach(button => {
            const index = Number(button.dataset.index);
            const isCompleted = completed.includes(index);
            button.textContent = isCompleted ? "Terminé ✓" : "Terminer";
            button.classList.toggle("completed", isCompleted);
            button.closest(".module-item").classList.toggle("done", isCompleted);
        });

        updateProgress();
    }

    document.querySelectorAll(".module-btn").forEach(button => {
        button.addEventListener("click", function () {

            if (!progressData[courseId].enrolled) {
                enrollMessage.textContent = "Inscrivez-vous d'abord pour valider les chapitres.";
                window.scrollTo({ top: 0, behavior: "smooth" });
                return;
            }

            const index = Number(this.dataset.index);
            const completed = progressData[courseId].completedModules;

            if (completed.includes(index)) {
                progressData[courseId].completedModules = completed.filter(item => item !== index);
            } else {
                completed.push(index);
            }

            saveProgress();
            updateModules();
        });
    });

    // ----- Progression et certificat -----
    function updateProgress() {
        const completed = progressData[courseId].completedModules.length;
        const total = course.modules;
        const percentage = total > 0 ? Math.round(completed / total * 100) : 0;

        document.getElementById("progressPercent").textContent = percentage + "%";
        document.getElementById("detailProgressFill").style.width = percentage + "%";
        document.getElementById("completedCount").textContent =
            completed + " / " + total + " chapitres terminés";

        updateCertificate();
    }

    function updateCertificate() {
        const st = Shell.certificateStatus(course);
        document.getElementById("certBox").innerHTML = st.eligible
            ? `<a href="certificat.html?id=${courseId}" class="btn-light cert-link">🏅 Obtenir mon certificat</a>`
            : `<p>🏅 Certificat : terminez tous les chapitres et réussissez le quiz (50 % minimum). Meilleur score : ${st.best} %.</p>`;
    }

    document.getElementById("quizLink").href = "quiz.html?id=" + courseId;

    updateEnrollmentButton();
    updateModules();
}
