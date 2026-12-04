# Guide UX/UI — Se démarquer des designs IA standard

Référentiel de conception pour applications qui ne ressemblent pas à une sortie ChatGPT.
Testé sur une GMAO industrielle, applicable à tout logiciel métier.

---

## Pourquoi ce guide

Les applications générées par IA partagent des signatures visuelles reconnaissables : coins ultra-arrondis partout, dégradés gratuits, cartes flottantes sans hiérarchie, palette pastel interchangeable, typographie générique. Un utilisateur métier les repère en 3 secondes et perd confiance.

Ce guide liste les règles concrètes qui ancrent une application dans le réel.

---

## 1. Palette — Avoir un parti pris, pas un arc-en-ciel

- **1.1** — Une couleur dominante, pas cinq. Choisir UNE teinte directrice et en décliner 2-3 nuances (fond, action, accent). Le reste est gris ou blanc.
- **1.2** — Les couleurs sémantiques sont réservées à leur sens. Rouge = danger/suppression. Vert = succès/opérationnel. Orange = attention/seuil.
- **1.3** — Les fonds ne sont pas blancs purs. Un fond légèrement teinté (#EAF2F8, #F7F5F2) donne une identité immédiate. Mais un seul ton de fond — pas un dégradé.
- **1.4** — Pas de dégradés décoratifs. Un aplat de couleur franche avec un hover subtil est plus professionnel qu'un dégradé bleu-violet.

## 2. Typographie — Choisir une police, pas la police par défaut

- **2.1** — Une police de titre ≠ la police système. Utiliser une police nommée pour les titres (Trebuchet MS, DM Sans, Source Sans Pro…). Le corps reste en sans-serif système.
- **2.2** — Minimum 3 tailles, maximum 5. Titre principal (18-22pt bold), sous-titre/section (14-16pt bold), corps (12-13pt), légende (10-11pt).
- **2.3** — Le bold a un rôle, pas un style. Le gras marque les en-têtes de section et les valeurs critiques. Jamais du gras sur des phrases entières.

## 3. Navigation — Montrer où l'on est, pas juste où l'on peut aller

- **3.1** — L'onglet actif doit être évident sans légende. Contraste fort : pastille blanche sur fond coloré, ou fond inversé.
- **3.2** — Icône + texte, jamais icône seule. Le combo icône (grande) + libellé (petit, dessous) donne un repère visuel rapide ET une certitude.
- **3.3** — La navigation ne mange pas l'écran. L'espace utile est pour les données, pas pour le chrome UI.
- **3.4** — Un bandeau d'identité en haut, pas un header géant. Logo + nom de l'application. Pas de barre de recherche globale, pas de notifications cloche, pas de photo de profil ronde.

## 4. Cartes et listes — La structure parle avant le contenu

- **4.1** — La carte a un signal visuel latéral, pas une ombre portée. Une bande de couleur à gauche (4px) sur fond blanc encode un statut (rouge = critique, vert = OK, orange = attention).
- **4.2** — Les listes sont triées par urgence, pas par date de création. Tri par défaut = urgence ou criticité décroissante.
- **4.3** — Pas de grille de cartes si une liste suffit. Registres, stock, personnel = listes. Actifs avec photos = grille possible.
- **4.4** — Les éléments vides ont un message utile, pas un dessin. Un texte sobre avec un lien d'action, pas d'illustration SVG mignonne.

## 5. Formulaires — Guider, pas décorer

- **5.1** — Les sections sont repliables, pas toutes ouvertes. Un formulaire long a des blocs repliables avec un indicateur de dépliement.
- **5.2** — Les champs obligatoires sont marqués par absence, pas par astérisque. Marquer les champs optionnels avec "(optionnel)".
- **5.3** — Les listes déroulantes ont des valeurs réelles, pas des placeholders poétiques. Le placeholder dit le nom du champ. L'instruction est dans le label au-dessus.
- **5.4** — La validation est immédiate et locale, pas un toast en haut de page. Le champ en erreur se borde de rouge avec le message juste en dessous.

## 6. Feedback — Sons, couleurs et mots, pas des animations

- **6.1** — Un son court pour les actions critiques. Succès, erreur, suppression. Le retour auditif confirme sans détourner les yeux.
- **6.2** — Les confirmations destructives sont doubles, pas simples. Supprimer = deux confirmations successives.
- **6.3** — Pas de micro-animations sur chaque interaction. L'interface doit répondre instantanément. Animation uniquement quand elle transmet de l'information.

## 7. Permissions — Visible mais verrouillé, jamais caché

- **7.1** — Un bouton interdit est grisé, jamais invisible.
- **7.2** — Le rôle est affiché en permanence.
- **7.3** — La hiérarchie des rôles est un sur-ensemble, pas un arbre.

## 8. Données et graphiques — Utiles, pas décoratifs

- **8.1** — Chaque graphique a une question à laquelle il répond.
- **8.2** — Axes lisibles, grille discrète, pas de fioritures. Fond harmonisé avec l'app, bordures haut/droite supprimées, grille horizontale pointillée.
- **8.3** — Les KPI sont des cartes avec un seul chiffre gros. Un titre (12pt), un chiffre (28-36pt bold), une couleur de contexte.
- **8.4** — Les périodes sont sélectionnables, pas codées en dur. Deux champs date "Du / Au" + un bouton Actualiser.

## 9. Responsive et robustesse — Pour le vrai monde

- **9.1** — Tester sur un écran 1366x768, pas un 4K.
- **9.2** — L'app fonctionne hors-ligne.
- **9.3** — Les exports sont natifs (PDF, Excel, CSV), pas des "Share link".

## 10. L'anti-checklist — Les 12 signaux d'une UI générée par IA

Si l'app coche plus de 3 cases, elle a un problème de crédibilité :

1. Coins arrondis identiques partout (border-radius 12px sur tout)
2. Dégradé bleu-violet sur le header ou les boutons principaux
3. Police Inter ou system-ui sans personnalisation
4. Cartes avec box-shadow et aucun signal de statut
5. Icônes seules sans libellé dans la navigation
6. État vide avec illustration SVG mignonne
7. Un seul niveau de confirmation pour les suppressions
8. Boutons masqués selon les permissions au lieu de grisés
9. Graphiques avec fond blanc pur et grille épaisse
10. Pas d'export PDF/Excel — juste "Copy to clipboard"
11. Aucun feedback sonore
12. Layout grille 3 colonnes pour des données qui n'ont rien de visuel

---

> **Résumé** — Une bonne interface métier a un parti pris visuel, encode l'information dans sa structure (couleurs, bandes, positions), respecte le contexte physique de son utilisateur (bruit, distance, écran moyen) et ne décore jamais ce qu'elle peut simplement dire.
