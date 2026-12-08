# FloraDesk 🌿

FloraDesk est un tableau de bord léger de gestion des stocks d'une pépinière. Il aide le personnel à consulter et gérer les références de plantes, à surveiller les stocks et à vérifier les conditions météorologiques actuelles d'une ville marocaine sélectionnée.

## Fonctionnalités

### Gestion de l'inventaire
- Afficher les fiches des plantes chargées depuis `plants.json`.
- Ajouter de nouvelles plantes, modifier les fiches existantes et supprimer des fiches.
- Consulter les informations des plantes, telles que le nom commun, le nom scientifique, la catégorie, l'exposition au soleil, les besoins en arrosage, la quantité et le prix.
- Rechercher des plantes par nom commun ou nom scientifique.
- Filtrer l'inventaire par catégorie.
- Trier les plantes par ordre alphabétique, par prix ou par quantité.

### Vue d'ensemble du tableau de bord
- Nombre total de références de plantes en stock.
- Nombre total d'unités disponibles.
- Valeur estimée de l'inventaire, calculée à partir de la quantité × le prix unitaire.
- Date actuelle affichée en français.

### Informations météorologiques
- Sélectionner une ville marocaine pour consulter sa météo actuelle.
- Afficher la température, les conditions météorologiques, la vitesse du vent et les précipitations.
- Afficher un court conseil lié à la météo.
- Mémoriser la ville sélectionnée à l'aide du stockage local du navigateur.

## Technologies utilisées

- **HTML5** — structure de la page
- **CSS3** et **Tailwind CSS** — mise en forme et disposition adaptative
- **JavaScript natif (modules ES)** — logique de l'application et interactions avec le DOM
- **SweetAlert2** — retours utilisateur et fenêtres d'alerte
- **Open-Meteo Geocoding API** — coordonnées des villes
- **Open-Meteo Forecast API** — données météorologiques actuelles
- **JSON** — inventaire initial des plantes

Aucun framework, backend ou base de données n'est nécessaire.

## Pour commencer

### 1. Cloner le dépôt

```bash
git clone https://github.com/badr-HB/FloraDesk.git
cd FloraDesk
```

### 2. Démarrer un serveur local

Vous pouvez utiliser l'extension Live Server de Visual Studio Code.

ou

utiliser le lien ou dessous

-[Visit-la-page](https://badr-hb.github.io/FloraDesk/)

## Structure du projet

```text
FloraDesk/
├── images/                  # Logo et images de l'interface
├── scripts/
│   ├── CreateAddPOPUP.js    # Création du formulaire d'ajout/modification d'une plante
│   ├── CreateElementHtml.js # Création des cartes de plantes
│   ├── addProductbtns.js    # Interactions liées à l'ajout de produits
│   ├── deleteProduct.js     # Suppression des fiches de plantes
│   ├── display.js           # Valeurs du tableau de bord et affichage de l'inventaire
│   ├── editproduct.js       # Modification des fiches de plantes
│   ├── filterbycategory.js  # Filtrage par catégorie
│   ├── reload.js            # Fonctions de rechargement et de chargement de la page
│   ├── script.js            # Initialisation de l'inventaire
│   ├── search&filter.js     # Recherche et filtrage
│   ├── sorting.js           # Tri de l'inventaire
│   ├── validationPOPup.js   # Retours de validation du formulaire
│   ├── validationfunction.js# Règles de validation du formulaire
│   └── weather.js           # Intégration du géocodage et de la météo
├── plants.json              # Données initiales de l'inventaire des plantes
├── index.html               # Tableau de bord principal
└── style.css                # CSS supplémentaire et animation de chargement
```

## API

FloraDesk utilise les services gratuits d'Open-Meteo :

- [Geocoding API](https://open-meteo.com/en/docs/geocoding-api)
- [Forecast API](https://open-meteo.com/en/docs)

## Auteur

**Badr Eddine Habbach**

- GitHub : [@badr-HB](https://github.com/badr-HB)