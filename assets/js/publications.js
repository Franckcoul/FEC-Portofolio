
document.addEventListener("DOMContentLoaded", function () {

    const filterButtons = document.querySelectorAll(
        ".publication-filter"
    );

    const publicationCards = document.querySelectorAll(
        ".publication-card"
    );

    const noPublicationsMessage = document.getElementById(
        "no-publications"
    );

    if (!filterButtons.length || !publicationCards.length) {
        return;
    }

    function filterPublications(category) {

        let visibleCount = 0;

        publicationCards.forEach(function (card) {

            const cardCategory = card.dataset.category;

            const shouldDisplay =
                category === "all" || cardCategory === category;

            card.hidden = !shouldDisplay;

            if (shouldDisplay) {
                visibleCount++;
            }

        });

        if (noPublicationsMessage) {
            noPublicationsMessage.hidden = visibleCount !== 0;
        }
    }

    filterButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const selectedCategory = button.dataset.filter;

            filterButtons.forEach(function (otherButton) {

                otherButton.classList.remove("active");

                otherButton.setAttribute(
                    "aria-pressed",
                    "false"
                );

            });

            button.classList.add("active");

            button.setAttribute(
                "aria-pressed",
                "true"
            );

            filterPublications(selectedCategory);

        });

    });

    filterPublications("all");

    console.log("Module des publications initialisé.");

});
