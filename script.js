
/* =========================================
   RAMISHA RAFIQ - PORTFOLIO JAVASCRIPT
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    // ELEMENTS
    const sidebar = document.getElementById("sidebar");
    const menuToggle = document.getElementById("menuToggle");
    const closeSidebar = document.getElementById("closeSidebar");
    const sidebarOverlay = document.getElementById("sidebarOverlay");
    const navLinks = document.querySelectorAll(".nav-link");
    const sections = document.querySelectorAll("main section[id]");

    // MOBILE SIDEBAR
    function openSidebar() {
        if (!sidebar || !sidebarOverlay) return;

        sidebar.classList.add("open");
        sidebarOverlay.classList.add("show");

        if (menuToggle) {
            menuToggle.setAttribute("aria-expanded", "true");
        }

        document.body.style.overflow = "hidden";
    }

    function closeSidebarMenu() {
        if (!sidebar || !sidebarOverlay) return;

        sidebar.classList.remove("open");
        sidebarOverlay.classList.remove("show");

        if (menuToggle) {
            menuToggle.setAttribute("aria-expanded", "false");
        }

        document.body.style.overflow = "";
    }

    if (menuToggle) {
        menuToggle.addEventListener("click", openSidebar);
    }

    if (closeSidebar) {
        closeSidebar.addEventListener("click", closeSidebarMenu);
    }

    if (sidebarOverlay) {
        sidebarOverlay.addEventListener("click", closeSidebarMenu);
    }

    // NAVIGATION
    navLinks.forEach(link => {
        link.addEventListener("click", event => {
            const targetId = link.getAttribute("href");

            if (!targetId || !targetId.startsWith("#")) return;

            const targetSection = document.querySelector(targetId);

            if (!targetSection) return;

            event.preventDefault();

            targetSection.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

            history.replaceState(null, "", targetId);
            closeSidebarMenu();
        });
    });

    // ACTIVE NAVIGATION ON SCROLL
    function updateActiveNavigation() {
        let currentSection = "home";
        const scrollPosition = window.scrollY + window.innerHeight * 0.35;

        sections.forEach(section => {
            if (scrollPosition >= section.offsetTop) {
                currentSection = section.id;
            }
        });

        navLinks.forEach(link => {
            link.classList.toggle(
                "active",
                link.getAttribute("href") === `#${currentSection}`
            );
        });
    }

    window.addEventListener("scroll", updateActiveNavigation, {
        passive: true
    });

    updateActiveNavigation();

    // CLOSE MENU WITH ESCAPE
    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            closeSidebarMenu();
        }
    });

    // CLOSE MENU WHEN SCREEN BECOMES DESKTOP
    window.addEventListener("resize", () => {
        if (window.innerWidth > 768) {
            closeSidebarMenu();
        }
    });

    // SCROLL REVEAL ANIMATIONS
    const animatedElements = document.querySelectorAll(
        ".section-heading, .about-text, .detail-card, .skill-card, " +
        ".education-card, .project-card, .certificate-card, " +
        ".resume-card, .service-card, .contact-info, .contact-form-area"
    );

    if ("IntersectionObserver" in window) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("revealed");
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.12
        });

        animatedElements.forEach(element => {
            element.classList.add("reveal");
            revealObserver.observe(element);
        });
    } else {
        animatedElements.forEach(element => {
            element.classList.add("revealed");
        });
    }

    // COPYRIGHT YEAR
    const year = new Date().getFullYear();

    document.querySelectorAll(".copyright-year").forEach(element => {
        element.textContent = year;
    });

    const copyright = document.querySelector(".copyright");

    if (copyright) {
        copyright.textContent = `© ${year} Ramisha Rafiq`;
    }

});
