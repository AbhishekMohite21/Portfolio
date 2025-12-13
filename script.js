/* FADE IN */
document.addEventListener("scroll", () => {
    document.querySelectorAll(".fade-in").forEach(el => {
        if (el.getBoundingClientRect().top < window.innerHeight - 100) {
            el.classList.add("show");
        }
    });
});

/* DRAG IMAGE */
const box = document.getElementById("draggable");
let drag = false;

box.addEventListener("mousedown", () => drag = true);
document.addEventListener("mouseup", () => drag = false);

document.addEventListener("mousemove", e => {
    if (drag) {
        box.style.transform = `translate(${e.movementX}px, ${e.movementY}px)`;
    }
});

function toggleTheme() {
    const body = document.body;
    const btn = document.getElementById("themeBtn");

    if (body.classList.contains("light")) {
        body.classList.remove("light");
        body.classList.add("dark");
        btn.textContent = "☀️"; // sun for dark mode
    } else {
        body.classList.remove("dark");
        body.classList.add("light");
        btn.textContent = "🌙"; // moon for light mode
    }
}

