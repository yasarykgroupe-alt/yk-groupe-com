---
name: Rapports agents systématiques
description: Chaque agent de la constellation doit sauvegarder son rapport en fichier immédiatement après complétion, avant de passer à l'agent suivant
type: feedback
originSessionId: da24112c-2911-40b0-825a-a91b96bae484
---
Sauvegarder le rapport de chaque agent vers `reports/YYYY-MM-DD-mode[N]-agent[N]-[nom].md` immédiatement après que l'agent a terminé son analyse — pas seulement sur demande explicite du user.

**Why:** L'utilisateur a constaté que les rapports des Agents 2, 3 et 4 n'avaient pas été sauvegardés automatiquement après le Mode 1 du 2026-05-05. Feedback explicite : "les rapports doivent être systématiques pour les corrections, c'est très important tu sais."

**How to apply:** En Mode 1 ou autre mode multi-agents :
1. Terminer l'analyse de l'agent
2. Écrire le fichier rapport AVANT de continuer à l'agent suivant
3. Confirmer le chemin du fichier créé dans la réponse
4. Le rapport de synthèse Master Orchestrator doit aussi être sauvegardé : `reports/YYYY-MM-DD-mode[N]-synthesis.md`
