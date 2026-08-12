// ==========================================
// SHADOWDEVX PORTFOLIO
// ==========================================


// Navbar: cambiar ligeramente al hacer scroll

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {
        navbar.style.transform = "translateY(-3px)";
    } else {
        navbar.style.transform = "translateY(0)";
    }

});


// Animación de aparición de elementos

const observer = new IntersectionObserver(
    (entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

            }

        });

    },
    {
        threshold: 0.12
    }
);


document
    .querySelectorAll(
        ".section, .skill-card, .project-card, .timeline-item, .about-card"
    )
    .forEach((element) => {

        element.classList.add("reveal");

        observer.observe(element);

    });


// Terminal typing effect

const terminalCursor = document.querySelector(".terminal-body p:last-child");

let blink = true;

setInterval(() => {

    if (!terminalCursor) return;

    blink = !blink;

    terminalCursor.style.opacity = blink ? "1" : "0";

}, 500);


// Añadir estilos dinámicos para reveal

const revealStyle = document.createElement("style");

revealStyle.innerHTML = `

    .reveal {
        opacity: 0;
        transform: translateY(25px);
        transition:
            opacity .7s ease,
            transform .7s ease;
    }

    .reveal.visible {
        opacity: 1;
        transform: translateY(0);
    }

`;

document.head.appendChild(revealStyle);