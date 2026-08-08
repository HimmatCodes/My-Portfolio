document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute("href"));
        if (target) {
            target.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});

const sections = document.querySelectorAll("section, .about, .skills, .projects, footer");
const navLinks = document.querySelectorAll("nav a");

window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        if (pageYOffset >= sectionTop) {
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


const text = ["Web Developer", "Frontend Developer", "MERN Stack"];
let i = 0, j = 0;
let currentText = "";
let isDeleting = false;

document.querySelectorAll(".card").forEach(card => {
    card.addEventListener("click", () => {
        card.classList.add("clicked");

        setTimeout(() => {
            card.classList.remove("clicked");
        }, 300);
    });
});


const toggle = document.getElementById("toggle");

if (toggle) {
    toggle.addEventListener("click", () => {
        document.body.classList.toggle("light");

        if (document.body.classList.contains("light")) {
            toggle.innerText = "☀️";
        } else {
            toggle.innerText = "🌙";
        }
    });
}

(function () {
    emailjs.init(CONFIG.PUBLIC_KEY);
})();

document.getElementById("contact-form").addEventListener("submit", function (e) {
    e.preventDefault();


    emailjs.sendForm(CONFIG.SERVICE_ID, CONFIG.TEMPLATE_ID, this)
        .then(function () {
            alert("Message sent successfully");
        }, function (error) {
            alert("Failed to send");
            console.log(error);
        });
});