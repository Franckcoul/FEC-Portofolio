
/* =====================================================
   FEC PORTFOLIO
   JAVASCRIPT GENERAL
   Auteur : Franck Emmanuel Coulibaly
   ===================================================== */


/* =====================================================
   1. INITIALISATION
   ===================================================== */

document.addEventListener("DOMContentLoaded", function () {

    console.log("FEC Portfolio : application initialisée");


    /* =================================================
       2. MENU RESPONSIVE
       ================================================= */

    const menuToggle = document.querySelector(".menu-toggle");
    const navLinks = document.querySelector(".nav-links");


    // Vérification de l'existence des éléments
    if (menuToggle && navLinks) {

        // Ouverture et fermeture du menu
        menuToggle.addEventListener("click", function () {

            const isOpen = navLinks.classList.toggle("active");

            menuToggle.setAttribute(
                "aria-expanded",
                isOpen
            );

            // Modification de l'icône
            const icon = menuToggle.querySelector("i");

            if (icon) {
                icon.classList.toggle("fa-bars", !isOpen);
                icon.classList.toggle("fa-xmark", isOpen);
            }

        });


        /* =============================================
           3. FERMETURE APRES SELECTION
           ============================================= */

        const menuItems = navLinks.querySelectorAll("a");

        menuItems.forEach(function (link) {

            link.addEventListener("click", function () {

                navLinks.classList.remove("active");

                menuToggle.setAttribute(
                    "aria-expanded",
                    "false"
                );

                const icon = menuToggle.querySelector("i");

                if (icon) {
                    icon.classList.remove("fa-xmark");
                    icon.classList.add("fa-bars");
                }

            });

        });


        /* =============================================
           4. FERMETURE AVEC LA TOUCHE ECHAP
           ============================================= */

        document.addEventListener("keydown", function (event) {

            if (event.key === "Escape") {

                navLinks.classList.remove("active");

                menuToggle.setAttribute(
                    "aria-expanded",
                    "false"
                );

                const icon = menuToggle.querySelector("i");

                if (icon) {
                    icon.classList.remove("fa-xmark");
                    icon.classList.add("fa-bars");
                }

                menuToggle.focus();

            }

        });


        /* =============================================
           5. FERMETURE EN DEHORS DU MENU
           ============================================= */

        document.addEventListener("click", function (event) {

            const clickInsideMenu = navLinks.contains(event.target);
            const clickOnButton = menuToggle.contains(event.target);

            if (!clickInsideMenu && !clickOnButton) {

                navLinks.classList.remove("active");

                menuToggle.setAttribute(
                    "aria-expanded",
                    "false"
                );

                const icon = menuToggle.querySelector("i");

                if (icon) {
                    icon.classList.remove("fa-xmark");
                    icon.classList.add("fa-bars");
                }

            }

        });

    }


    /* =================================================
       6. ANNEE AUTOMATIQUE DU COPYRIGHT
       ================================================= */

    const currentYear = document.getElementById("current-year");

    if (currentYear) {

        currentYear.textContent = new Date().getFullYear();

    }


    /* =================================================
       7. GESTION DES LIENS INTERNES
       ================================================= */

    const internalLinks = document.querySelectorAll(
        'a[href^="#"]'
    );

    internalLinks.forEach(function (link) {

        link.addEventListener("click", function (event) {

            const targetId = this.getAttribute("href");

            if (!targetId || targetId === "#") {
                event.preventDefault();
                return;
            }

            const target = document.querySelector(targetId);

            if (target) {

                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }

        });

    });


    /* =================================================
       8. ANNEE ET INFORMATIONS DE CONSOLE
       ================================================= */

    console.log(
        "Année du portfolio : " +
        new Date().getFullYear()
    );

});
