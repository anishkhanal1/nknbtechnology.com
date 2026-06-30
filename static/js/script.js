/* =========================================================
   NKNB Technology Website
   Main JavaScript
   File path: assets/js/script.js
   ========================================================= */

document.addEventListener("DOMContentLoaded", function () {
    const siteHeader = document.querySelector(".site-header");
    const menuToggle = document.getElementById("menuToggle");
    const mainNav = document.getElementById("mainNav");
    const demoForm = document.getElementById("demoForm");

    /* ---------- Header Shadow on Scroll ---------- */

    function handleHeaderScroll() {
        if (!siteHeader) return;

        if (window.scrollY > 20) {
            siteHeader.classList.add("is-scrolled");
        } else {
            siteHeader.classList.remove("is-scrolled");
        }
    }

    handleHeaderScroll();
    window.addEventListener("scroll", handleHeaderScroll);

    /* ---------- Mobile Menu Toggle ---------- */

    if (menuToggle && mainNav) {
        menuToggle.addEventListener("click", function () {
            const isOpen = mainNav.classList.toggle("open");

            menuToggle.setAttribute("aria-expanded", String(isOpen));

            if (isOpen) {
                menuToggle.innerHTML = '<i class="fa-solid fa-xmark" aria-hidden="true"></i>';
            } else {
                menuToggle.innerHTML = '<i class="fa-solid fa-bars" aria-hidden="true"></i>';
            }
        });

        const navLinks = mainNav.querySelectorAll("a");

        navLinks.forEach(function (link) {
            link.addEventListener("click", function () {
                mainNav.classList.remove("open");
                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.innerHTML = '<i class="fa-solid fa-bars" aria-hidden="true"></i>';
            });
        });
    }

    /* ---------- Auto Active Navbar Based on Current Page ---------- */

    const currentPage = window.location.pathname.split("/").pop() || "index.html";
    const navLinks = document.querySelectorAll(".nav-link");

    navLinks.forEach(function (link) {
        const linkPage = link.getAttribute("href");

        link.classList.remove("active");

        if (linkPage === currentPage) {
            link.classList.add("active");
        }

        if (currentPage === "" && linkPage === "index.html") {
            link.classList.add("active");
        }
    });

    /* ---------- Contact Form Validation ---------- */

    if (demoForm) {
        demoForm.addEventListener("submit", function (event) {
            event.preventDefault();

            removeFormMessage();

            const honeypot = document.getElementById("website");
            const name = document.getElementById("name");
            const business = document.getElementById("business");
            const email = document.getElementById("email");
            const phone = document.getElementById("phone");
            const product = document.getElementById("product");
            const message = document.getElementById("message");

            if (honeypot && honeypot.value.trim() !== "") {
                showFormMessage("error", "Request could not be submitted.");
                return;
            }

            if (!name || name.value.trim().length < 2) {
                showFormMessage("error", "Please enter your full name.");
                focusField(name);
                return;
            }

            if (!business || business.value.trim().length < 2) {
                showFormMessage("error", "Please enter your business name.");
                focusField(business);
                return;
            }

            if (!email || !isValidEmail(email.value.trim())) {
                showFormMessage("error", "Please enter a valid email address.");
                focusField(email);
                return;
            }

            if (!phone || phone.value.trim().length < 7) {
                showFormMessage("error", "Please enter a valid phone number.");
                focusField(phone);
                return;
            }

            if (!product || product.value.trim() === "") {
                showFormMessage("error", "Please select a product or service.");
                focusField(product);
                return;
            }

            if (!message || message.value.trim().length < 10) {
                showFormMessage("error", "Please enter at least 10 characters in project details.");
                focusField(message);
                return;
            }

            showFormMessage(
                "success",
                "Your request has been prepared successfully. Before public launch, connect this form to a backend or email service."
            );

            demoForm.reset();
        });
    }

    function isValidEmail(emailValue) {
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailPattern.test(emailValue);
    }

    function focusField(field) {
        if (field) {
            field.focus();
        }
    }

    function showFormMessage(type, text) {
        if (!demoForm) return;

        const messageBox = document.createElement("div");
        messageBox.className = "form-message " + type;
        messageBox.textContent = text;

        demoForm.appendChild(messageBox);
    }

    function removeFormMessage() {
        if (!demoForm) return;

        const oldMessage = demoForm.querySelector(".form-message");

        if (oldMessage) {
            oldMessage.remove();
        }
    }
});