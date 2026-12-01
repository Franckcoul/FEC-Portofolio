
/* =====================================================
   FEC PORTFOLIO
   JAVASCRIPT - PAGE D'ACCUEIL
   Auteur : Franck Emmanuel Coulibaly
   ===================================================== */


document.addEventListener("DOMContentLoaded", function () {

    console.log("Page d'accueil initialisée");


    /* =================================================
       1. ANIMATION D'APPARITION AU DEFILEMENT
       ================================================= */

    const animatedElements = document.querySelectorAll(
        ".about-preview, " +
        ".expertise-card, " +
        ".project-card, " +
        ".section-heading, " +
        ".collaboration-content"
    );

    // Vérification de la compatibilité
    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(
            function (entries, observer) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("visible");

                        observer.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.12
            }
        );

        animatedElements.forEach(function (element) {

            element.classList.add("reveal");

            observer.observe(element);

        });

    }


    /* =================================================
       2. EFFET DE SURVOL DES CARTES
       ================================================= */

    const cards = document.querySelectorAll(
        ".expertise-card, .project-card"
    );

    cards.forEach(function (card) {

        card.addEventListener("mouseenter", function () {

            card.classList.add("card-hover");

        });

        card.addEventListener("mouseleave", function () {

            card.classList.remove("card-hover");

        });

    });


    /* =================================================
       3. VERIFICATION DU CHARGEMENT DES IMAGES
       ================================================= */

    const images = document.querySelectorAll("img");

    images.forEach(function (image) {

        image.addEventListener("error", function () {

            console.warn(
                "Image introuvable : " + image.src
            );

            image.classList.add("image-error");

        });

        image.addEventListener("load", function () {

            image.classList.remove("image-error");

        });

    });


    /* =================================================
       4. ANIMATION DES BOUTONS
       ================================================= */

    const buttons = document.querySelectorAll(
        ".hero-buttons .btn, " +
        ".section-action .btn, " +
        ".collaboration-content .btn"
    );

    buttons.forEach(function (button) {

        button.addEventListener("mouseenter", function () {

            button.classList.add("button-hover");

        });

        button.addEventListener("mouseleave", function () {

            button.classList.remove("button-hover");

        });

    });


    /* =================================================
       5. CONTROLE DES LIENS DU PORTFOLIO
       ================================================= */

    const projectLinks = document.querySelectorAll(
        ".project-link"
    );

    projectLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            console.log(
                "Consultation de la rubrique projets"
            );

        });

    });


    /* =================================================
       6. FIN DE L'INITIALISATION
       ================================================= */

    console.log(
        "Toutes les fonctionnalités de l'accueil sont chargées."
    );

});
