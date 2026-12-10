// =====================================
// PAGE D'ACCUEIL : statistiques, domaines, carrousel
// Dépend de : common.js, courses.js, course-lessons-*.js, quiz-data.js
// =====================================

// ----- Statistiques calculées à partir des données -----
document.getElementById("statCourses").textContent = courses.length;
document.getElementById("statLessons").textContent =
    Object.values(courseLessons).reduce((n, c) => n + c.chapters.reduce((m, ch) => m + ch.parts.length, 0), 0);
document.getElementById("statQuestions").textContent =
    Object.values(quizBank).reduce((n, list) => n + list.length, 0);
document.getElementById("statDomains").textContent =
    new Set(courses.map(c => c.domain)).size;

["Informatique", "Business", "Design", "Langues"].forEach(domain => {
    const el = document.getElementById("count-" + domain);
    if (el) el.textContent = courses.filter(c => c.domain === domain).length + " formations";
});


// Mêmes chiffres dans la section « Pourquoi SkillAcademy »
document.getElementById("featCourses").textContent = document.getElementById("statCourses").textContent;
document.getElementById("featLessons").textContent = document.getElementById("statLessons").textContent;
document.getElementById("featQuestions").textContent = document.getElementById("statQuestions").textContent;

// ----- Illustrations de l'accueil -----
document.getElementById("heroArtA").style.background = Art.gradient("Informatique");
document.getElementById("heroArtA").innerHTML = Art.course(courses[1], { bare: true });
document.getElementById("heroArtB").style.background = Art.gradient("Design");
document.getElementById("heroArtB").innerHTML = Art.course(courses[8], { bare: true });
document.getElementById("splitArt").style.background = Art.gradient("Business");
document.getElementById("splitArt").innerHTML = Art.course(courses[4], { bare: true });
document.querySelectorAll(".domain-art").forEach(el => {
    el.innerHTML = Art.domain(el.dataset.domain);
});


// ----- Carrousel des formations populaires -----
const coursesContainer = document.getElementById("popularCourses");
const popularList = courses.filter(c => c.popular);
let currentIndex = 0;

function getVisibleCount() {
    if (window.innerWidth <= 600) return 1;
    if (window.innerWidth <= 900) return 2;
    return 3;
}

function displayCourses() {
    const visibleCount = getVisibleCount();
    const visibleCourses = [];
    for (let i = 0; i < visibleCount; i++) {
        visibleCourses.push(popularList[(currentIndex + i) % popularList.length]);
    }

    coursesContainer.innerHTML = visibleCourses.map(course => `
        <article class="course-card">
            <div class="card-cover">${Shell.cover(course)}
                <span class="cover-level">${course.level}</span>
            </div>
            <span class="course-domain">${course.domain}</span>
            <h3>${course.title}</h3>
            <p>${course.description}</p>
            <div class="course-info">
                <span>📚 ${course.modules} modules</span>
                <span>⏱ ${course.duration} heures</span>
            </div>
            <div class="course-bottom">
                <span class="level-badge">${course.level}</span>
                <a href="pages/detail.html?id=${course.id}">Découvrir →</a>
            </div>
        </article>`).join("");
}

document.getElementById("nextBtn").addEventListener("click", function () {
    currentIndex = (currentIndex + getVisibleCount()) % popularList.length;
    displayCourses();
});

document.getElementById("prevBtn").addEventListener("click", function () {
    currentIndex = (currentIndex - getVisibleCount() + popularList.length) % popularList.length;
    displayCourses();
});

// On ne recalcule que si le nombre de cartes visibles change (évite de
// réinitialiser le carrousel quand la barre d'adresse du mobile se masque).
let lastVisibleCount = getVisibleCount();

window.addEventListener("resize", function () {
    const count = getVisibleCount();
    if (count !== lastVisibleCount) {
        lastVisibleCount = count;
        currentIndex = 0;
        displayCourses();
    }
});

displayCourses();
