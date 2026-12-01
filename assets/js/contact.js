
document.addEventListener("DOMContentLoaded", function () {

    // 1. Récupération des éléments HTML
    const contactForm = document.getElementById("contact-form");
    const feedback = document.getElementById("form-feedback");
    const submitButton = contactForm
        ? contactForm.querySelector(".submit-button")
        : null;

    // Vérifier que le formulaire existe
    if (!contactForm || !feedback || !submitButton) {
        return;
    }


    // 2. Fonction d'affichage des messages
    function showFeedback(message, type) {

        feedback.textContent = message;

        feedback.className = "form-feedback " + type;

    }


    // 3. Soumission du formulaire
    contactForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        // Vérification native des champs obligatoires
        if (!contactForm.checkValidity()) {

            contactForm.reportValidity();

            return;
        }


        // 4. Récupération des données
        const formData = new FormData(contactForm);

        const contactData = {

            name: formData.get("name").trim(),

            email: formData.get("email").trim(),

            subject: formData.get("subject").trim(),

            category: formData.get("category"),

            message: formData.get("message").trim(),

            consent: formData.get("consent") === "on"

        };


        // 5. Vérification complémentaire
        if (
            !contactData.name ||
            !contactData.email ||
            !contactData.subject ||
            !contactData.message ||
            !contactData.consent
        ) {

            showFeedback(
                "Veuillez renseigner tous les champs obligatoires.",
                "error"
            );

            return;
        }


        // 6. Préparation du bouton
        const originalButtonContent = submitButton.innerHTML;

        submitButton.disabled = true;

        submitButton.innerHTML =
            '<i class="fas fa-spinner fa-spin"></i> Envoi en cours...';

        feedback.className = "form-feedback";


        try {

            // 7. Communication avec le serveur Flask
            const response = await fetch("/api/contact", {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(contactData)

            });


            // 8. Lecture de la réponse
            const result = await response.json();


            if (!response.ok) {

                throw new Error(
                    result.message || "Une erreur est survenue."
                );

            }


            // 9. Confirmation uniquement si le serveur accepte
            showFeedback(
                result.message || "Votre message a été transmis avec succès.",
                "success"
            );

            contactForm.reset();


        } catch (error) {

            console.error(
                "Erreur lors de l'envoi du formulaire :",
                error
            );

            showFeedback(
                error.message === "Failed to fetch"
                    ? "Impossible de joindre le serveur. Vérifiez votre connexion et réessayez."
                    : error.message,
                "error"
            );

        } finally {

            // 10. Réactivation du bouton
            submitButton.disabled = false;

            submitButton.innerHTML = originalButtonContent;

        }

    });


    console.log("Module de contact initialisé.");

});
