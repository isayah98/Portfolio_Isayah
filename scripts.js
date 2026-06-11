const burgerMenu = document.querySelector(".burger-icon");
const menuClose = document.querySelector(".close-icon");
const burMenu = document.querySelector(".bur-menu");

// Burger menu open
burgerMenu.addEventListener("click", function () {
    burMenu.style.display = "block";
    burgerMenu.style.display = "none";
    menuClose.style.setProperty("display", "block", "important");
});

// Close menu
menuClose.addEventListener("click", function () {
    burMenu.style.display = "none";
    burgerMenu.style.display = "block";
    menuClose.style.setProperty("display", "none", "important");
});

// Close menu when a mobile nav link is clicked
document.querySelectorAll(".mobile-nav-bar li a").forEach(function (link) {
    link.addEventListener("click", function () {
        burMenu.style.display = "none";
        burgerMenu.style.display = "block";
        menuClose.style.setProperty("display", "none", "important");
    });
});

// Reset on resize
window.addEventListener("resize", function () {
    if (window.innerWidth > 760) {
        burMenu.style.display = "none";
        burgerMenu.style.display = "none";
        menuClose.style.setProperty("display", "none", "important");
    } else {
        burMenu.style.display = "none";
        burgerMenu.style.display = "block";
        menuClose.style.setProperty("display", "none", "important");
    }
});

// Active nav link highlight on scroll
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links li a");

window.addEventListener("scroll", function () {
    let current = "";
    sections.forEach(function (section) {
        const sectionTop = section.offsetTop - 100;
        if (window.scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(function (link) {
        link.style.color = "";
        if (link.getAttribute("href") === "#" + current) {
            link.style.color = "#00E5CC";
        }
    });
});

// Contact form — basic handling (replace with Formspree or PHP mailer)
const contactForm = document.getElementById("contact-form");
if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
        e.preventDefault();
        const btn = contactForm.querySelector("button[type='submit']");
        btn.textContent = "Message Sent ✓";
        btn.style.backgroundColor = "transparent";
        btn.style.color = "#00E5CC";
        btn.disabled = true;
        contactForm.reset();

        setTimeout(function () {
            btn.innerHTML = "Send Message <i class='bx bx-send'></i>";
            btn.style.backgroundColor = "#00E5CC";
            btn.style.color = "#080808";
            btn.disabled = false;
        }, 3000);
    });
}
