/* =====================================
   THEME TOGGLE
===================================== */

const themeToggle =
    document.getElementById("themeToggle");

const themeIcon =
    document.getElementById("themeIcon");


const savedTheme =
    localStorage.getItem("portfolio-theme");


function setTheme(theme) {

    document.documentElement.setAttribute(
        "data-theme",
        theme
    );


    localStorage.setItem(
        "portfolio-theme",
        theme
    );


    if (theme === "dark") {

        themeIcon.textContent = "☀";

        themeToggle.setAttribute(
            "aria-label",
            "Switch to light mode"
        );

    } else {

        themeIcon.textContent = "☾";

        themeToggle.setAttribute(
            "aria-label",
            "Switch to dark mode"
        );

    }

}


/* Load saved theme */

if (
    savedTheme === "dark" ||
    savedTheme === "light"
) {

    setTheme(savedTheme);

} else {

    setTheme("light");

}


/* Toggle theme */

themeToggle.addEventListener("click", () => {

    const currentTheme =
        document.documentElement.getAttribute(
            "data-theme"
        );


    if (currentTheme === "dark") {

        setTheme("light");

    } else {

        setTheme("dark");

    }

});



/* =====================================
   MOBILE NAVIGATION
===================================== */

const menuToggle =
    document.getElementById("menuToggle");

const navLinks =
    document.getElementById("navLinks");


menuToggle.addEventListener("click", () => {

    const isOpen =
        navLinks.classList.toggle("active");


    menuToggle.setAttribute(
        "aria-expanded",
        String(isOpen)
    );

});


/* Close menu after clicking a link */

const navigationItems =
    document.querySelectorAll(".nav-links a");


navigationItems.forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");


        menuToggle.setAttribute(
            "aria-expanded",
            "false"
        );

    });

});



/* =====================================
   SCROLL REVEAL ANIMATION
===================================== */

const revealElements =
    document.querySelectorAll(".reveal");


const prefersReducedMotion =
    window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );


if (prefersReducedMotion.matches) {

    revealElements.forEach(element => {

        element.classList.add("visible");

    });

} else {

    const observer =
        new IntersectionObserver(

            (entries, observer) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add(
                            "visible"
                        );

                        observer.unobserve(
                            entry.target
                        );

                    }

                });

            },

            {
                threshold: 0.15
            }

        );


    revealElements.forEach(element => {

        observer.observe(element);

    });

}



/* =====================================
   MOBILE MENU RESIZE
===================================== */

window.addEventListener("resize", () => {

    if (window.innerWidth > 650) {

        navLinks.classList.remove("active");


        menuToggle.setAttribute(
            "aria-expanded",
            "false"
        );

    }

});