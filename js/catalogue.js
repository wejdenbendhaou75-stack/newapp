// =====================================
// CATALOGUE : recherche, filtres, tri
// Dépend de : common.js, courses.js
// =====================================

const searchInput = document.getElementById("searchInput");
const domainFilter = document.getElementById("domainFilter");
const levelFilter = document.getElementById("levelFilter");
const sortFilter = document.getElementById("sortFilter");
const catalogueContainer = document.getElementById("catalogueCourses");
const resultCount = document.getElementById("resultCount");
const noResults = document.getElementById("noResults");
const chips = document.querySelectorAll("#categoryChips .chip");

// Illustration de la bannière
const catalogueArt = document.getElementById("catalogueArt");
catalogueArt.style.background = Art.gradient("Design");
catalogueArt.innerHTML = Art.course(courses[9], { bare: true });

// Progression de l'utilisateur connecté (pour les badges « Inscrit »)
function getProgressData() {
    try { return JSON.parse(localStorage.getItem(Auth.key("skillAcademyProgress"))) || {}; }
    catch (e) { return {}; }
}

function displayCatalogue(list) {

    catalogueContainer.innerHTML = "";
    resultCount.textContent = list.length + " formation(s) disponible(s)";

    if (list.length === 0) {
        noResults.hidden = false;
        return;
    }
    noResults.hidden = true;

    const progress = getProgressData();

    list.forEach(course => {
        const data = progress[course.id];
        const enrolled = data && data.enrolled;
        const percent = enrolled ? Math.round(data.completedModules.length / course.modules * 100) : 0;

        const card = document.createElement("article");
        card.className = "catalogue-card";
        card.innerHTML = `
            <div class="card-cover">${Shell.cover(course)}
                ${enrolled ? '<span class="cover-badge">✓ Inscrit</span>' : ""}
            </div>

            <span class="catalogue-domain">${course.domain}</span>
            <h3>${course.title}</h3>
            <p class="catalogue-description">${course.description}</p>

            <div class="catalogue-info">
                <span>📚 ${course.modules} modules</span>
                <span>⏱ ${course.duration} heures</span>
            </div>

            ${enrolled ? `
            <div class="mini-progress" title="Progression : ${percent}%">
                <div class="mini-progress-fill" style="width:${percent}%"></div>
            </div>` : ""}

            <div class="catalogue-bottom">
                <span class="level-badge">${course.level}</span>
                <a href="detail.html?id=${course.id}">${enrolled ? "Continuer →" : "Voir les détails →"}</a>
            </div>`;
        catalogueContainer.appendChild(card);
    });
}

function filterCourses() {

    const searchValue = searchInput.value.toLowerCase().trim();
    const selectedDomain = domainFilter.value;
    const selectedLevel = levelFilter.value;
    const selectedSort = sortFilter.value;

    // Les puces de catégorie suivent le menu déroulant
    chips.forEach(chip => chip.classList.toggle("active", chip.dataset.domain === selectedDomain));

    let filteredCourses = courses.filter(course => {
        const matchText = (course.title + " " + course.description + " " + course.domain)
            .toLowerCase().includes(searchValue);
        const matchDomain = selectedDomain === "all" || course.domain === selectedDomain;
        const matchLevel = selectedLevel === "all" || course.level === selectedLevel;
        return matchText && matchDomain && matchLevel;
    });

    if (selectedSort === "asc") filteredCourses.sort((a, b) => a.duration - b.duration);
    else if (selectedSort === "desc") filteredCourses.sort((a, b) => b.duration - a.duration);

    displayCatalogue(filteredCourses);
}

searchInput.addEventListener("input", filterCourses);
domainFilter.addEventListener("change", filterCourses);
levelFilter.addEventListener("change", filterCourses);
sortFilter.addEventListener("change", filterCourses);

chips.forEach(chip => {
    chip.addEventListener("click", function () {
        domainFilter.value = this.dataset.domain;
        filterCourses();
    });
});

document.getElementById("resetFilters").addEventListener("click", function () {
    searchInput.value = "";
    domainFilter.value = "all";
    levelFilter.value = "all";
    sortFilter.value = "default";
    filterCourses();
});

// Paramètres de l'URL : ?domain=Design  et  ?q=python
const urlParams = new URLSearchParams(window.location.search);
const urlDomain = urlParams.get("domain");

if (urlDomain && [...domainFilter.options].some(o => o.value === urlDomain)) {
    domainFilter.value = urlDomain;
}
if (urlParams.get("q")) searchInput.value = urlParams.get("q");

filterCourses();
