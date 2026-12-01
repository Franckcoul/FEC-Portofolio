
document.addEventListener("DOMContentLoaded", () => {

    const loginSection = document.getElementById("login-section");
    const dashboardSection = document.getElementById("dashboard-section");

    const loginForm = document.getElementById("login-form");
    const loginFeedback = document.getElementById("login-feedback");

    const logoutButton = document.getElementById("logout-button");
    const refreshButton = document.getElementById("refresh-button");

    const messagesList = document.getElementById("messages-list");
    const messagesFeedback = document.getElementById("messages-feedback");
    const messageCount = document.getElementById("message-count");

    const detailSection = document.getElementById("message-detail");

    const newCount = document.getElementById("new-count");
    const readCount = document.getElementById("read-count");
    const processedCount = document.getElementById("processed-count");

    const searchInput = document.getElementById("message-search");
    const statusFilter = document.getElementById("status-filter");

    let allMessages = [];


    // Affichage du tableau de bord
    function showDashboard() {
        loginSection.hidden = true;
        dashboardSection.hidden = false;
        logoutButton.hidden = false;
        loadMessages();
    }


    // Affichage de la connexion
    function showLogin() {
        loginSection.hidden = false;
        dashboardSection.hidden = true;
        logoutButton.hidden = true;
    }


    // Connexion
    loginForm.addEventListener("submit", async (event) => {

        event.preventDefault();

        const password = document.getElementById("admin-password").value;

        try {
            const response = await fetch("/api/admin/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ password })
            });

            const result = await response.json();

            if (!response.ok) {
                loginFeedback.textContent = result.message;
                return;
            }

            loginFeedback.textContent = "";
            loginForm.reset();

            showDashboard();

        } catch (error) {
            loginFeedback.textContent =
                "Impossible de contacter le serveur.";
        }
    });


    async function loadMessages() {

        messagesFeedback.textContent = "Chargement...";
        messagesList.replaceChildren();
        detailSection.hidden = true;

        try {
            const response = await fetch("/api/admin/messages");

            if (response.status === 401) {
                showLogin();
                return;
            }

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message);
            }

            allMessages = result.messages;

            // Calcul des indicateurs
            messageCount.textContent = allMessages.length;

            newCount.textContent = allMessages.filter(
                message => message.status === "Nouveau"
            ).length;

            readCount.textContent = allMessages.filter(
                message => message.status === "Lu"
            ).length;

            processedCount.textContent = allMessages.filter(
                message => message.status === "Traité"
            ).length;

            renderMessages();

        } catch (error) {
            messagesFeedback.textContent =
                error.message || "Erreur lors du chargement.";
        }
    }

    // Affichage et filtrage des messages
    function renderMessages() {

        messagesList.replaceChildren();

        const search = searchInput.value.trim().toLowerCase();
        const selectedStatus = statusFilter.value;

        const filteredMessages = allMessages.filter(message => {

            const matchesSearch = [
                message.name,
                message.email,
                message.subject
            ].some(value => (value || "").toLowerCase().includes(search));

            const matchesStatus =
                selectedStatus === "Tous" ||
                message.status === selectedStatus;

            return matchesSearch && matchesStatus;
        });

        if (filteredMessages.length === 0) {
            messagesFeedback.textContent = "Aucun message correspondant.";
            return;
        }

        messagesFeedback.textContent = "";

        filteredMessages.forEach(message => {

            const row = document.createElement("tr");

            const dateCell = document.createElement("td");
            const nameCell = document.createElement("td");
            const subjectCell = document.createElement("td");
            const statusCell = document.createElement("td");
            const actionCell = document.createElement("td");

            dateCell.textContent = formatDate(message.created_at);
            nameCell.textContent = message.name;
            subjectCell.textContent = message.subject;

            const statusBadge = document.createElement("span");
            statusBadge.className =
                "status-badge status-" +
                (message.status === "Nouveau" ? "new" :
                message.status === "Lu" ? "read" : "processed");

            statusBadge.textContent = message.status;
            statusCell.appendChild(statusBadge);

            const viewButton = document.createElement("button");
            viewButton.textContent = "Consulter";
            viewButton.className = "action-button";

            viewButton.addEventListener("click", () => {
                viewMessage(message.id);
            });

            const deleteButton = document.createElement("button");
            deleteButton.textContent = "Supprimer";
            deleteButton.className = "delete-button";

            deleteButton.addEventListener("click", () => {
                deleteMessage(message.id);
            });

            actionCell.append(viewButton, deleteButton);

            row.append(
                dateCell,
                nameCell,
                subjectCell,
                statusCell,
                actionCell
            );

            messagesList.appendChild(row);
        });
    }

    // Écouteurs de recherche et de filtrage
    searchInput.addEventListener("input", renderMessages);
    statusFilter.addEventListener("change", renderMessages);


    // Consultation détaillée d'un message
    async function viewMessage(id) {

        try {
            const response = await fetch(`/api/admin/messages/${id}`);

            if (response.status === 401) {
                showLogin();
                return;
            }

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message);
            }

            // 1. Récupérer le message AVANT toute utilisation
            const message = result.message;

            // 2. Faire passer automatiquement le statut à Lu
            if (message.status === "Nouveau") {

                await updateStatus(message.id, "Lu");

                // Actualiser également l'objet local
                message.status = "Lu";
            }

            // 3. Afficher les informations du message
            document.getElementById("detail-name").textContent =
                message.name;

            document.getElementById("detail-email").textContent =
                message.email;

            document.getElementById("detail-subject").textContent =
                message.subject;

            document.getElementById("detail-category").textContent =
                message.category || "Non précisée";

            document.getElementById("detail-date").textContent =
                formatDate(message.created_at);

            document.getElementById("detail-message").textContent =
                message.message;

            // 4. Éviter de créer plusieurs boutons
            const previousButton =
                detailSection.querySelector(".process-button");

            if (previousButton) {
                previousButton.remove();
            }

            // 5. Créer le bouton de traitement
            const processButton = document.createElement("button");

            processButton.textContent = "Marquer comme traité";
            processButton.className = "button process-button";

            processButton.addEventListener("click", async () => {

                await updateStatus(message.id, "Traité");

                detailSection.hidden = true;
            });

            detailSection.appendChild(processButton);

            // 6. Afficher le panneau de détails
            detailSection.hidden = false;

            detailSection.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        } catch (error) {

            console.error("Erreur de consultation :", error);

            messagesFeedback.textContent =
                error.message || "Impossible de consulter ce message.";
        }
    }



    // Suppression
    async function deleteMessage(id) {

        const confirmation = confirm(
            "Voulez-vous vraiment supprimer ce message ?"
        );

        if (!confirmation) return;

        try {
            const response = await fetch(`/api/admin/messages/${id}`, {
                method: "DELETE"
            });

            if (response.status === 401) {
                showLogin();
                return;
            }

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message);
            }

            messagesFeedback.textContent = result.message;

            loadMessages();

        } catch (error) {
            messagesFeedback.textContent = error.message;
        }
    }


    // Déconnexion
    logoutButton.addEventListener("click", async () => {

        try {
            await fetch("/api/admin/logout", {
                method: "POST"
            });

            showLogin();

        } catch (error) {
            messagesFeedback.textContent =
                "La déconnexion a échoué.";
        }
    });


    // Actualisation
    refreshButton.addEventListener("click", loadMessages);


    // Formatage des dates
    function formatDate(value) {

        const date = new Date(value);

        if (Number.isNaN(date.getTime())) {
            return value;
        }

        return date.toLocaleString("fr-FR");
    }


    // Vérifier si une session existe déjà
    async function checkSession() {

        try {
            const response = await fetch("/api/admin/messages");

            if (response.ok) {
                showDashboard();
            } else {
                showLogin();
            }

        } catch (error) {
            showLogin();
        }
    }

    async function updateStatus(id, status) {

        try {
            const response = await fetch(`/api/admin/messages/${id}/status`, {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ status })
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message);
            }

            await loadMessages();

        } catch (error) {
            messagesFeedback.textContent = error.message;
        }
    }
    checkSession();

});
