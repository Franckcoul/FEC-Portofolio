
document.addEventListener("DOMContentLoaded", function () {

    // Récupération des éléments HTML
    const filterButtons = document.querySelectorAll(".filter-btn");
    const projectCards = document.querySelectorAll(".portfolio-project");
    const noProjectsMessage = document.getElementById("no-projects");

    // Vérification de la présence des éléments
    if (!filterButtons.length || !projectCards.length) {
        return;
    }

    // Fonction de filtrage
    function filterProjects(category) {

        let visibleProjects = 0;

        projectCards.forEach(function (card) {

            const projectCategory = card.dataset.category;

            const shouldDisplay =
                category === "all" || projectCategory === category;

            card.hidden = !shouldDisplay;

            if (shouldDisplay) {
                visibleProjects++;
            }

        });

        // Affichage du message si aucun projet ne correspond
        if (noProjectsMessage) {
            noProjectsMessage.hidden = visibleProjects !== 0;
        }
    }


    // Gestion des clics sur les filtres
    filterButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const selectedCategory = button.dataset.filter;

            // Retirer l'état actif des autres boutons
            filterButtons.forEach(function (otherButton) {

                otherButton.classList.remove("active");
                otherButton.setAttribute("aria-pressed", "false");

            });

            // Activer le bouton sélectionné
            button.classList.add("active");
            button.setAttribute("aria-pressed", "true");

            // Appliquer le filtre
            filterProjects(selectedCategory);

        });

    });


    // Affichage initial de tous les projets
    filterProjects("all");

    console.log("Module de filtrage des projets initialisé.");

});
