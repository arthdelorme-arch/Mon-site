PORTFOLIO — MISE À JOUR DEPUIS INDESIGN

La référence est INDESIGN/Site_portfolio_harmonise.indd. La couverture, les deux grilles et les neuf fiches reprennent la maquette. La grille affiche huit projets sur le premier écran puis Stay House sur le second ; les emplacements vides ne sont pas affichés. L’ordre validé est Playtime 08 puis Stay House 09.

Les textes en trois paragraphes sont dans descriptions-indesign.js ; projets.js conserve les informations de chaque projet et l’ordre du site. Les logiciels affichés sur les fiches sont définis dans portfolio.js. Les visuels des neuf collages (moodboards/projet-XX.jpg), de la couverture (grille/couverture-indesign.jpg) et les vignettes (grille/vignette-XX.jpg) proviennent de la maquette InDesign. Les identifiants XX restent ceux d’origine : 01 Wood, 02 Laylow, 03 Bic, 04 Tarantino, 05 Couloir 53, 06 Ravage, 07 Pochette DVD, 08 Stay House, 09 Playtime.

Sur chaque fiche, la vidéo YouTube est affichée en premier lorsqu’elle existe, puis viennent le montage et les images individuelles disponibles. Sur ordinateur, la flèche du média parcourt ces éléments en boucle et les flèches en haut du panneau passent d’un projet à l’autre. Sur téléphone, les deux boutons sous le média permettent de parcourir les éléments dans les deux sens.

Après modification des textes, noms ou projets, synchroniser les données, puis exécuter node outils/generer-seo.cjs pour régénérer les pages de projet et le sitemap. Les pages de projet ouvrent la même fiche que la grille. Un aperçu local se lance avec python3 -m http.server 8000 depuis ce dossier. La publication sur GitHub est distincte de l’aperçu local.
