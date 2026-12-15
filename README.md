# BE-ESGIS — Banque d'épreuves & bibliothèque de ressources

Site statique (HTML + Tailwind CDN + JavaScript) qui donne accès aux anciennes épreuves, cours, TD, corrigés et notes de l'ESGIS, de la Licence 1 à la Licence 3, classés par **niveau**, **matière**, **type** et **année académique**, avec aperçu et téléchargement.

## Structure

| Fichier | Rôle |
|---|---|
| `index.html` | Accueil : recherche globale, filtres (épreuves, cours, TD/TP, corrigés, niveau), accès L1/L2/L3 et aux mini-quiz |
| `l1.html`, `l2.html`, `l3.html` | Ressources d'un niveau : recherche, filtres matière / type / année, navigation par matière, onglet « Quiz » de chaque matière et quiz express (`l1.html#quiz`) |
| `assets/app.js` | Logique commune : recherche, filtres, aperçu (PDF, Word/PowerPoint, photos, vidéos), téléchargement |
| `assets/catalogue.js` | **Généré automatiquement** : liste de toutes les ressources classées |
| `assets/config.js` | Thème Tailwind (polices, couleurs de la charte) + liens du site (dépôt, « Soumettre », « Devenir mentor », « Proposer une question ») |
| `assets/quiz.js` | Moteur des mini-quiz : QCM corrigés à chaque réponse, cartes mémo, meilleurs scores enregistrés dans le navigateur |
| `assets/quiz-questions.js` | **Banque de questions** des mini-quiz, matière par matière (à compléter à la main) |
| `assets/style.css` | Styles communs à toutes les pages : charte, dossiers de l'accueil, onglets, puces, quiz, modales |
| `outils/generer_catalogue.py` | Script qui scanne les dossiers et régénère le catalogue |
| `outils/fichiers_ecartes.txt` | Fichiers volontairement non publiés (données personnelles, > 95 Mo) |

Les documents restent dans leurs dossiers d'origine (`L1 - Matières`, `archiveL1`, `Dossier L2IRT`, `COURS ET EPREUVES L2`). Pour la L3, créez un dossier `L3` (ou `Dossier L3`) : il sera pris en compte automatiquement.

## Ajouter des ressources

1. Déposez les fichiers dans le bon dossier (ex. `L1 - Matières/Langage SQL/Langage SQL - Épreuves/`).
   Un nom explicite améliore le classement : `CT SQL L1IRT G2 2023-2024.pdf`, `Rattrapage Merise 2022.docx`, `TD3 Algorithmique.pdf`…
2. Depuis le dossier `BE-ESGIS`, lancez :
   ```
   python outils/generer_catalogue.py
   ```
3. Vérifiez `outils/fichiers_ecartes.txt`, puis publiez (commit + push).

Le script reconnaît automatiquement :
- **le type** : contrôle continu (CC, devoir, partiel), examen / contrôle terminal (CT), rattrapage (S2), corrigé, cours, TD, TP, exposé, fiche, notes en photos, vidéo ;
- **l'année académique** : `2023-2024`, `23-24`, `2022`, ou la date des photos WhatsApp (`IMG-20230115-WA…`) ;
- **les groupes** : `G1`, `groupe 2`, `G1_G2_G3`… ;
- **les doublons** : copies identiques et versions PDF + Word d'un même document sont regroupées.

Les règles (matières, mots-clés, exclusions) se modifient en haut du script.

## Mini-quiz de révision

Chaque matière a un onglet **Quiz** (QCM noté ou cartes mémo), et chaque niveau un **quiz express** qui mélange les questions de plusieurs matières (`l1.html#quiz`, `l2.html#quiz`). Les meilleurs scores restent dans le navigateur de l'étudiant : rien n'est envoyé.

Pour ajouter des questions, ouvrez `assets/quiz-questions.js` et complétez la liste de la matière (son identifiant est celui de `assets/catalogue.js`, par exemple `l1-sql`) :

```js
"l1-sql": [
    { q: "Quelle clause filtre les groupes après un GROUP BY ?", r: ["HAVING", "WHERE", "ORDER BY", "DISTINCT"], ok: 0, e: "WHERE filtre les lignes avant le regroupement." },
],
```

- `r` : 2 à 6 réponses ; `ok` : position de la bonne réponse (0 = la première). L'ordre est mélangé à l'affichage.
- `e` : explication affichée après la réponse ; `code` (facultatif) : bloc de code sous l'énoncé.
- Une matière sans questions affiche « Quiz en préparation » avec un lien « Proposer une question ».

Les questions fournies ont été rédigées avec l'aide d'une IA à partir des programmes : faites-les relire par la promo et corrigez-les si besoin (chaque question a un lien « Signaler une erreur »).

## Points d'attention

- **Données personnelles** : les fichiers listés dans `outils/fichiers_ecartes.txt` (listes d'apprenants, jurys, pièce d'identité, copies nominatives…) ne sont pas affichés sur le site, **mais ils restent accessibles s'ils sont poussés sur GitHub**. Retirez-les du dépôt (`git rm --cached "<fichier>"`) ou déplacez-les hors du dossier.
- **Taille** : GitHub refuse les fichiers de plus de 100 Mo ; ils sont exclus du catalogue.
- **Aperçu Word / PowerPoint** : utilise la visionneuse Office en ligne, donc fonctionne uniquement une fois le site publié (GitHub Pages). Les PDF et images s'affichent aussi en local.
- **Mobile** : l'aperçu PDF s'ouvre dans un nouvel onglet (les navigateurs mobiles affichent mal les PDF intégrés).
- **Liens « Soumettre » / « Devenir mentor »** : par défaut, ils ouvrent une *issue* sur le dépôt GitHub. Remplacez-les dans `assets/config.js` par un formulaire, un lien WhatsApp ou une adresse e-mail.
