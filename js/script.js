
// =====================================
// 1. SELECT HTML ELEMENTS
// =====================================

const body = document.body;

const cordHandle = document.getElementById("cordHandle");
const lampInstruction = document.getElementById("lampInstruction");

const signinTab = document.getElementById("signinTab");
const signupTab = document.getElementById("signupTab");

const formTitle = document.getElementById("formTitle");
const formSubtitle = document.getElementById("formSubtitle");

const nameGroup = document.getElementById("nameGroup");
const nameInput = document.getElementById("name");

const passwordInput = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");

const submitBtn = document.getElementById("submitBtn");
const authForm = document.getElementById("authForm");

const bottomText = document.getElementById("bottomText");
const switchLink = document.getElementById("switchLink");

const forgotPassword = document.getElementById("forgotPassword");


// =====================================
// 2. LAMP ON / OFF
// =====================================

let lampIsOn = false;

function toggleLamp() {

    lampIsOn = !lampIsOn;

    if (lampIsOn) {

        body.classList.add("lamp-on");

        lampInstruction.textContent =
            "Lamp is ON - Double click the cord to change color";

    } else {

        body.classList.remove("lamp-on");

        lampInstruction.textContent =
            "Lamp is OFF - Pull the cord to turn on";

    }
}

cordHandle.addEventListener("click", toggleLamp);


// =====================================
// 3. CHANGE LAMP COLOR
// =====================================

const themes = ["purple", "cyan", "gold"];

let currentTheme = 0;

function changeLampColor() {

    currentTheme = (currentTheme + 1) % themes.length;

    body.dataset.theme = themes[currentTheme];

}

// Double-click the cord to change color

cordHandle.addEventListener("dblclick", function(event) {

    event.preventDefault();

    changeLampColor();

});


// =====================================
// 4. PULL CORD ANIMATION
// =====================================

cordHandle.addEventListener("click", function() {

    cordHandle.animate(
        [
            { transform: "translateY(0)" },
            { transform: "translateY(12px)" },
            { transform: "translateY(0)" }
        ],
        {
            duration: 350,
            easing: "ease-out"
        }
    );

});


// =====================================
// 5. SIGN IN / SIGN UP
// =====================================

let isSignup = true;

function showSignup() {

    isSignup = true;

    signupTab.classList.add("active");
    signinTab.classList.remove("active");

    nameGroup.classList.remove("hidden");
    nameInput.required = true;

    formTitle.textContent = "Create Account";

    formSubtitle.textContent =
        "Join us and start your journey today";

    submitBtn.textContent = "Get Started";

    bottomText.innerHTML =
        'Already have an account? <a href="#" id="switchLink">Sign In</a>';

    passwordInput.autocomplete = "new-password";

    updateSwitchLink();

}


function showSignin() {

    isSignup = false;

    signinTab.classList.add("active");
    signupTab.classList.remove("active");

    nameGroup.classList.add("hidden");
    nameInput.required = false;

    formTitle.textContent = "Welcome Back";

    formSubtitle.textContent =
        "Sign in to continue your journey";

    submitBtn.textContent = "Sign In";

    bottomText.innerHTML =
        'Don\'t have an account? <a href="#" id="switchLink">Create Account</a>';

    passwordInput.autocomplete = "current-password";

    updateSwitchLink();

}


function updateSwitchLink() {

    const newSwitchLink = document.getElementById("switchLink");

    newSwitchLink.addEventListener("click", function(event) {

        event.preventDefault();

        if (isSignup) {
            showSignin();
        } else {
            showSignup();
        }

    });

}


signinTab.addEventListener("click", showSignin);

signupTab.addEventListener("click", showSignup);


// =====================================
// 6. PASSWORD VISIBILITY
// =====================================

togglePassword.addEventListener("click", function() {

    if (passwordInput.type === "password") {

        passwordInput.type = "text";

        togglePassword.textContent = "◎";

        togglePassword.setAttribute(
            "aria-label",
            "Hide password"
        );

    } else {

        passwordInput.type = "password";

        togglePassword.textContent = "◉";

        togglePassword.setAttribute(
            "aria-label",
            "Show password"
        );

    }

});


// =====================================
// 7. FORM SUBMISSION
// =====================================

authForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const email = document.getElementById("email").value.trim();

    const password = passwordInput.value;

    const name = nameInput.value.trim();

    if (isSignup) {

        if (name === "") {

            alert("Please enter your full name.");

            return;
        }

        alert(
            "Account form completed!\n\n" +
            "Name: " + name +
            "\nEmail: " + email +
            "\n\nThis is a frontend demo. Connect a backend to create an actual account."
        );

    } else {

        alert(
            "Sign in form completed!\n\n" +
            "Email: " + email +
            "\n\nThis is a frontend demo. Connect authentication to verify your account."
        );

    }

});


// =====================================
// 8. FORGOT PASSWORD
// =====================================

forgotPassword.addEventListener("click", function(event) {

    event.preventDefault();

    const email = document.getElementById("email").value.trim();

    if (email === "") {

        alert("Please enter your email address first.");

    } else {

        alert(
            "Password reset feature requires a backend.\n\nEmail: " + email
        );

    }

});


// =====================================
// 9. GOOGLE AND GITHUB BUTTONS
// =====================================

document.getElementById("googleBtn").addEventListener(
    "click",
    function() {
        alert("Google authentication is not connected yet.");
    }
);

document.getElementById("githubBtn").addEventListener(
    "click",
    function() {
        alert("GitHub authentication is not connected yet.");
    }
);


// =====================================
// 10. BACKGROUND PARTICLES
// =====================================

const particlesContainer = document.getElementById("particles");

function createParticles() {

    for (let i = 0; i < 35; i++) {

        const particle = document.createElement("div");

        particle.classList.add("particle");

        particle.style.left = Math.random() * 100 + "%";

        particle.style.top = Math.random() * 100 + "%";

        particle.style.animationDelay =
            Math.random() * 5 + "s";

        particle.style.animationDuration =
            (3 + Math.random() * 5) + "s";

        particlesContainer.appendChild(particle);

    }

}

createParticles();


// =====================================
// 11. INITIAL THEME
// =====================================

body.dataset.theme = "purple";

showSignup();
