// =====================================
// MON APPRENTISSAGE
// Dépend de : courses.js
// =====================================

const STORAGE_KEY = Auth.key("skillAcademyProgress");
const ATTEMPTS_KEY = Auth.key("skillAcademyAttempts");
const GOAL_KEY = Auth.key("skillAcademyGoal");

const learningCourses = document.getElementById("learningCourses");
const startedCount = document.getElementById("startedCount");
const completedCount = document.getElementById("completedCount");
const quizCount = document.getElementById("quizCount");
const bestScore = document.getElementById("bestScore");
const filterButtons = document.querySelectorAll(".filter-btn");

let currentFilter = "all";

// ----- Lecture du LocalStorage -----
function readJSON(key, fallback) {
    try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
    catch (e) { return fallback; }
}
const getProgress = () => readJSON(STORAGE_KEY, {});
const getAttempts = () => readJSON(ATTEMPTS_KEY, []);

function getEnrolledCourses() {
    const data = getProgress();
    return courses.filter(c => data[c.id] && data[c.id].enrolled === true);
}

function calculateProgress(course) {
    const data = getProgress()[course.id];
    if (!data) return 0;
    return Math.round(data.completedModules.length / course.modules * 100);
}

// Statut : not-started | in-progress | completed
function getStatus(course) {
    const p = calculateProgress(course);
    return p === 100 ? "completed" : p > 0 ? "in-progress" : "not-started";
}

// ----- Liste des formations -----
function displayLearningCourses(list) {
    learningCourses.innerHTML = "";
    const data = getProgress();

    if (list.length === 0) {
        learningCourses.innerHTML = `
            <div class="empty-learning">
                <h3>Aucune formation dans cette catégorie</h3>
                <p>Explorez le catalogue et inscrivez-vous à une formation, ou chargez les données de démonstration ci-dessous.</p>
                <a href="formations.html" class="btn-primary">Explorer les formations</a>
            </div>`;
        return;
    }

    const labels = { "completed": "Revoir la formation →", "in-progress": "Continuer la formation →", "not-started": "Commencer les modules →" };

    list.forEach(course => {
        const percentage = calculateProgress(course);
        const done = data[course.id].completedModules.length;
        const status = getStatus(course);

        const card = document.createElement("article");
        card.className = "learning-card";
        card.innerHTML = `
            <div class="card-cover">${Shell.cover(course)}</div>
            <span class="learning-domain">${course.domain}</span>
            <h3>${course.title}</h3>
            <p>${course.description}</p>
            <div class="learning-info">
                <span>📚 ${course.modules} modules</span>
                <span>⏱ ${course.duration} heures</span>
            </div>
            <div class="learning-progress">
                <div class="progress-label">
                    <span>Votre progression</span>
                    <strong>${percentage}%</strong>
                </div>
                <div class="progress-bar">
                    <div class="progress-fill" style="width: ${percentage}%"></div>
                </div>
                <small>${done} / ${course.modules} modules terminés</small>
            </div>
            <a href="detail.html?id=${course.id}" class="btn-primary">${labels[status]}</a>`;
        learningCourses.appendChild(card);
    });
}

function filterCourses(filter) {
    currentFilter = filter;
    const enrolled = getEnrolledCourses();
    displayLearningCourses(filter === "all" ? enrolled : enrolled.filter(c => getStatus(c) === filter));
}

filterButtons.forEach(button => {
    button.addEventListener("click", function () {
        filterButtons.forEach(btn => {
            btn.classList.remove("active");
            btn.setAttribute("aria-pressed", "false");
        });
        this.classList.add("active");
        this.setAttribute("aria-pressed", "true");
        filterCourses(this.dataset.filter);
    });
});

// ----- Statistiques -----
function updateStatistics() {
    const enrolled = getEnrolledCourses();
    const attempts = getAttempts();

    startedCount.textContent = enrolled.length;
    completedCount.textContent = enrolled.filter(c => getStatus(c) === "completed").length;
    quizCount.textContent = attempts.length;
    bestScore.textContent = attempts.length
        ? Math.max(...attempts.map(a => a.percentage)) + "%" : "0%";
}

// ----- Graphiques simples en CSS -----
function barRow(label, value, extraClass) {
    return `
        <div class="bar-row">
            <span class="bar-label" title="${label}">${label}</span>
            <div class="bar-track"><div class="bar-fill ${extraClass}" style="width:${value}%"></div></div>
            <strong class="bar-value">${value}%</strong>
        </div>`;
}

function displayCharts() {
    const progressChart = document.getElementById("progressChart");
    const scoreChart = document.getElementById("scoreChart");
    const enrolled = getEnrolledCourses();
    const attempts = getAttempts();

    progressChart.innerHTML = enrolled.length
        ? enrolled.map(c => barRow(c.title, calculateProgress(c), "")).join("")
        : '<p class="chart-empty">Inscrivez-vous à une formation pour voir votre progression.</p>';

    // Meilleur score par formation
    const best = {};
    attempts.forEach(a => {
        if (!best[a.courseId] || a.percentage > best[a.courseId].percentage) best[a.courseId] = a;
    });
    const rows = Object.values(best);
    scoreChart.innerHTML = rows.length
        ? rows.map(a => barRow(a.courseTitle, a.percentage, a.percentage >= 50 ? "good" : "warn")).join("")
        : '<p class="chart-empty">Passez un quiz pour voir vos scores.</p>';
}

// ----- Résultats des quiz -----
function displayQuizResults() {
    const box = document.getElementById("quizResults");
    const attempts = getAttempts();
    box.innerHTML = "";

    if (attempts.length === 0) {
        box.innerHTML = `
            <div class="empty-learning">
                <h3>Aucun quiz réalisé pour le moment</h3>
                <p>Terminez un quiz pour consulter vos résultats ici.</p>
                <a href="quiz.html" class="btn-primary">Passer un quiz</a>
            </div>`;
        return;
    }

    attempts.slice().reverse().forEach(attempt => {
        const ok = attempt.percentage >= 50;
        const card = document.createElement("article");
        card.className = "quiz-result-card";
        card.innerHTML = `
            <div class="quiz-result-header">
                <h3>${attempt.courseTitle}</h3>
                <span class="${ok ? "quiz-success" : "quiz-warning"}">${ok ? "Réussi" : "À améliorer"}</span>
            </div>
            <div class="quiz-result-score">
                <strong>${attempt.percentage}%</strong>
                <span>${attempt.score} / ${attempt.total} bonnes réponses</span>
            </div>
            <div class="quiz-result-progress"><div style="width: ${attempt.percentage}%"></div></div>
            <p class="quiz-result-date">Réalisé le ${new Date(attempt.date).toLocaleDateString("fr-FR")}</p>`;
        box.appendChild(card);
    });
}

// ----- Objectif personnel (validation du formulaire) -----
const goalInput = document.getElementById("goalInput");
const saveGoalBtn = document.getElementById("saveGoalBtn");
const goalMessage = document.getElementById("goalMessage");
const goalProgressFill = document.getElementById("goalProgressFill");
const goalProgressText = document.getElementById("goalProgressText");

let learningGoal = Number(localStorage.getItem(GOAL_KEY)) || 3;
goalInput.value = learningGoal;

function updateGoal() {
    const done = Number(completedCount.textContent);
    const pct = Math.min(Math.round(done / learningGoal * 100), 100);
    goalProgressFill.style.width = pct + "%";
    goalProgressText.textContent = done + " / " + learningGoal + " formations terminées (" + pct + "%)"
        + (done >= learningGoal ? " — objectif atteint 🎉" : "");
}

saveGoalBtn.addEventListener("click", function () {
    const value = Number(goalInput.value);
    goalMessage.classList.remove("error");

    if (!Number.isInteger(value) || value < 1 || value > courses.length) {
        goalMessage.classList.add("error");
        goalMessage.textContent = "Saisissez un nombre entier entre 1 et " + courses.length + ".";
        return;
    }
    learningGoal = value;
    localStorage.setItem(GOAL_KEY, learningGoal);
    goalMessage.textContent = "Votre objectif a été enregistré.";
    updateGoal();
});

// ----- Démonstration : charger des données fictives / réinitialiser -----
const demoMessage = document.getElementById("demoMessage");

function notify(message) {
    demoMessage.textContent = message;   // message visible dans la page
    alert(message);                      // et alerte pour informer l'utilisateur
}

// Remet toute la page à jour sans la recharger
function refreshAll() {
    updateStatistics();
    filterCourses(currentFilter);
    displayCharts();
    displayQuizResults();
    learningGoal = Number(localStorage.getItem(GOAL_KEY)) || 3;
    goalInput.value = learningGoal;
    updateGoal();
}

document.getElementById("demoBtn").addEventListener("click", function () {
    const hasData = getEnrolledCourses().length > 0 || getAttempts().length > 0;
    if (hasData && !confirm("Vos données actuelles seront remplacées par des données de démonstration fictives. Continuer ?")) {
        return;
    }
    Shell.seedDemo();
    refreshAll();
    notify("✅ Données de démonstration chargées : 5 formations, 4 résultats de quiz et un objectif de 3 formations. Ces données sont fictives.");
});

document.getElementById("resetBtn").addEventListener("click", function () {
    if (!confirm("Effacer toute votre progression, vos quiz et votre objectif ?")) return;
    [STORAGE_KEY, ATTEMPTS_KEY, GOAL_KEY].forEach(k => localStorage.removeItem(k));
    refreshAll();
    notify("🗑 Toutes vos données ont été réinitialisées : progression, résultats de quiz et objectif.");
});

// ----- Affichage initial -----
updateStatistics();
displayLearningCourses(getEnrolledCourses());
displayCharts();
displayQuizResults();
updateGoal();
