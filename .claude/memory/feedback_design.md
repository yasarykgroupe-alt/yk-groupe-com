---
name: Feedback design — préférences UI validées
description: Retours utilisateur sur les choix visuels et UX du site
type: feedback
originSessionId: 294c2acd-4c12-4068-ad54-cca9e6638068
---
## Logo plus grand dans le header
L'utilisateur a demandé un logo plus grand dans le header.
**Why:** Le logo `h-9` était trop petit visuellement.
**How to apply:** Logo header = `h-12`. En thème Nuit : `logo-yk-groupe-white.png` (version blanche sur fond sombre).

## Dropdowns interactifs dans la nav
L'utilisateur a demandé des sous-menus interactifs pour "Création web" et "Stratégie digitale".
**Why:** La nav plate ne montrait pas les sous-pages disponibles.
**How to apply:** CSS `group-hover` pour desktop + JS accordion pour mobile. Pattern déjà implémenté dans `Header.astro`.

## Pages visuellement riches — "fait un effort"
L'utilisateur a demandé des pages "plus vivantes", pas du contenu plat.
**Why:** Les premières inner pages étaient trop simples.
**How to apply:** Chaque page doit avoir : badge label, h1 avec span coloré, sections alternées, cards avec hover, stats ou chiffres clés, CTA band finale, breadcrumb.

## Retour au thème Nuit (dark/cyan) — rejet du thème Électrique
L'utilisateur a demandé de revenir au thème "Nuit" (dark, cyan) après avoir essayé "Électrique" (light, bleu).
**Why:** L'utilisateur n'aimait pas la charte graphique Électrique (claire). Il préfère le design sombre.
**How to apply:** Fond global sombre `#07080D`, texte `#F4F5FA`, cyan `#00E0FF` comme couleur primaire. TOUT le site est sombre (pas seulement hero/footer/CTA). Ne plus proposer de thème clair sans que l'utilisateur le demande explicitement.
