// =====================================
// PAGE CONNEXION / INSCRIPTION
// =====================================

const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// ----- Illustration du panneau de gauche -----
const authArt = document.getElementById("authArt");
authArt.style.background = Art.gradient("Informatique");
authArt.innerHTML = Art.course(courses[1], { bare: true });

// ----- Onglets -----
document.querySelectorAll(".auth-tab").forEach(tab => {
    tab.addEventListener("click", function () {
        document.querySelectorAll(".auth-tab").forEach(t => {
            t.classList.remove("active");
            t.setAttribute("aria-selected", "false");
        });
        this.classList.add("active");
        this.setAttribute("aria-selected", "true");
        loginForm.hidden = this.dataset.target !== "loginForm";
        registerForm.hidden = this.dataset.target !== "registerForm";
    });
});

// ----- Afficher / masquer le mot de passe -----
document.querySelectorAll(".toggle-password").forEach(btn => {
    btn.addEventListener("click", function () {
        const input = document.getElementById(this.dataset.for);
        const show = input.type === "password";
        input.type = show ? "text" : "password";
        this.setAttribute("aria-label", show ? "Masquer le mot de passe" : "Afficher le mot de passe");
    });
});

function fail(id, message, field) {
    const box = document.getElementById(id);
    box.textContent = message;
    box.className = "form-message error";
    if (field) field.focus();
}

function goHome() {
    location.href = ROOT + "index.html";
}

// ----- Connexion -----
loginForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const email = document.getElementById("loginEmail");
    const password = document.getElementById("loginPassword");

    if (!emailPattern.test(email.value.trim())) return fail("loginMessage", "Saisissez une adresse e-mail valide.", email);
    if (password.value === "") return fail("loginMessage", "Saisissez votre mot de passe.", password);

    const result = Auth.login(email.value, password.value);
    if (!result.ok) return fail("loginMessage", result.error);
    document.getElementById("loginMessage").textContent = "";
    goHome();
});

// ----- Inscription -----
registerForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const name = document.getElementById("registerName");
    const email = document.getElementById("registerEmail");
    const password = document.getElementById("registerPassword");
    const confirm = document.getElementById("registerConfirm");

    if (name.value.trim().length < 2) return fail("registerMessage", "Saisissez votre nom (2 caractères minimum).", name);
    if (!emailPattern.test(email.value.trim())) return fail("registerMessage", "Saisissez une adresse e-mail valide.", email);
    if (password.value.length < 6) return fail("registerMessage", "Le mot de passe doit contenir au moins 6 caractères.", password);
    if (password.value !== confirm.value) return fail("registerMessage", "Les deux mots de passe ne correspondent pas.", confirm);

    const result = Auth.register(name.value, email.value, password.value);
    if (!result.ok) return fail("registerMessage", result.error, email);
    goHome();
});

// ----- Compte de démonstration (avec progression fictive) -----
document.getElementById("demoAccountBtn").addEventListener("click", function () {
    const demoEmail = "demo@skillacademy.tn";
    if (!Auth.users()[demoEmail]) Auth.register("Amel Demo", demoEmail, "demo1234");
    else Auth.login(demoEmail, "demo1234");
    Shell.seedDemo();
    goHome();
});
