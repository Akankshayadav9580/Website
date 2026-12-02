
// =====================================
// NEXAORA BUSINESS WEBSITE
// CUSTOM JAVASCRIPT
// =====================================


// ---------- COPYRIGHT YEAR ----------

// Automatically updates the footer year.

document.addEventListener("DOMContentLoaded", function () {

    const yearElement = document.getElementById("currentYear");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }


    // ---------- MOBILE NAVBAR ----------

    // Close the mobile menu after clicking a normal navigation link.

    const navbarMenu = document.getElementById("navbarMenu");

    const navbarLinks = document.querySelectorAll(
        ".navbar-nav .nav-link:not(.dropdown-toggle), .dropdown-item"
    );

    navbarLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            if (window.innerWidth < 992 && navbarMenu.classList.contains("show")) {

                const collapse = bootstrap.Collapse.getOrCreateInstance(
                    navbarMenu,
                    { toggle: false }
                );

                collapse.hide();

            }

        });

    });


    // ---------- NAVBAR SCROLL EFFECT ----------

    const navbar = document.querySelector(".navbar");

    function updateNavbar() {

        if (window.scrollY > 50) {

            navbar.style.boxShadow =
                "0 5px 25px rgba(0, 0, 0, 0.12)";

        } else {

            navbar.style.boxShadow =
                "0 3px 20px rgba(0, 0, 0, 0.06)";

        }

    }

    window.addEventListener("scroll", updateNavbar);

    updateNavbar();


    // ---------- ACTIVE NAVIGATION LINK ----------

    const sections = document.querySelectorAll(
        "section[id]"
    );

    const navLinks = document.querySelectorAll(
        ".navbar-nav .nav-link[href^='#']:not(.dropdown-toggle)"
    );

    function updateActiveLink() {

        let currentSection = "home";

        sections.forEach(function (section) {

            const sectionTop = section.offsetTop - 130;

            if (window.scrollY >= sectionTop) {

                currentSection = section.getAttribute("id");

            }

        });

        navLinks.forEach(function (link) {

            link.classList.remove("active");

            if (link.getAttribute("href") === "#" + currentSection) {

                link.classList.add("active");

            }

        });

    }

    window.addEventListener("scroll", updateActiveLink);

    updateActiveLink();


    // ---------- CAROUSEL INITIALIZATION ----------

    // Bootstrap automatically controls the carousel.
    // This ensures that the carousel starts automatically.

    const carouselElement = document.getElementById("heroCarousel");

    if (carouselElement) {

        const carousel = bootstrap.Carousel.getOrCreateInstance(
            carouselElement,
            {
                interval: 4500,
                ride: "carousel",
                pause: "hover",
                wrap: true
            }
        );

        carousel.cycle();

    }

});
