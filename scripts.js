
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

// MOBILE MENU
menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

document.querySelectorAll("#navLinks a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
    });
});

// TYPING ANIMATION
const words = [
    "BCA Student",
    "Web Developer",
    "Programmer",
    "Software Developer"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typingEffect() {
    const typing = document.getElementById("typing");
    const word = words[wordIndex];

    if (deleting) {
        charIndex--;
    } else {
        charIndex++;
    }

    typing.textContent = word.substring(0, charIndex);

    let speed = deleting ? 50 : 100;

    if (!deleting && charIndex === word.length) {
        deleting = true;
        speed = 1200;
    } else if (deleting && charIndex === 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        speed = 400;
    }

    setTimeout(typingEffect, speed);
}

typingEffect();

// FOOTER YEAR
document.getElementById("year").textContent =
    new Date().getFullYear();

// CONTACT FORM
document.getElementById("contactForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    const subject = encodeURIComponent(
        "Portfolio message from " + name
    );

    const body = encodeURIComponent(
        "Name: " + name +
        "\nEmail: " + email +
        "\nMessage: " + message
    );

    window.location.href =
        "mailto:yourmail@gmail.com?subject=" +
        subject + "&body=" + body;
});
