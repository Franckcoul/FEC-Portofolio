
# FEC-Portfolio

### Portfolio professionnel de Franck Emmanuel Coulibaly

**Ingénieur Agronome | Environnement & Ressources Naturelles**

Bienvenue sur le dépôt du portfolio professionnel de Franck Emmanuel Coulibaly. Ce projet a pour objectif de présenter mon parcours académique et professionnel, mes compétences techniques, mes domaines d'expertise ainsi que mes projets de recherche et de développement.

---

## 1. Présentation du projet

FEC-Portfolio est une application web personnelle conçue pour valoriser un parcours professionnel à l'intersection de plusieurs disciplines :

- Foresterie et gestion durable des ressources naturelles ;
- Sciences environnementales et développement durable ;
- Géomatique et systèmes d'information géographique (SIG) ;
- Statistiques et analyse de données ;
- Recherche appliquée et valorisation des ressources naturelles ;
- Développement informatique et outils numériques.

Le site constitue un espace de présentation de mes travaux, expériences et réalisations.

## 2. Objectifs

Les principaux objectifs du projet sont :

- Présenter mon profil et mon parcours professionnel ;
- Valoriser mes compétences techniques et scientifiques ;
- Documenter mes projets et travaux de recherche ;
- Mettre à disposition mes publications et documents professionnels ;
- Faciliter les échanges et les collaborations professionnelles ;
- Développer une plateforme numérique évolutive.

## 3. Fonctionnalités

### Partie publique

- Page d'accueil et présentation du profil ;
- Présentation du parcours académique et professionnel ;
- Présentation des compétences et outils maîtrisés ;
- Galerie des projets réalisés ou en cours ;
- Espace publications et documents ;
- Formulaire de contact.

### Espace d'administration

- Authentification administrateur ;
- Tableau de bord des messages reçus ;
- Consultation des messages ;
- Gestion des statuts : Nouveau, Lu et Traité ;
- Recherche et filtrage des messages ;
- Suppression des messages.

Certaines fonctionnalités sont encore en cours d'amélioration.

## 4. Technologies utilisées

| Technologie | Utilisation |
|---|---|
| HTML5 | Structure des pages |
| CSS3 | Mise en forme et responsive design |
| JavaScript | Interactions et fonctionnalités dynamiques |
| Python | Développement du backend |
| Flask | Framework web |
| SQLite | Stockage des messages |
| Git | Gestion des versions |
| GitHub | Hébergement du code source |
| Render | Déploiement envisagé |

## 5. Architecture du projet

```text
FEC-Portofolio/
│
├── app.py
├── requirements.txt
├── README.md
├── .gitignore
│
├── index.html
├── admin.html
│
├── pages/
│   ├── apropos.html
│   ├── competences.html
│   ├── projets.html
│   ├── publications.html
│   └── contact.html
│
├── assets/
│   ├── css/
│   │   ├── style.css
│   │   ├── accueil.css
│   │   ├── apropos.css
│   │   ├── competences.css
│   │   ├── projets.css
│   │   ├── publications.css
│   │   ├── contact.css
│   │   └── admin.css
│   │
│   ├── js/
│   │   ├── main.js
│   │   ├── accueil.js
│   │   ├── projets.js
│   │   ├── publications.js
│   │   ├── contact.js
│   │   └── admin.js
│   │
│   ├── images/
│   └── documents/
│
└── instance/
    └── portfolio.db
```

L'arborescence représente l'organisation prévue du projet. Certains fichiers ou dossiers peuvent être ajoutés ou réorganisés au cours du développement.

## 6. Installation locale

### Prérequis

- Python 3.10 ou version ultérieure ;
- Git ;
- pip.

### Étape 1 : Cloner le dépôt

```bash
git clone https://github.com/Franckcoul/FEC-Portofolio.git
```

### Étape 2 : Accéder au dossier

```bash
cd FEC-Portofolio
```

### Étape 3 : Créer un environnement virtuel

```bash
python -m venv venv
```

Activer l'environnement sous Windows PowerShell :

```powershell
.\venv\Scripts\Activate.ps1
```

### Étape 4 : Installer les dépendances

```bash
pip install -r requirements.txt
```

### Étape 5 : Configurer les variables d'environnement

Sous PowerShell :

```powershell
$env:PORTFOLIO_SECRET_KEY = "votre-cle-secrete"
$env:ADMIN_PASSWORD_HASH = "votre-empreinte-mot-de-passe"
```

Ces valeurs doivent être générées et conservées de manière sécurisée.

### Étape 6 : Lancer l'application

```bash
python app.py
```

Le site sera accessible localement à l'adresse :

http://127.0.0.1:5000

L'espace d'administration est accessible à l'adresse :

http://127.0.0.1:5000/admin

## 7. Gestion des versions

Le projet est versionné avec Git.

Pour enregistrer les modifications :

```bash
git add .
git commit -m "Description des modifications"
git push origin main
```

## 8. Perspectives d'évolution

Les évolutions envisagées comprennent :

- Amélioration de l'interface utilisateur ;
- Renforcement de la sécurité de l'administration ;
- Amélioration de la gestion des messages ;
- Mise en place d'une base de données adaptée à l'hébergement ;
- Optimisation du référencement naturel (SEO) ;
- Déploiement sur une plateforme cloud ;
- Intégration d'un nom de domaine personnalisé ;
- Amélioration des performances et de l'accessibilité.

## 9. Auteur

**Franck Emmanuel Coulibaly**

Ingénieur Agronome – Eaux et Forêts

Domaines d'intérêt :

Foresterie, environnement, gestion des ressources naturelles, géomatique, analyse de données et développement numérique.

- GitHub : https://github.com/Franckcoul

## 10. Licence

Projet personnel. Toute réutilisation substantielle du contenu, des documents, des images ou des éléments graphiques doit faire l'objet d'une autorisation préalable de leur auteur.
