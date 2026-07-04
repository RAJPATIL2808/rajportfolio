// ==============================
// Typing Effect
// ==============================

const roles = [
    "AI/ML Engineer",
    "Data Scientist",
    "Data Analyst",
    "SQL Developer",
    "Python Developer"
];

const heading = document.querySelector(".left h2");

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    const current = roles[roleIndex];

    if (!deleting) {

        heading.textContent = current.substring(0, charIndex++);

        if (charIndex > current.length) {

            deleting = true;

            setTimeout(typeEffect, 1200);

            return;

        }

    } else {

        heading.textContent = current.substring(0, charIndex--);

        if (charIndex == 0) {

            deleting = false;

            roleIndex++;

            if (roleIndex == roles.length) {

                roleIndex = 0;

            }

        }

    }

    setTimeout(typeEffect, deleting ? 60 : 120);

}

typeEffect();


// ==============================
// Counter Animation
// ==============================

const counters = document.querySelectorAll(".stats h2");

counters.forEach(counter => {

    const target = parseInt(counter.innerText);

    let count = 0;

    const update = () => {

        if (count < target) {

            count++;

            counter.innerText = count + "+";

            setTimeout(update, 80);

        }

    };

    update();

});


// ==============================
// Scroll Reveal
// ==============================

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.style.opacity = 1;

            entry.target.style.transform = "translateY(0px)";

        }

    });

});

document.querySelectorAll("section,.card,.skill-box").forEach(el => {

    el.style.opacity = 0;

    el.style.transform = "translateY(70px)";

    el.style.transition = "1s";

    observer.observe(el);

});


// ==============================
// Active Navbar
// ==============================

const sections = document.querySelectorAll("section");

const navLinks = document.querySelectorAll("nav ul li a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const top = section.offsetTop - 200;

        if (scrollY >= top) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});


// ==============================
// Navbar Background
// ==============================

window.addEventListener("scroll", () => {

    const nav = document.querySelector("nav");

    if (window.scrollY > 80) {

        nav.style.background = "#09101d";

    } else {

        nav.style.background = "rgba(255,255,255,.05)";

    }

});


// ==============================
// Back To Top Button
// ==============================

const btn = document.createElement("button");

btn.innerHTML = "⬆";

btn.id = "topBtn";

document.body.appendChild(btn);

btn.style.position = "fixed";

btn.style.right = "30px";

btn.style.bottom = "30px";

btn.style.width = "55px";

btn.style.height = "55px";

btn.style.borderRadius = "50%";

btn.style.border = "none";

btn.style.background = "#2563eb";

btn.style.color = "#fff";

btn.style.fontSize = "22px";

btn.style.cursor = "pointer";

btn.style.display = "none";

btn.style.boxShadow = "0 0 20px #2563eb";

window.addEventListener("scroll", () => {

    if (window.scrollY > 500) {

        btn.style.display = "block";

    } else {

        btn.style.display = "none";

    }

});

btn.onclick = () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

};


// ==============================
// Smooth Hover Glow
// ==============================

document.querySelectorAll(".card").forEach(card => {

    card.addEventListener("mousemove", (e) => {

        const x = e.offsetX;

        const y = e.offsetY;

        card.style.background =

            `radial-gradient(circle at ${x}px ${y}px,#2563eb33,#111827)`;

    });

    card.addEventListener("mouseleave", () => {

        card.style.background = "#111827";

    });

});

// Dark Mode

const toggle = document.getElementById("theme-toggle");

toggle.onclick = () => {

    document.body.classList.toggle("light");

    if (document.body.classList.contains("light")) {

        toggle.innerHTML = '<i class="fa-solid fa-sun"></i>';

    } else {

        toggle.innerHTML = '<i class="fa-solid fa-moon"></i>';

    }

}