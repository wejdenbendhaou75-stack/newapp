// =====================================
// QUIZ INTERACTIF
// Dépend de : courses.js, quiz-data.js
// =====================================

const ATTEMPTS_KEY = Auth.key("skillAcademyAttempts");

const params = new URLSearchParams(window.location.search);
const courseId = Number(params.get("id"));
const course = courses.find(c => c.id === courseId);

const quizContainer = document.getElementById("quizContainer");
const resultSection = document.getElementById("resultSection");
const quizSelector = document.getElementById("quizSelector");

// Protège l'affichage contre les caractères HTML (ex. <a>)
function esc(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
}

function showMessage(title, text) {
    quizContainer.hidden = true;
    quizSelector.hidden = false;
    quizSelector.querySelector("h2").textContent = title;
    quizSelector.querySelector("p").textContent = text;
}

// Liste des formations disposant d'un quiz
function buildSelector() {
    const list = document.getElementById("quizList");
    list.innerHTML = courses.filter(c => quizBank[c.id]).map(c => `
        <a class="quiz-pick" href="quiz.html?id=${c.id}">
            <span class="quiz-pick-icon">${c.icon}</span>
            <strong>${esc(c.title)}</strong>
            <small>${c.domain} · ${quizBank[c.id].length} questions</small>
        </a>`).join("");
}

if (!courseId) {
    // Aucune formation choisie : proposer la liste
    buildSelector();
    showMessage("Choisissez un quiz", "Sélectionnez la formation que vous souhaitez évaluer.");

} else if (!course || !quizBank[courseId]) {
    buildSelector();
    showMessage("Quiz indisponible", "Cette formation n'a pas de quiz. Choisissez-en un autre :");

} else {

    const questions = quizBank[courseId];
    let currentQuestion = 0;
    let userAnswers = new Array(questions.length).fill(null);
    let quizFinished = false;

    const questionText = document.getElementById("questionText");
    const answersContainer = document.getElementById("answersContainer");
    const questionCounter = document.getElementById("questionCounter");
    const progressFill = document.getElementById("quizProgressFill");
    const previousBtn = document.getElementById("previousBtn");
    const nextBtn = document.getElementById("nextBtn");
    const finishBtn = document.getElementById("finishBtn");
    const quizMessage = document.getElementById("quizMessage");

    // ----- Affichage d'une question -----
    function displayQuestion() {
        const question = questions[currentQuestion];
        quizMessage.textContent = "";

        questionText.textContent = question.question;
        questionCounter.textContent =
            "Question " + (currentQuestion + 1) + " / " + questions.length;
        progressFill.style.width =
            ((currentQuestion + 1) / questions.length * 100) + "%";

        answersContainer.innerHTML = "";

        question.options.forEach((option, index) => {
            const label = document.createElement("label");
            label.className = "answer-option";
            if (userAnswers[currentQuestion] === index) label.classList.add("selected");

            const input = document.createElement("input");
            input.type = "radio";
            input.name = "answer";
            input.value = index;
            input.checked = userAnswers[currentQuestion] === index;

            const span = document.createElement("span");
            span.textContent = option;   // textContent : pas d'injection HTML

            // change se déclenche une seule fois, au clic comme au clavier
            input.addEventListener("change", function () {
                userAnswers[currentQuestion] = index;
                answersContainer.querySelectorAll(".answer-option")
                    .forEach(l => l.classList.remove("selected"));
                label.classList.add("selected");
                quizMessage.textContent = "";
            });

            label.append(input, span);
            answersContainer.appendChild(label);
        });

        previousBtn.disabled = currentQuestion === 0;
        nextBtn.hidden = currentQuestion === questions.length - 1;
        finishBtn.hidden = currentQuestion !== questions.length - 1;
    }

    // ----- Navigation -----
    previousBtn.addEventListener("click", function () {
        if (currentQuestion > 0) { currentQuestion--; displayQuestion(); }
    });

    nextBtn.addEventListener("click", function () {
        if (userAnswers[currentQuestion] === null) {
            quizMessage.textContent = "Veuillez choisir une réponse avant de continuer.";
            return;
        }
        if (currentQuestion < questions.length - 1) { currentQuestion++; displayQuestion(); }
    });

    finishBtn.addEventListener("click", function () {
        const firstMissing = userAnswers.findIndex(a => a === null);
        if (firstMissing !== -1) {
            currentQuestion = firstMissing;
            displayQuestion();
            quizMessage.textContent =
                "Répondez à toutes les questions : la question " + (firstMissing + 1) + " n'a pas de réponse.";
            return;
        }
        finishQuiz();
    });

    // ----- Calcul du score et sauvegarde -----
    function finishQuiz() {
        if (quizFinished) return;
        quizFinished = true;

        const score = questions.filter((qu, i) => userAnswers[i] === qu.correct).length;
        const percentage = Math.round(score / questions.length * 100);

        const attempts = JSON.parse(localStorage.getItem(ATTEMPTS_KEY) || "[]");
        attempts.push({
            courseId: courseId,
            courseTitle: course.title,
            score: score,
            total: questions.length,
            percentage: percentage,
            date: new Date().toISOString()
        });
        localStorage.setItem(ATTEMPTS_KEY, JSON.stringify(attempts));

        showResults(score, percentage);
    }

    // ----- Résultats et correction -----
    function showResults(score, percentage) {
        quizContainer.hidden = true;
        resultSection.hidden = false;
        window.scrollTo({ top: 0 });

        document.getElementById("resultCourseName").textContent = course.title;
        document.getElementById("scoreValue").textContent = score + "/" + questions.length;
        document.getElementById("scorePercentage").textContent =
            "Votre score : " + percentage + "% (tentative enregistrée)";
        document.getElementById("backToCourse").href = "detail.html?id=" + courseId;

        document.getElementById("scoreMessage").textContent =
            percentage >= 80 ? "Excellent travail ! 🎉"
            : percentage >= 50 ? "Bon travail ! Continuez vos efforts."
            : "Continuez à apprendre et réessayez !";

        const box = document.getElementById("correctionContainer");
        box.innerHTML = "<h3>Correction du quiz</h3>";

        questions.forEach((question, index) => {
            const ok = userAnswers[index] === question.correct;
            const item = document.createElement("div");
            item.className = "correction-item " + (ok ? "is-correct" : "is-wrong");
            item.innerHTML = `
                <strong>${index + 1}. ${esc(question.question)}</strong>
                <p class="${ok ? "correct-answer" : "wrong-answer"}">
                    ${ok ? "✓ Bonne réponse" : "✗ Mauvaise réponse"}</p>
                <p>Votre réponse : ${esc(question.options[userAnswers[index]])}</p>
                <p>Bonne réponse : ${esc(question.options[question.correct])}</p>
                <small>${esc(question.explanation)}</small>`;
            box.appendChild(item);
        });
    }

    // ----- Recommencer -----
    document.getElementById("retryBtn").addEventListener("click", function () {
        currentQuestion = 0;
        userAnswers = new Array(questions.length).fill(null);
        quizFinished = false;
        resultSection.hidden = true;
        quizContainer.hidden = false;
        displayQuestion();
    });

    document.getElementById("quizCourseName").textContent = course.title;
    displayQuestion();
}
