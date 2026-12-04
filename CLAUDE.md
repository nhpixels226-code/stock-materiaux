# Stock Matériaux — contexte projet

## Objectif
Application de suivi de stock de matériaux/agrégats pour une centrale (béton / enrobage) au Burkina Faso.
Trois notions seulement : **entrées** (livraisons), **sorties** (consommations), **stock disponible** = entrées − sorties.

## Contraintes non négociables
- **Hors ligne total** : aucune connexion sur site. Aucun CDN, aucune police ou librairie externe chargée depuis internet.
- **Un seul utilisateur, un seul appareil** (téléphone Android ou PC Windows).
- Interface **en français**, formats français (virgule décimale, dates jj/mm/aaaa).
- Données dans **IndexedDB** (stores `kv` → clé `state`, et `photos`). Ne jamais casser la compatibilité avec les sauvegardes `.json` existantes (`app: "stock-materiaux"`, `version: 1`).

## État actuel (v1 — `Stock_Materiaux.html`, fichier unique)
- Écrans : Stock (cartes par matériau, statut OK / À commander / Rupture, entrées-sorties du mois), Entrée, Sortie, Historique (filtres, détail, modifier, supprimer), Réglages (matériaux + unité + seuil, export CSV, sauvegarde/restauration JSON).
- Entrée : date, N° bon/BL, fournisseur, matériau, quantité, **photo du bon** (compressée en JPEG ~1400 px), observation.
- Sortie : date, N° bon de sortie, matériau, quantité ; alerte si stock insuffisant.
- Données de départ : 9 livraisons réelles (oct.–nov. 2026), 5 matériaux (Gravier 15/25 T, Gravier 5/15 T, Sable rivière m³, Sable carrière m³, Ciment T).

## Prochaine étape : PWA
- Découper en `index.html`, `app.js`, `style.css`, `manifest.webmanifest`, `sw.js`, icônes.
- Service worker en cache-first pour fonctionner 100 % hors ligne après la première installation.
- Installable sur Android (« Ajouter à l'écran d'accueil ») et sur PC via Chrome/Edge.
- Demander `navigator.storage.persist()` et rappeler à l'utilisateur de faire une sauvegarde régulière.

## Règles UX / UI (anti-design « générique IA »)
Référentiel complet → [`GUIDE_UX_UI.md`](GUIDE_UX_UI.md). Règles prioritaires pour Stock Matériaux :
- **Palette** : une couleur dominante (bleu industrie ou orange logistique), 2-3 nuances. Fond légèrement teinté, jamais #FFFFFF pur. Zéro dégradé décoratif. Rouge/vert/orange réservés aux statuts.
- **Typographie** : titres en Trebuchet MS (ou police nommée hors-ligne), corps en sans-serif système. 3 à 5 tailles max. Bold uniquement sur titres et valeurs critiques.
- **Navigation** : icône + texte toujours, onglet actif à contraste fort, bandeau d'identité compact.
- **Cartes** : bande latérale 4 px colorée par statut (OK vert, À commander orange, Rupture rouge), pas de box-shadow. Tri par criticité, pas par date.
- **Formulaires** : champs optionnels marqués "(optionnel)", validation locale immédiate sous le champ, sections repliables si > 5 champs.
- **Feedback** : sons courts (succès/erreur/suppression), double confirmation pour les suppressions, zéro micro-animation décorative.
- **Anti-signaux IA** : pas de border-radius 12 px partout, pas de dégradés bleu-violet, pas d'illustrations SVG mignonnes pour états vides, pas de grille 3 colonnes si une liste suffit.

## Méthode de travail
- Un changement à la fois → test → commit Git avec un message clair en français.
- Toujours tester sur un écran mobile (≈ 390 px de large) et sur PC.
- Ne jamais supprimer de données utilisateur sans confirmation explicite.
