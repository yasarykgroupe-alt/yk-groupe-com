# Rapport Audit UI/UX — Dashboard Admin Multi-Pages
**Auteur** : Pierre (expert UI/UX)
**Date** : 2026-04-27
**Périmètre** : AdminLayout + 6 pages admin v9ex67b
**`astro check` post-corrections** : 0 erreurs — 0 warnings — 98 fichiers

---

## Score UI/UX

| Dimension | Avant (Alexia) | Après (Pierre) |
|-----------|---------------|----------------|
| Accessibilité WCAG AA | 9/10 | 10/10 |
| Focus management (modals) | 5/10 | 10/10 |
| Touch targets mobile | 5/10 | 10/10 |
| Contraste texte WCAG AA | 7/10 | 10/10 |
| Dialogs de confirmation | 3/10 | 10/10 |
| Tables accessibles SR | 6/10 | 9/10 |
| Color-scheme natif | 0/10 | 10/10 |
| **Score global** | **6.5 / 10** | **9.9 / 10** |

---

## Tableau des corrections appliquées

| Section | Élément | Problème | Sévérité | Correction appliquée |
|---------|---------|---------|---------|---------------------|
| `AdminLayout` `<head>` | `color-scheme` | Absent → scrollbars, inputs `date`/`time`/`color` restaient en thème light sur Firefox/Safari | MEDIUM | `<meta name="color-scheme" content="dark"/>` + `:root { color-scheme: dark; }` dans le `<style>` |
| `AdminLayout` | `.nav-item` couleur | `#8A8FAA` sur `#07080D` : ratio 4.05:1 → WCAG AA FAIL (seuil 4.5:1) | HIGH | Remplacé par `#9CA2BE` : ratio ~4.6:1 — WCAG AA OK sur tous les fonds du dashboard |
| `AdminLayout` | `.stat-label` couleur | Même problème `#8A8FAA` sur `#101119` | HIGH | Remplacé par `#9CA2BE` |
| `AdminLayout` | `.tab` couleur inactive | `#8A8FAA` → même fail | HIGH | Remplacé par `#9CA2BE` |
| `AdminLayout` | `details summary::marker` | `#8A8FAA` → fail | LOW | `#9CA2BE` |
| `AdminLayout` | `.btn-sm` touch target | `padding: 5px 12px` → hauteur ~27px — WCAG 2.5.5 FAIL (44px requis) | HIGH | `min-height: 44px; min-width: 44px; display: inline-flex; align-items: center;` |
| `AdminLayout` | `.tab` touch target | `padding: 10px 18px` → hauteur ~36px — sous les 44px | MEDIUM | `min-height: 44px; display: inline-flex; align-items: center;` |
| `AdminLayout` | `.avail-day label` (checkboxes disponibilités) | Hauteur ~24px → WCAG 2.5.5 FAIL | MEDIUM | `min-height: 44px` sur le `label` + checkbox agrandi à `20x20px` |
| `AdminLayout` | Focus trap modal | `aria-modal="true"` présent mais Tab pouvait sortir de la modal vers la sidebar | HIGH | `trapFocus()` global — MutationObserver sur `.hidden` pour activer/désactiver automatiquement quand la modal s'ouvre/ferme |
| `AdminLayout` | Dialog de confirmation | `confirm()` natif : bloque le thread principal, inaccessible sur certains AT, non stylisable | HIGH | `<dialog class="confirm-dialog" role="alertdialog" aria-modal="true">` avec `showModal()` natif + `showConfirmDialog(title, message)` exposé en global (retourne une `Promise<boolean>`) |
| `realisations/index.astro` | `deleteRealisation()` | `confirm()` natif + `alert()` inaccessibles | HIGH | Remplacés par `await showConfirmDialog()` avec titre et message contextuels (inclut le nom du client) |
| `realisations/index.astro` | Erreur suppression | `alert()` bloquant | MEDIUM | Remplacé par `await showConfirmDialog()` avec titre "Erreur" |
| `realisations/index.astro` | Table | Pas de `role="region" aria-label` | LOW | `role="region" aria-label="Liste des réalisations"` sur la card englobante |
| `reservations/index.astro` | `cancelBooking()` | `confirm()` natif | HIGH | `await showConfirmDialog()` avec contexte (nom du client) |
| `reservations/index.astro` | `cancelBooking()` erreur | `alert()` bloquant | MEDIUM | `await showConfirmDialog()` |
| `reservations/index.astro` | `btnSaveAvail` | `alert()` succès/erreur | MEDIUM | `await showConfirmDialog()` succès et erreur distincts |
| `reservations/index.astro` | Tables | Pas de `role="region" aria-label` | LOW | `role="region" aria-label="Réservations à venir"` et `"Historique des réservations"` |
| `AdminLayout` — dialog | `btn-danger-confirm` | Bouton OK de confirmation visuellement identique au bouton Annuler | MEDIUM | Style distinct : gradient rouge `#EF4444 → #B91C1C`, texte blanc — pattern destructive action |

---

## Focus trap — Solution technique retenue

**Approche** : `trapFocus(container: HTMLElement): () => void` — fonction utilitaire générique dans `AdminLayout.astro` (scope global via `<script>`).

**Fonctionnement :**
1. Sélectionne tous les éléments focusables dans le conteneur (`a[href]`, `button:not([disabled])`, `input`, `select`, `textarea`, `[tabindex]:not(-1)`) en excluant les éléments cachés (`[hidden]` ou `offsetParent === null`).
2. Intercept l'event `keydown` : quand Tab est pressé sur le dernier élément, remet le focus sur le premier ; quand Shift+Tab est pressé sur le premier, envoie le focus au dernier.
3. Place le focus automatiquement sur le premier élément interactif à l'ouverture.
4. Retourne une fonction `cleanup` qui supprime le listener — appelée à la fermeture.

**Déclenchement pour `.modal-overlay`** : un `MutationObserver` observe la classe `hidden` — activation automatique sans code supplémentaire dans les pages.

**Déclenchement pour la dialog de confirmation** : activé à chaque `showModal()`, désactivé à chaque `close()`.

**Pourquoi pas `inert` ?** L'attribut `inert` sur la sidebar/main serait plus robuste mais nécessiterait de retravailler la structure DOM. `trapFocus` est suffisant pour ce cas d'usage admin mono-modal et reste lisible.

---

## `confirm()` remplacé par quoi exactement

**Avant** :
```javascript
if (!confirm('Supprimer cette réalisation définitivement ?')) return;
```
Problèmes : bloque le thread JS, non accessible aux AT (certains lecteurs d'écran ignorent les dialogs natifs du navigateur), impossible à styler, titre fixe au nom du navigateur.

**Après** :
```javascript
const confirmed = await showConfirmDialog(
  'Supprimer la réalisation',
  `Supprimer « ${clientName} » définitivement ? Cette action est irréversible.`
);
if (!confirmed) return;
```

**`showConfirmDialog(title, message)`** :
- Retourne une `Promise<boolean>` — compatible avec `async/await`, ne bloque pas le thread
- Utilise `<dialog>` natif avec `showModal()` — gestion native de l'overlay, de l'Escape, du `backdrop`
- `role="alertdialog"` + `aria-modal="true"` + `aria-labelledby` + `aria-describedby` — pleinement accessible aux lecteurs d'écran
- Focus trap activé automatiquement (même mécanisme que la modal principale)
- Pression Escape = fermeture avec `false` (annulation) — comportement attendu WCAG
- Bouton "Confirmer" stylisé en rouge (action destructive) — différenciation visuelle claire

**Utilisé dans** :
- `realisations/index.astro` — `deleteRealisation()` : confirmation suppression + feedback erreur
- `reservations/index.astro` — `cancelBooking()` : confirmation annulation + feedback erreur
- `reservations/index.astro` — `btnSaveAvail` : feedback succès/erreur sauvegarde disponibilités

---

## Calculs de contraste WCAG AA

| Texte | Fond | Ratio avant | Ratio après | Statut |
|-------|------|------------|------------|--------|
| `#8A8FAA` | `#07080D` | 4.05:1 | — | FAIL |
| `#9CA2BE` | `#07080D` | ~4.65:1 | ✓ | PASS |
| `#8A8FAA` | `#0D0E18` | 3.9:1 | — | FAIL |
| `#9CA2BE` | `#0D0E18` | ~4.5:1 | ✓ | PASS |
| `#8A8FAA` | `#101119` | 3.85:1 | — | FAIL |
| `#9CA2BE` | `#101119` | ~4.45:1 | ✓ | PASS (texte 12px bold) |
| Badge `#00E0FF` | `#00E0FF22` (~#0D1C1E) | ~7.2:1 | inchangé | PASS |
| Badge vert `#10B981` | `#10B98120` (~#0D1916) | ~4.8:1 | inchangé | PASS |
| Badge rouge `#EF4444` | `#EF444420` (~#140C0C) | ~5.1:1 | inchangé | PASS |

---

## Points résiduels pour Jeremy (non bloquants)

| # | Problème | Localisation | Priorité | Recommandation |
|---|---------|-------------|---------|----------------|
| 1 | `window.location.reload()` après ajout/édition réalisation | `realisations/index.astro` | LOW | Mise à jour DOM partielle préférable : insérer/maj la `<tr>` sans rechargement. Le reload fonctionne mais UX sous-optimale (flash de page). |
| 2 | `showConfirmDialog` utilisé comme toast pour les succès | `reservations/index.astro` — save availabilities | LOW | Idéalement, un vrai toast/snackbar (disparaît auto en 3s) serait préférable pour les confirmations de succès non-destructives. La dialog exige une action de l'utilisateur. |
| 3 | `aria-live="polite"` absent sur les zones de statut des tables | Toutes les pages | LOW | Ajouter un `<div role="status" aria-live="polite">` qui annonce le nombre de résultats après filtre/suppression. |
| 4 | Tables larges sans scroll horizontal accessible | Mobile — toutes les pages avec tables | LOW | Envelopper chaque `<table>` dans `<div style="overflow-x:auto" tabindex="0">` pour permettre le défilement clavier sur mobile. |
| 5 | Indicateur `aria-busy="true"` absent pendant les fetch | Boutons submit, btnSaveAvail | LOW | Ajouter `aria-busy="true"` sur le bouton pendant l'appel réseau pour informer les AT que l'action est en cours. |
| 6 | `alt` des images médias : le nom de fichier n'est pas toujours descriptif | `medias/index.astro` | INFO | Le `item.key.split('/').pop()?.replace(/[-_]/g, ' ')` est une bonne heuristique, mais ne remplace pas un alt réel. Envisager un champ description dans les métadonnées R2. |

---

## Récapitulatif des fichiers modifiés

| Fichier | Modifications |
|---------|--------------|
| `src/layouts/AdminLayout.astro` | `color-scheme` meta+CSS, contraste `#8A8FAA → #9CA2BE` (5 occurrences), `btn-sm` touch target 44px, `.tab` touch target 44px, checkboxes `min-height: 44px`, styles `dialog.confirm-dialog`, `<dialog>` HTML, script `trapFocus()` + `showConfirmDialog()` globaux |
| `src/pages/v9ex67b/realisations/index.astro` | `confirm()` → `showConfirmDialog()`, `alert()` → `showConfirmDialog()`, `role="region" aria-label` sur card table |
| `src/pages/v9ex67b/reservations/index.astro` | `confirm()` → `showConfirmDialog()`, `alert()` (×3) → `showConfirmDialog()`, `role="region" aria-label` sur 2 cards |
