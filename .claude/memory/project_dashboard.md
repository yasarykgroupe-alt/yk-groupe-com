---
name: Dashboard client — gestion des clients de la carte
description: Le user veut un dashboard pour gérer lui-même les clients affichés sur la carte du site
type: project
originSessionId: 294c2acd-4c12-4068-ad54-cca9e6638068
---
L'utilisateur veut pouvoir ajouter/modifier/supprimer des clients de la carte (section ClientsMap) lui-même via un dashboard d'administration à créer.

**Why:** Aujourd'hui les clients sont hardcodés dans `ClientsMap.astro`. Le user ne veut pas dépendre de Claude pour chaque ajout.

**How to apply:** Quand on abordera le dashboard (phase future), prévoir une table `clients_map` (ou collection JSON/KV) avec les champs : name, city, sector, lat, lng, color. L'API de la carte devra lire depuis cette source dynamique plutôt que le tableau statique dans le composant Astro.
