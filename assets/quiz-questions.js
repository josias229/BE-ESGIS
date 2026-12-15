/* Banque de questions des mini-quiz BE-ESGIS (QCM et cartes mémo).

   Une entrée par matière, repérée par son identifiant (le même que dans assets/catalogue.js) :
     "l1-sql": [
       { q: "Énoncé de la question", r: ["Bonne réponse", "Réponse 2", "Réponse 3", "Réponse 4"], ok: 0, e: "Explication" },
     ],
   - r  : 2 à 6 réponses proposées ; ok : position de la bonne réponse dans r (0 = la première).
          Par convention la bonne réponse est placée en premier : l'ordre est de toute façon mélangé à l'affichage.
   - e  : explication affichée après la réponse (facultative mais conseillée).
   - code : bloc de code affiché sous l'énoncé (facultatif). Le texte entre accents graves `…` s'affiche en police code.
   Questions rédigées avec l'aide d'une IA à partir des programmes : relisez-les et corrigez-les si besoin.
   Une matière sans entrée affiche « Quiz en préparation ». */
window.QUIZ_QUESTIONS = {

    /* ============================== LICENCE 1 ============================== */

    "l1-algo": [
        { q: "Quelle structure répète un bloc tant qu'une condition est vraie, en testant la condition AVANT chaque passage ?", r: ["Tant que … faire", "Répéter … jusqu'à", "Si … alors … sinon", "Selon … cas"], ok: 0, e: "« Tant que » teste la condition avant d'entrer dans la boucle : le bloc peut ne jamais s'exécuter. « Répéter … jusqu'à » teste après, donc le bloc s'exécute au moins une fois." },
        { q: "Combien de fois s'exécute le corps de la boucle `Pour i ← 1 à 10 pas 2` ?", r: ["5 fois", "10 fois", "4 fois", "6 fois"], ok: 0, e: "i prend successivement les valeurs 1, 3, 5, 7 et 9 : cinq passages." },
        { q: "Que valent a et b après l'exécution de ces instructions ?", code: "a ← 5\nb ← 3\na ← a + b\nb ← a − b\na ← a − b", r: ["a = 3 et b = 5", "a = 5 et b = 3", "a = 8 et b = 5", "a = 3 et b = 8"], ok: 0, e: "a devient 8, puis b = 8 − 3 = 5, puis a = 8 − 5 = 3 : les deux valeurs ont été échangées sans variable temporaire." },
        { q: "Quelle est la valeur de `17 mod 5` ?", r: ["2", "3", "3,4", "12"], ok: 0, e: "17 = 3 × 5 + 2 : le reste de la division entière est 2." },
        { q: "Quelle condition un tableau doit-il remplir pour qu'on puisse y faire une recherche dichotomique ?", r: ["Être trié", "Ne contenir que des entiers", "Avoir une taille paire", "Ne contenir aucun doublon"], ok: 0, e: "La dichotomie compare la valeur cherchée à l'élément du milieu pour éliminer une moitié du tableau : ce n'est possible que si les valeurs sont triées." },
        { q: "Dans le pire des cas, combien de comparaisons fait une recherche séquentielle dans un tableau de n éléments ?", r: ["n (complexité O(n))", "log₂ n (complexité O(log n))", "1 (complexité O(1))", "n² (complexité O(n²))"], ok: 0, e: "Si l'élément est absent ou en dernière position, on parcourt les n cases une par une." },
    ],

    "l1-c": [
        { q: "Quel format utilise-t-on dans `printf` pour afficher un entier de type `int` ?", r: ["`%d`", "`%f`", "`%c`", "`%s`"], ok: 0, e: "`%f` sert aux réels, `%c` aux caractères et `%s` aux chaînes." },
        { q: "Pourquoi écrit-on `&n` dans `scanf(\"%d\", &n);` ?", r: ["Pour transmettre l'adresse de n, afin que scanf puisse y écrire la valeur lue", "Pour convertir n en entier", "Pour indiquer que n est une constante", "C'est facultatif : il ne sert qu'à la lisibilité"], ok: 0, e: "scanf doit modifier la variable : on lui donne donc son adresse grâce à l'opérateur &." },
        { q: "Que vaut l'expression `7 / 2` lorsque les deux opérandes sont de type `int` ?", r: ["3", "3.5", "4", "Une erreur de compilation"], ok: 0, e: "Entre deux entiers, / est une division entière : la partie décimale est tronquée. Pour obtenir 3.5, il faut qu'au moins un opérande soit réel (7.0 / 2)." },
        { q: "Quel est l'indice du dernier élément d'un tableau déclaré `int t[10];` ?", r: ["9", "10", "11", "1"], ok: 0, e: "Les indices commencent à 0 : un tableau de 10 cases va de t[0] à t[9]." },
        { q: "Quel fichier d'en-tête faut-il inclure pour utiliser `printf` et `scanf` ?", r: ["`<stdio.h>`", "`<stdlib.h>`", "`<math.h>`", "`<string.h>`"], ok: 0, e: "stdio.h (standard input/output) déclare les fonctions d'entrée-sortie." },
        { q: "Par quel caractère se termine une chaîne de caractères en C ?", r: ["Le caractère nul `'\\0'`", "Le retour à la ligne `'\\n'`", "Un espace", "Aucun : la longueur est stockée au début"], ok: 0, e: "Les fonctions comme strlen ou printf parcourent la chaîne jusqu'au caractère nul. Prévoyez donc une case de plus dans le tableau." },
        { q: "Qu'affiche ce programme ?", code: "int i;\nfor (i = 0; i < 3; i++)\n    printf(\"%d \", i);", r: ["0 1 2", "1 2 3", "0 1 2 3", "Rien"], ok: 0, e: "i vaut 0, 1 puis 2 ; à 3, la condition i < 3 devient fausse et la boucle s'arrête." },
    ],

    "l1-web": [
        { q: "Quelle balise HTML crée un lien hypertexte ?", r: ["`<a>`", "`<link>`", "`<href>`", "`<url>`"], ok: 0, e: "On écrit `<a href=\"page.html\">texte</a>`. La balise `<link>`, placée dans `<head>`, relie une ressource comme une feuille CSS." },
        { q: "Quelle propriété CSS change la couleur du texte ?", r: ["`color`", "`font-color`", "`text-color`", "`background-color`"], ok: 0, e: "`background-color` change la couleur de fond ; `font-color` et `text-color` n'existent pas." },
        { q: "Quel sélecteur CSS cible l'élément qui porte l'attribut `id=\"menu\"` ?", r: ["`#menu`", "`.menu`", "`menu`", "`*menu`"], ok: 0, e: "# cible un identifiant, . cible une classe, et un nom seul cible une balise." },
        { q: "Dans le modèle de boîte CSS, quel est l'ordre des zones de l'intérieur vers l'extérieur ?", r: ["contenu, padding, border, margin", "contenu, margin, border, padding", "padding, contenu, border, margin", "contenu, border, padding, margin"], ok: 0, e: "Le padding est l'espace intérieur entre le contenu et la bordure ; la marge est l'espace extérieur, après la bordure." },
        { q: "Quelle méthode JavaScript récupère un élément grâce à son identifiant ?", r: ["`document.getElementById()`", "`document.querySelectorAll()`", "`document.getElementsByClassName()`", "`document.createElement()`"], ok: 0, e: "getElementById renvoie un seul élément. querySelectorAll et getElementsByClassName renvoient des listes." },
        { q: "En JavaScript, que renvoie l'expression `\"5\" + 3` ?", r: ["La chaîne \"53\"", "Le nombre 8", "La chaîne \"8\"", "NaN"], ok: 0, e: "Avec une chaîne, + concatène : 3 est converti en texte. En revanche, `\"5\" - 3` vaut 2, car - convertit en nombre." },
    ],

    "l1-php": [
        { q: "Par quel caractère commence le nom d'une variable en PHP ?", r: ["`$`", "`@`", "`#`", "`&`"], ok: 0, e: "Exemple : `$nom = \"Afi\";`" },
        { q: "Quel opérateur concatène deux chaînes en PHP ?", r: ["Le point `.`", "Le plus `+`", "L'esperluette `&`", "La virgule `,`"], ok: 0, e: "`$a . \" \" . $b` assemble les chaînes. En PHP, + additionne des nombres." },
        { q: "Quelle superglobale contient les données d'un formulaire envoyé avec `method=\"post\"` ?", r: ["`$_POST`", "`$_GET`", "`$_SESSION`", "`$_SERVER`"], ok: 0, e: "$_GET reçoit les paramètres passés dans l'URL ; $_POST, ceux du corps de la requête." },
        { q: "Quelle fonction démarre ou reprend une session ?", r: ["`session_start()`", "`session_open()`", "`start_session()`", "`session_begin()`"], ok: 0, e: "Elle doit être appelée avant tout affichage HTML, sinon les en-têtes ont déjà été envoyés." },
        { q: "Avec PDO, pourquoi utiliser une requête préparée (`prepare` puis `execute`) ?", r: ["Pour se protéger des injections SQL en séparant la requête des données", "Pour accélérer l'affichage de la page", "Pour éviter d'ouvrir une connexion à la base", "Parce que `query()` n'existe pas dans PDO"], ok: 0, e: "Les valeurs saisies par l'utilisateur sont transmises à part : elles ne peuvent pas modifier la structure de la requête SQL." },
        { q: "Si le fichier est introuvable, quelle est la différence entre `include` et `require` ?", r: ["include affiche un avertissement et continue ; require arrête le script par une erreur fatale", "require affiche un avertissement ; include arrête le script", "Il n'y a aucune différence", "include ne fonctionne qu'avec des fichiers HTML"], ok: 0, e: "On utilise require pour les fichiers indispensables (connexion à la base, configuration…)." },
    ],

    "l1-bd": [
        { q: "Qu'est-ce qu'une clé primaire ?", r: ["Un attribut (ou groupe d'attributs) qui identifie chaque ligne d'une table de façon unique", "Le premier attribut déclaré dans la table", "Un attribut qui fait référence à une autre table", "Un index créé sur toutes les colonnes"], ok: 0, e: "Elle ne peut être ni vide (NULL) ni en double." },
        { q: "À quoi sert une clé étrangère ?", r: ["À référencer la clé primaire d'une autre table pour relier les données", "À chiffrer les données sensibles", "À trier les lignes d'une table", "À donner un nom à la table"], ok: 0, e: "Elle garantit l'intégrité référentielle : on ne peut pas citer une ligne qui n'existe pas dans la table référencée." },
        { q: "Une relation est en première forme normale (1FN) si :", r: ["Tous ses attributs sont atomiques : une seule valeur par case", "Elle ne contient aucune clé étrangère", "Elle compte moins de dix attributs", "Elle n'a pas de clé primaire"], ok: 0, e: "Une colonne « téléphones » contenant plusieurs numéros viole la 1FN." },
        { q: "En algèbre relationnelle, quel opérateur ne garde que les lignes qui vérifient une condition ?", r: ["La sélection (σ)", "La projection (π)", "La jointure (⋈)", "L'union (∪)"], ok: 0, e: "La sélection filtre les lignes ; c'est l'équivalent du WHERE en SQL." },
        { q: "En algèbre relationnelle, la projection permet de :", r: ["Ne garder que certaines colonnes", "Ne garder que certaines lignes", "Fusionner deux tables", "Trier le résultat"], ok: 0, e: "La projection correspond à la liste des colonnes écrite après SELECT." },
        { q: "Quelle forme normale élimine les dépendances transitives (un attribut non clé qui dépend d'un autre attribut non clé) ?", r: ["La troisième forme normale (3FN)", "La première forme normale (1FN)", "La deuxième forme normale (2FN)", "Aucune forme normale ne les traite"], ok: 0, e: "La 2FN élimine les dépendances envers une partie seulement de la clé ; la 3FN élimine les dépendances transitives." },
    ],

    "l1-sql": [
        { q: "Quelle clause filtre les groupes obtenus après un `GROUP BY` ?", r: ["`HAVING`", "`WHERE`", "`ORDER BY`", "`DISTINCT`"], ok: 0, e: "WHERE filtre les lignes avant le regroupement ; HAVING filtre les groupes, par exemple `HAVING COUNT(*) > 2`." },
        { q: "Quel mot-clé supprime les doublons dans le résultat d'un `SELECT` ?", r: ["`DISTINCT`", "`UNIQUE`", "`GROUP`", "`DELETE`"], ok: 0, e: "Exemple : `SELECT DISTINCT ville FROM etudiant;`. UNIQUE est une contrainte de table, pas une option du SELECT." },
        { q: "À quelle catégorie de commandes appartiennent CREATE, ALTER et DROP ?", r: ["Le LDD (langage de définition des données)", "Le LMD (langage de manipulation des données)", "Le LCD (langage de contrôle des données)", "Les commandes de transaction"], ok: 0, e: "Le LMD regroupe SELECT, INSERT, UPDATE et DELETE ; le LCD, GRANT et REVOKE ; les transactions, COMMIT et ROLLBACK." },
        { q: "Que renvoie la requête `SELECT COUNT(*) FROM etudiant;` ?", r: ["Le nombre de lignes de la table etudiant", "La somme des identifiants", "Le nombre de colonnes", "Toutes les lignes de la table"], ok: 0, e: "COUNT(*) compte les lignes. COUNT(colonne) ne compte que les valeurs non NULL de cette colonne." },
        { q: "Que renvoie `A LEFT JOIN B` ?", r: ["Toutes les lignes de A, avec les données de B correspondantes, ou NULL s'il n'y en a pas", "Uniquement les lignes présentes à la fois dans A et dans B", "Toutes les lignes de B, même sans correspondance dans A", "Le produit cartésien de A et B"], ok: 0, e: "La table de gauche est conservée en entier. Une jointure interne (INNER JOIN) ne garde que les correspondances." },
        { q: "Quelle requête trie les étudiants par moyenne décroissante ?", r: ["`SELECT * FROM etudiant ORDER BY moyenne DESC;`", "`SELECT * FROM etudiant SORT BY moyenne DESC;`", "`SELECT * FROM etudiant ORDER moyenne DOWN;`", "`SELECT * FROM etudiant GROUP BY moyenne DESC;`"], ok: 0, e: "ORDER BY trie ; ASC (par défaut) donne l'ordre croissant et DESC l'ordre décroissant." },
        { q: "Quelle commande annule les modifications d'une transaction qui n'a pas encore été validée ?", r: ["`ROLLBACK`", "`COMMIT`", "`REVOKE`", "`DROP`"], ok: 0, e: "COMMIT valide définitivement la transaction ; ROLLBACK revient à l'état d'avant." },
    ],

    "l1-merise": [
        { q: "Dans le MCD, que signifie la cardinalité « 0,n » côté Client pour l'association Passer (Client – Commande) ?", r: ["Un client peut passer aucune, une ou plusieurs commandes", "Un client passe exactement une commande", "Une commande peut être passée par plusieurs clients", "Un client passe au moins une commande"], ok: 0, e: "Une cardinalité se lit depuis l'entité : 0 est le minimum, n le maximum de participations d'un client à l'association." },
        { q: "Quel modèle Merise décrit les données au niveau conceptuel, sans dépendre d'un SGBD ?", r: ["Le MCD (modèle conceptuel des données)", "Le MLD (modèle logique des données)", "Le MPD (modèle physique des données)", "Le MCT (modèle conceptuel des traitements)"], ok: 0, e: "Le MLD traduit le MCD en tables ; le MPD l'adapte à un SGBD précis ; le MCT décrit les traitements, pas les données." },
        { q: "Lors du passage au MLD, une association de cardinalités (x,1) d'un côté et (x,n) de l'autre devient :", r: ["Une clé étrangère dans la table de l'entité côté (x,1)", "Une nouvelle table contenant deux clés étrangères", "Une clé étrangère dans la table de l'entité côté (x,n)", "Rien : elle disparaît"], ok: 0, e: "L'entité qui participe au plus une fois reçoit l'identifiant de l'autre. Par exemple, Commande reçoit le numéro du client." },
        { q: "Une association dont les cardinalités maximales valent n des deux côtés devient dans le MLD :", r: ["Une table dont la clé primaire réunit les identifiants des entités reliées", "Une clé étrangère dans l'une des deux tables, au choix", "La fusion des deux entités en une seule table", "Un simple index"], ok: 0, e: "Exemple : Étudiant (0,n) – Suivre – (1,n) Cours donne la table Suivre(#idEtudiant, #idCours, …)." },
        { q: "Qu'est-ce que l'identifiant d'une entité ?", r: ["Une propriété (ou un groupe de propriétés) qui distingue chaque occurrence", "Le nom de l'entité dans le schéma", "L'association entre deux entités", "Une valeur calculée à partir des autres propriétés"], ok: 0, e: "On le souligne dans le MCD ; il devient la clé primaire de la table dans le MLD." },
        { q: "Que signifie la dépendance fonctionnelle A → B ?", r: ["À une valeur de A correspond une seule valeur de B", "À une valeur de B correspond une seule valeur de A", "A et B ont toujours la même valeur", "A et B sont dans deux tables différentes"], ok: 0, e: "Exemple : numéro de matricule → nom de l'étudiant." },
    ],

    "l1-ato": [
        { q: "Quelle est la valeur décimale du nombre binaire 1011 ?", r: ["11", "13", "9", "1 011"], ok: 0, e: "1×8 + 0×4 + 1×2 + 1×1 = 11." },
        { q: "Comment s'écrit 255 en hexadécimal ?", r: ["FF", "F0", "EE", "100"], ok: 0, e: "255 = 15 × 16 + 15, et 15 s'écrit F : on obtient FF." },
        { q: "Combien de bits contient un octet ?", r: ["8", "4", "16", "10"], ok: 0, e: "Un octet compte 8 bits et peut donc coder 2⁸ = 256 valeurs (de 0 à 255)." },
        { q: "Quelle porte logique donne 1 uniquement lorsque ses deux entrées valent 1 ?", r: ["ET (AND)", "OU (OR)", "OU exclusif (XOR)", "NON-OU (NOR)"], ok: 0, e: "OU donne 1 dès qu'une entrée vaut 1 ; XOR donne 1 quand les entrées sont différentes." },
        { q: "D'après la loi de De Morgan, NON(A ET B) est égal à :", r: ["NON A OU NON B", "NON A ET NON B", "A OU B", "NON(A OU B)"], ok: 0, e: "Pour complémenter un produit, on complémente chaque variable et on remplace ET par OU." },
        { q: "Dans un tableau de Karnaugh, deux cases adjacentes diffèrent de :", r: ["Un seul bit (code de Gray)", "Deux bits", "Tous les bits", "Aucun bit"], ok: 0, e: "C'est pourquoi les lignes et colonnes sont numérotées 00, 01, 11, 10 : on peut ainsi regrouper les cases voisines." },
        { q: "Quelle mémoire perd son contenu lorsque l'ordinateur est éteint ?", r: ["La RAM (mémoire vive)", "La ROM (mémoire morte)", "Le disque SSD", "La clé USB"], ok: 0, e: "La RAM est volatile. ROM, SSD et clé USB conservent leurs données sans alimentation." },
    ],

    "l1-linux": [
        { q: "Quelle commande affiche le répertoire courant ?", r: ["`pwd`", "`cd`", "`ls`", "`whoami`"], ok: 0, e: "pwd signifie « print working directory ». whoami affiche le nom de l'utilisateur." },
        { q: "Quelle commande liste aussi les fichiers cachés (dont le nom commence par un point) ?", r: ["`ls -a`", "`ls -l`", "`ls -h`", "`ls -r`"], ok: 0, e: "-l affiche le format détaillé, -h des tailles lisibles et -r inverse l'ordre de tri." },
        { q: "Que signifient les droits `rwxr-x---` ?", r: ["Propriétaire : tous les droits ; groupe : lecture et exécution ; autres : aucun droit", "Propriétaire : lecture seule ; groupe et autres : tous les droits", "Tout le monde peut lire, écrire et exécuter", "Propriétaire : lecture et écriture ; groupe : aucun droit ; autres : exécution"], ok: 0, e: "Les droits se lisent par blocs de trois : propriétaire (rwx), groupe (r-x), autres (---)." },
        { q: "Quelle valeur octale correspond aux droits `rwxr-xr-x` ?", r: ["755", "644", "777", "700"], ok: 0, e: "r = 4, w = 2, x = 1 : rwx = 7 et r-x = 5, donc 755." },
        { q: "Quelle commande crée un répertoire ?", r: ["`mkdir`", "`touch`", "`rmdir`", "`mv`"], ok: 0, e: "touch crée un fichier vide, rmdir supprime un répertoire vide et mv déplace ou renomme." },
        { q: "Quel répertoire contient principalement les fichiers de configuration du système ?", r: ["`/etc`", "`/home`", "`/bin`", "`/tmp`"], ok: 0, e: "/home contient les dossiers personnels, /bin les commandes de base et /tmp les fichiers temporaires." },
    ],

    "l1-reseaux": [
        { q: "Combien de couches compte le modèle OSI ?", r: ["7", "4", "5", "8"], ok: 0, e: "Physique, Liaison, Réseau, Transport, Session, Présentation, Application. Le modèle TCP/IP en compte 4." },
        { q: "À quelle couche du modèle OSI travaille un routeur ?", r: ["Couche 3 : Réseau", "Couche 2 : Liaison de données", "Couche 1 : Physique", "Couche 4 : Transport"], ok: 0, e: "Le routeur achemine les paquets grâce aux adresses IP. Le commutateur (switch) travaille en couche 2, avec les adresses MAC." },
        { q: "Combien de bits compte une adresse IPv4 ?", r: ["32", "64", "128", "48"], ok: 0, e: "4 octets de 8 bits. Une adresse IPv6 compte 128 bits et une adresse MAC 48 bits." },
        { q: "Quel est le masque par défaut d'une adresse de classe C ?", r: ["255.255.255.0", "255.0.0.0", "255.255.0.0", "255.255.255.255"], ok: 0, e: "Classe A : /8, classe B : /16, classe C : /24." },
        { q: "Quel protocole attribue automatiquement une adresse IP aux machines d'un réseau ?", r: ["DHCP", "DNS", "HTTP", "FTP"], ok: 0, e: "DHCP fournit l'adresse IP, le masque, la passerelle et les serveurs DNS." },
        { q: "Quel service traduit un nom de domaine (par exemple esgis.org) en adresse IP ?", r: ["DNS", "DHCP", "ARP", "SMTP"], ok: 0, e: "ARP fait une autre traduction : il trouve l'adresse MAC qui correspond à une adresse IP sur le réseau local." },
        { q: "Combien d'adresses d'hôtes utilisables offre un réseau en /24 ?", r: ["254", "256", "255", "24"], ok: 0, e: "2⁸ = 256 adresses, moins l'adresse du réseau et l'adresse de diffusion (broadcast)." },
    ],

    "l1-electricite": [
        { q: "Quelle relation la loi d'Ohm établit-elle entre U, R et I ?", r: ["U = R × I", "U = R / I", "I = R × U", "R = U × I"], ok: 0, e: "U en volts, R en ohms, I en ampères. On en déduit I = U / R et R = U / I." },
        { q: "Quelle est la résistance équivalente de deux résistances de 10 Ω montées en série ?", r: ["20 Ω", "5 Ω", "10 Ω", "100 Ω"], ok: 0, e: "En série, les résistances s'additionnent." },
        { q: "Quelle est la résistance équivalente de deux résistances de 10 Ω montées en parallèle ?", r: ["5 Ω", "20 Ω", "10 Ω", "0,1 Ω"], ok: 0, e: "En parallèle, 1/Req = 1/10 + 1/10 = 2/10, donc Req = 5 Ω." },
        { q: "Quelle est l'unité de la puissance électrique ?", r: ["Le watt (W)", "Le joule (J)", "Le volt (V)", "L'ohm (Ω)"], ok: 0, e: "Le joule mesure une énergie : un watt correspond à un joule par seconde." },
        { q: "Comment branche-t-on un ampèremètre ?", r: ["En série dans le circuit", "En parallèle sur le dipôle", "Entre la phase et la terre", "Indifféremment, cela ne change rien"], ok: 0, e: "Le courant doit le traverser. Le voltmètre, lui, se branche en parallèle." },
        { q: "Une lampe alimentée sous 12 V est traversée par un courant de 0,5 A. Quelle puissance consomme-t-elle ?", r: ["6 W", "24 W", "12,5 W", "0,04 W"], ok: 0, e: "P = U × I = 12 × 0,5 = 6 W." },
        { q: "Que dit la loi des nœuds de Kirchhoff ?", r: ["La somme des courants qui entrent dans un nœud est égale à la somme des courants qui en sortent", "La somme des tensions d'une maille vaut 1", "Le courant est le même dans toutes les branches", "La tension est nulle à chaque nœud"], ok: 0, e: "La loi des mailles, elle, dit que la somme algébrique des tensions le long d'une maille est nulle." },
    ],

    "l1-algebre-logique": [
        { q: "Quelle est la négation de « ∀x ∈ ℝ, P(x) » ?", r: ["∃x ∈ ℝ, non P(x)", "∀x ∈ ℝ, non P(x)", "∃x ∈ ℝ, P(x)", "∀x ∈ ℝ, P(x) est faux ou vrai"], ok: 0, e: "Pour nier « pour tout », il suffit d'exhiber un contre-exemple : « il existe » un x pour lequel P(x) est faux." },
        { q: "Dans quel cas l'implication P ⇒ Q est-elle fausse ?", r: ["Uniquement quand P est vraie et Q fausse", "Quand P est fausse et Q vraie", "Quand P et Q sont fausses", "Quand P et Q sont vraies"], ok: 0, e: "Si P est fausse, l'implication est vraie quelle que soit Q." },
        { q: "Quelle est la contraposée de P ⇒ Q ?", r: ["non Q ⇒ non P", "Q ⇒ P", "non P ⇒ non Q", "P ⇒ non Q"], ok: 0, e: "La contraposée est équivalente à l'implication de départ. Q ⇒ P est la réciproque, qui n'est pas forcément vraie." },
        { q: "Que vaut la somme 1 + 2 + 3 + … + n ?", r: ["n(n + 1) / 2", "n²", "n(n − 1) / 2", "(n + 1) / 2"], ok: 0, e: "Exemple : pour n = 10, on obtient 10 × 11 / 2 = 55." },
        { q: "Que vaut le coefficient binomial « 2 parmi 5 », noté C(5, 2) ?", r: ["10", "20", "5", "25"], ok: 0, e: "C(5, 2) = 5! / (2! × 3!) = (5 × 4) / 2 = 10." },
        { q: "Combien l'ensemble A = {1, 2, 3} possède-t-il de parties (sous-ensembles) ?", r: ["8", "6", "3", "9"], ok: 0, e: "Un ensemble à n éléments a 2ⁿ parties, en comptant l'ensemble vide et A lui-même : 2³ = 8." },
    ],

    /* ============================== LICENCE 2 ============================== */

    "l2-poo": [
        { q: "Qu'est-ce que l'encapsulation ?", r: ["Masquer l'état interne d'un objet et n'y donner accès que par ses méthodes", "Le fait qu'une classe hérite d'une autre", "La possibilité d'écrire plusieurs constructeurs", "La création d'un objet à partir d'une classe"], ok: 0, e: "En pratique : attributs privés et accesseurs (getters et setters) publics qui contrôlent les modifications." },
        { q: "Qu'est-ce qu'un objet ?", r: ["Une instance d'une classe", "Un modèle qui sert à décrire des classes", "Une méthode statique", "Un type primitif"], ok: 0, e: "La classe est le plan ; l'objet est un exemplaire concret créé avec new." },
        { q: "Que permet le polymorphisme ?", r: ["Appeler une même méthode sur des objets de types différents, chacun réagissant à sa façon", "Empêcher qu'une classe soit héritée", "Déclarer plusieurs attributs du même type", "Copier un objet"], ok: 0, e: "Exemple : `forme.aire()` calcule l'aire d'un cercle ou d'un rectangle selon le type réel de l'objet." },
        { q: "Qu'est-ce qu'une classe abstraite ?", r: ["Une classe qu'on ne peut pas instancier directement et qui est destinée à être héritée", "Une classe sans attribut", "Une classe dont toutes les méthodes sont privées", "Une classe qui ne contient que des constantes"], ok: 0, e: "Elle peut déclarer des méthodes abstraites, que les sous-classes concrètes doivent implémenter." },
        { q: "En quoi consiste la surcharge (overloading) d'une méthode ?", r: ["Définir plusieurs méthodes de même nom avec des paramètres différents", "Redéfinir dans une sous-classe une méthode héritée, avec la même signature", "Appeler une méthode dans une boucle", "Rendre une méthode publique"], ok: 0, e: "La redéfinition dans une sous-classe, avec la même signature, s'appelle overriding." },
        { q: "Quelle relation exprime « une Voiture EST UN Véhicule » ?", r: ["L'héritage", "L'agrégation", "La composition", "L'association simple"], ok: 0, e: "« Est un » renvoie à l'héritage. « A un » (une voiture a un moteur) renvoie à la composition ou à l'agrégation." },
    ],

    "l2-java": [
        { q: "Quel mot-clé permet à une classe Java d'hériter d'une autre classe ?", r: ["`extends`", "`implements`", "`inherits`", "`super`"], ok: 0, e: "implements sert à réaliser une interface ; super appelle le constructeur ou une méthode de la classe mère." },
        { q: "De combien de classes une classe Java peut-elle hériter directement ?", r: ["Une seule", "Deux", "Autant que nécessaire", "Aucune"], ok: 0, e: "L'héritage de classes est simple en Java ; en revanche, une classe peut implémenter plusieurs interfaces." },
        { q: "Quelle est la signature de la méthode principale d'un programme Java ?", r: ["`public static void main(String[] args)`", "`public void main()`", "`static int main(String args)`", "`public static main(String[] args)`"], ok: 0, e: "Elle est static : la JVM l'appelle sans créer d'objet." },
        { q: "Qu'affiche ce code ?", code: "String a = new String(\"esgis\");\nString b = new String(\"esgis\");\nSystem.out.println(a == b);\nSystem.out.println(a.equals(b));", r: ["false puis true", "true puis true", "true puis false", "false puis false"], ok: 0, e: "== compare les références : les deux new créent deux objets distincts. equals() compare le contenu des chaînes." },
        { q: "Un attribut déclaré `private` est accessible :", r: ["Uniquement à l'intérieur de sa propre classe", "Dans tout le package", "Uniquement dans les sous-classes", "Partout"], ok: 0, e: "Sans mot-clé, l'accès est limité au package ; protected l'ouvre en plus aux sous-classes ; public, à tout le monde." },
        { q: "Quel mot-clé désigne l'objet courant ?", r: ["`this`", "`super`", "`self`", "`me`"], ok: 0, e: "On l'utilise par exemple dans un constructeur : `this.nom = nom;`." },
        { q: "Quel bloc s'exécute toujours, qu'une exception ait été levée ou non ?", r: ["`finally`", "`catch`", "`throw`", "`else`"], ok: 0, e: "On y place le code de nettoyage, comme la fermeture d'un fichier ou d'une connexion." },
    ],

    "l2-c-avance": [
        { q: "Si `int *p = &x;`, que désigne `*p` ?", r: ["La valeur de x", "L'adresse de x", "L'adresse de p", "La taille de x"], ok: 0, e: "* déréférence le pointeur : on accède à la variable pointée. p, lui, contient l'adresse de x." },
        { q: "Que vaut x après ce code ?", code: "int x = 10;\nint *p = &x;\n*p = *p + 5;", r: ["15", "10", "5", "L'adresse de x augmentée de 5"], ok: 0, e: "Modifier *p, c'est modifier x lui-même." },
        { q: "Quelle fonction alloue dynamiquement de la mémoire ?", r: ["`malloc`", "`free`", "`sizeof`", "`printf`"], ok: 0, e: "Exemple : `int *t = malloc(n * sizeof(int));`. Pensez à vérifier que le pointeur renvoyé n'est pas NULL." },
        { q: "Pourquoi faut-il appeler `free()` ?", r: ["Pour libérer la mémoire allouée dynamiquement et éviter les fuites", "Pour remettre une variable à zéro", "Pour fermer un fichier", "Pour vider le tampon de l'écran"], ok: 0, e: "Chaque malloc doit avoir son free. Pour fermer un fichier, on utilise fclose." },
        { q: "Comment accède-t-on au champ `nom` d'une structure pointée par `ptr` ?", r: ["`ptr->nom`", "`ptr.nom`", "`*ptr.nom`", "`&ptr.nom`"], ok: 0, e: "ptr->nom équivaut à (*ptr).nom. Sans les parenthèses, *ptr.nom serait lu *(ptr.nom)." },
        { q: "Après `int t[5]; int *p = t;`, que désigne `*(p + 2)` ?", r: ["`t[2]`", "`t[0] + 2`", "L'adresse de t[2]", "`t[3]`"], ok: 0, e: "p + 2 avance de deux éléments (et non de deux octets) : *(p + 2) est donc t[2]." },
    ],

    "l2-algo-avance": [
        { q: "Quelle est la complexité du tri par sélection ?", r: ["O(n²)", "O(n log n)", "O(n)", "O(log n)"], ok: 0, e: "Pour chaque position, on cherche le minimum dans le reste du tableau : environ n²/2 comparaisons." },
        { q: "Quelle est la complexité du tri fusion ?", r: ["O(n log n)", "O(n²)", "O(n)", "O(2ⁿ)"], ok: 0, e: "On découpe le tableau en deux log₂ n fois, et chaque niveau de fusion coûte O(n)." },
        { q: "Que doit obligatoirement contenir une fonction récursive ?", r: ["Un cas de base, c'est-à-dire une condition d'arrêt", "Une boucle Pour", "Au moins deux paramètres", "Une variable globale"], ok: 0, e: "Sans cas de base, les appels ne s'arrêtent jamais et la pile d'exécution déborde." },
        { q: "Quelle structure de données suit le principe LIFO (dernier entré, premier sorti) ?", r: ["La pile", "La file", "Le tableau trié", "L'arbre binaire de recherche"], ok: 0, e: "La file suit le principe FIFO : premier entré, premier sorti." },
        { q: "Dans un arbre binaire de recherche, où se trouvent les valeurs plus petites que celle de la racine ?", r: ["Dans le sous-arbre gauche", "Dans le sous-arbre droit", "Uniquement dans les feuilles", "N'importe où"], ok: 0, e: "Un parcours infixe (gauche, racine, droite) affiche donc les valeurs dans l'ordre croissant." },
        { q: "Quelle est la complexité d'une recherche dichotomique dans un tableau trié de n éléments ?", r: ["O(log n)", "O(n)", "O(n²)", "O(1)"], ok: 0, e: "Chaque comparaison divise la zone de recherche par deux : environ 10 comparaisons suffisent pour 1 000 éléments." },
    ],

    "l2-linux": [
        { q: "Quelle commande change le propriétaire d'un fichier ?", r: ["`chown`", "`chmod`", "`chgrp`", "`passwd`"], ok: 0, e: "chmod change les droits et chgrp seulement le groupe. Exemple : `chown afi:etudiants rapport.txt`." },
        { q: "Dans quel fichier sont déclarés les comptes utilisateurs ?", r: ["`/etc/passwd`", "`/etc/shadow`", "`/etc/group`", "`/etc/hosts`"], ok: 0, e: "/etc/shadow contient les mots de passe hachés et /etc/group, les groupes." },
        { q: "Comment créer, dans le shell courant, un alias `ll` pour la commande `ls -l` ?", r: ["`alias ll='ls -l'`", "`export ll='ls -l'`", "`set ll=ls -l`", "`ll = ls -l`"], ok: 0, e: "Pour le garder à chaque connexion, on ajoute cette ligne dans ~/.bashrc." },
        { q: "Que fait la commande `export VAR=valeur` ?", r: ["Elle définit la variable et la rend disponible pour les processus lancés ensuite depuis ce shell", "Elle enregistre définitivement la variable dans /etc", "Elle affiche la valeur de VAR", "Elle supprime la variable"], ok: 0, e: "La variable disparaît à la fermeture du shell, sauf si on l'ajoute dans un fichier comme ~/.bashrc." },
        { q: "Quel opérateur ajoute la sortie d'une commande à la fin d'un fichier, sans l'écraser ?", r: ["`>>`", "`>`", "`|`", "`<`"], ok: 0, e: "> écrase le fichier, | envoie la sortie vers une autre commande et < lit l'entrée depuis un fichier." },
        { q: "Quelle commande affiche les processus en cours d'exécution ?", r: ["`ps`", "`ls`", "`df`", "`cat`"], ok: 0, e: "`ps aux` les montre tous ; top les affiche en temps réel. df indique l'espace disque." },
        { q: "Quelle commande exécute une autre commande avec les droits d'administrateur ?", r: ["`sudo`", "`chmod`", "`admin`", "`runas`"], ok: 0, e: "Exemple : `sudo apt update`. L'utilisateur doit faire partie des personnes autorisées (groupe sudo)." },
    ],

    "l2-securite": [
        { q: "Que désigne le triptyque DIC (ou CIA en anglais) de la sécurité de l'information ?", r: ["Disponibilité, Intégrité, Confidentialité", "Détection, Identification, Contrôle", "Chiffrement, Intégrité, Audit", "Confidentialité, Identification, Accès"], ok: 0, e: "Ces trois propriétés sont à protéger ; on y ajoute souvent la traçabilité (preuve)." },
        { q: "En quoi consiste le hameçonnage (phishing) ?", r: ["Tromper une personne pour qu'elle révèle des informations en se faisant passer pour un tiers de confiance", "Saturer un serveur de requêtes", "Chiffrer les fichiers d'une victime contre une rançon", "Écouter le trafic d'un réseau Wi-Fi"], ok: 0, e: "Faux messages de la banque, d'un opérateur Mobile Money, de l'école… : vérifiez toujours l'adresse de l'expéditeur et du lien." },
        { q: "Qu'est-ce qui caractérise un chiffrement symétrique ?", r: ["La même clé sert à chiffrer et à déchiffrer", "Il utilise une clé publique et une clé privée", "Il n'utilise aucune clé", "Il change obligatoirement de clé à chaque caractère"], ok: 0, e: "AES est symétrique ; RSA est asymétrique (clé publique et clé privée)." },
        { q: "Qu'est-ce qu'une fonction de hachage comme SHA-256 ?", r: ["Une fonction à sens unique qui produit une empreinte de taille fixe", "Un chiffrement réversible avec une clé", "Un protocole de transfert de fichiers", "Un pare-feu logiciel"], ok: 0, e: "On ne peut pas retrouver le message à partir de l'empreinte. On s'en sert pour vérifier l'intégrité d'un fichier ou stocker des mots de passe." },
        { q: "Quelle propriété une attaque par déni de service (DoS) vise-t-elle ?", r: ["La disponibilité", "La confidentialité", "L'intégrité", "La non-répudiation"], ok: 0, e: "Le but est de rendre le service inaccessible, par exemple en le submergeant de requêtes." },
        { q: "Quel exemple correspond à une authentification à deux facteurs ?", r: ["Un mot de passe et un code reçu sur le téléphone", "Deux mots de passe différents", "Un identifiant et un mot de passe", "Une adresse e-mail et un pseudonyme"], ok: 0, e: "Les deux facteurs doivent être de natures différentes : ce que je sais, ce que je possède ou ce que je suis." },
    ],

    "l2-git": [
        { q: "Quelle commande crée un nouveau dépôt Git dans le dossier courant ?", r: ["`git init`", "`git clone`", "`git start`", "`git new`"], ok: 0, e: "git clone copie un dépôt qui existe déjà, par exemple sur GitHub." },
        { q: "Quelle commande place des modifications dans la zone de préparation (staging) ?", r: ["`git add`", "`git commit`", "`git push`", "`git save`"], ok: 0, e: "On prépare avec git add, puis on enregistre un instantané avec git commit." },
        { q: "Quelle commande envoie les commits locaux vers le dépôt distant ?", r: ["`git push`", "`git pull`", "`git fetch`", "`git merge`"], ok: 0, e: "push envoie, pull récupère et fusionne." },
        { q: "Quelle commande affiche l'historique des commits ?", r: ["`git log`", "`git status`", "`git diff`", "`git branch`"], ok: 0, e: "git status montre l'état des fichiers, git diff les modifications non validées, git branch les branches." },
        { q: "Quelle est la différence entre `git fetch` et `git pull` ?", r: ["fetch récupère les changements distants sans les fusionner ; pull les récupère puis les fusionne", "pull récupère sans fusionner ; fetch récupère et fusionne", "Il n'y a aucune différence", "fetch envoie des commits, pull en reçoit"], ok: 0, e: "git pull équivaut à git fetch suivi de git merge (ou d'un rebase, selon la configuration)." },
        { q: "Quelle commande crée une branche `dev` et bascule immédiatement dessus ?", r: ["`git checkout -b dev`", "`git branch dev --go`", "`git merge dev`", "`git push dev`"], ok: 0, e: "Dans les versions récentes, `git switch -c dev` fait la même chose." },
    ],

    "l2-ccna": [
        { q: "Quel équipement sépare les domaines de collision sans séparer le domaine de diffusion (broadcast) ?", r: ["Le commutateur (switch)", "Le routeur", "Le concentrateur (hub)", "Le répéteur"], ok: 0, e: "Chaque port d'un switch est un domaine de collision ; c'est le routeur (ou un VLAN) qui sépare les domaines de diffusion." },
        { q: "Sur un équipement Cisco, quelle commande fait passer du mode utilisateur au mode privilégié ?", r: ["`enable`", "`configure terminal`", "`exit`", "`show running-config`"], ok: 0, e: "L'invite passe de Routeur> à Routeur#. configure terminal ouvre ensuite le mode de configuration globale." },
        { q: "Quelle commande affiche la configuration en cours d'utilisation ?", r: ["`show running-config`", "`show startup-config`", "`show version`", "`show interfaces brief`"], ok: 0, e: "startup-config est la configuration enregistrée en NVRAM, chargée au démarrage." },
        { q: "Quelle commande enregistre la configuration pour qu'elle survive à un redémarrage ?", r: ["`copy running-config startup-config`", "`save config`", "`show startup-config`", "`reload`"], ok: 0, e: "La forme courte `write memory` (ou `wr`) fait la même chose. reload redémarre l'équipement." },
        { q: "Combien d'adresses d'hôtes utilisables contient un sous-réseau en /26 ?", r: ["62", "64", "30", "126"], ok: 0, e: "Il reste 32 − 26 = 6 bits d'hôte : 2⁶ − 2 = 62 adresses." },
        { q: "Quelle affirmation sur TCP et UDP est exacte ?", r: ["TCP est orienté connexion et garantit la livraison ; UDP ne le fait pas", "UDP est orienté connexion ; TCP ne l'est pas", "TCP et UDP fonctionnent à la couche Réseau", "UDP garantit l'ordre d'arrivée des paquets"], ok: 0, e: "UDP est plus léger : on l'utilise quand la rapidité compte plus que la fiabilité (DNS, voix, vidéo en direct)." },
        { q: "Quelle est la taille d'une adresse MAC ?", r: ["48 bits", "32 bits", "64 bits", "128 bits"], ok: 0, e: "On l'écrit en 6 octets hexadécimaux, par exemple 00:1A:2B:3C:4D:5E." },
    ],

    "l2-uml-merise": [
        { q: "Quel diagramme UML montre les fonctionnalités du système et les acteurs qui les utilisent ?", r: ["Le diagramme de cas d'utilisation", "Le diagramme de classes", "Le diagramme de séquence", "Le diagramme d'activité"], ok: 0, e: "C'est le point de départ de l'analyse : qui fait quoi avec le système." },
        { q: "Dans un diagramme de cas d'utilisation, que signifie la relation « include » ?", r: ["Le cas inclus est toujours exécuté lors du cas de base", "Le cas inclus n'est exécuté que sous condition", "Le cas de base hérite du cas inclus", "Les deux cas sont indépendants"], ok: 0, e: "« extend » exprime au contraire un comportement optionnel ou conditionnel." },
        { q: "Quel diagramme montre l'ordre chronologique des messages échangés entre objets ?", r: ["Le diagramme de séquence", "Le diagramme de classes", "Le diagramme de cas d'utilisation", "Le diagramme de déploiement"], ok: 0, e: "Le temps s'écoule de haut en bas, le long des lignes de vie des objets." },
        { q: "Dans un diagramme de classes, que représente un losange plein (noir) ?", r: ["Une composition", "Une agrégation", "Un héritage", "Une dépendance"], ok: 0, e: "Losange vide : agrégation ; flèche à triangle vide : héritage. Dans une composition, la partie disparaît avec le tout." },
        { q: "Que signifie la multiplicité `1..*` ?", r: ["Au moins un", "Exactement un", "Zéro ou un", "Zéro ou plusieurs"], ok: 0, e: "0..1 : zéro ou un ; * (ou 0..*) : zéro ou plusieurs ; 1 : exactement un." },
        { q: "Dans un diagramme de classes, que signifie le symbole `-` devant un attribut ?", r: ["Que l'attribut est privé", "Que l'attribut est public", "Que l'attribut est protégé", "Que l'attribut est statique"], ok: 0, e: "+ public, - privé, # protégé, ~ paquetage. Un attribut statique est souligné." },
    ],

    "l2-xml": [
        { q: "Un document XML est « bien formé » lorsqu'il :", r: ["Respecte les règles de syntaxe XML : une seule racine, des balises bien fermées et bien imbriquées…", "Est conforme à une DTD ou à un schéma XSD", "Est accompagné d'une feuille de style", "Ne contient aucun attribut"], ok: 0, e: "Être conforme à une DTD ou à un schéma XSD, c'est être « valide » : c'est une exigence supplémentaire." },
        { q: "Combien d'éléments racine un document XML peut-il avoir ?", r: ["Un seul", "Deux", "Autant que l'on veut", "Aucun"], ok: 0, e: "Tous les autres éléments sont imbriqués dans cet élément racine." },
        { q: "Quel langage décrit la structure d'un document XML avec des types de données précis ?", r: ["XSD (XML Schema)", "XSLT", "XPath", "HTML"], ok: 0, e: "XSD permet par exemple d'imposer qu'un élément contienne un entier ou une date. Une DTD est moins précise." },
        { q: "À quoi sert XSLT ?", r: ["À transformer un document XML, par exemple en page HTML", "À valider un document XML", "À compresser un fichier XML", "À interroger une base de données SQL"], ok: 0, e: "XSLT s'appuie sur XPath pour sélectionner les nœuds à transformer." },
        { q: "En XPath, que sélectionne l'expression `//livre` ?", r: ["Tous les éléments livre du document, quelle que soit leur profondeur", "Uniquement l'élément racine livre", "Le premier élément livre trouvé", "Les attributs nommés livre"], ok: 0, e: "/ part de la racine ; // cherche à tous les niveaux. Un attribut se note @, par exemple //livre/@isbn." },
        { q: "En XML, les balises `<Nom>` et `<nom>` sont-elles équivalentes ?", r: ["Non : XML est sensible à la casse", "Oui, la casse n'a pas d'importance", "Elles sont interdites", "Oui, mais seulement avec une DTD"], ok: 0, e: "`<Nom>…</nom>` provoque donc une erreur : le document n'est pas bien formé." },
    ],

    "l2-proba": [
        { q: "On lance un dé équilibré à six faces. Quelle est la probabilité d'obtenir un nombre pair ?", r: ["1/2", "1/3", "1/6", "2/3"], ok: 0, e: "3 issues favorables (2, 4 et 6) sur 6 issues possibles." },
        { q: "Si A et B sont deux événements indépendants, que vaut P(A ∩ B) ?", r: ["P(A) × P(B)", "P(A) + P(B)", "P(A) + P(B) − 1", "0"], ok: 0, e: "C'est la définition de l'indépendance. Ne la confondez pas avec l'incompatibilité, pour laquelle P(A ∩ B) = 0." },
        { q: "Pour deux événements quelconques A et B, que vaut P(A ∪ B) ?", r: ["P(A) + P(B) − P(A ∩ B)", "P(A) + P(B)", "P(A) × P(B)", "1 − P(A ∩ B)"], ok: 0, e: "On retire l'intersection, sinon elle serait comptée deux fois." },
        { q: "X suit une loi binomiale B(n, p). Quelle est son espérance ?", r: ["np", "np(1 − p)", "n + p", "p / n"], ok: 0, e: "np(1 − p) est sa variance." },
        { q: "Quelle est la moyenne de la série 4, 8, 6, 10, 12 ?", r: ["8", "6", "10", "7,5"], ok: 0, e: "(4 + 8 + 6 + 10 + 12) / 5 = 40 / 5 = 8." },
        { q: "Quelle est la médiane de la série 3, 7, 9, 12, 20 ?", r: ["9", "10,2", "7", "12"], ok: 0, e: "La série est rangée et compte 5 valeurs : la médiane est la 3ᵉ. 10,2 est la moyenne." },
        { q: "Quelle formule permet de calculer la variance de X ?", r: ["V(X) = E(X²) − [E(X)]²", "V(X) = [E(X)]²", "V(X) = √E(X)", "V(X) = E(X) − E(X²)"], ok: 0, e: "L'écart-type est la racine carrée de la variance." },
    ],

    "l2-ro": [
        { q: "Dans la méthode MPM (ou PERT), qu'est-ce que le chemin critique ?", r: ["La suite de tâches dont le moindre retard retarde la fin du projet", "Le chemin qui comporte le plus de tâches", "Le chemin le plus court du graphe", "La liste des tâches sans prédécesseur"], ok: 0, e: "C'est le chemin le plus long en durée : sa longueur donne la durée minimale du projet." },
        { q: "Que vaut la marge totale d'une tâche critique ?", r: ["0", "Sa durée", "La durée totale du projet", "Elle est toujours positive"], ok: 0, e: "Pour une tâche critique, la date au plus tôt et la date au plus tard sont égales." },
        { q: "Comment calcule-t-on la date au plus tôt d'une tâche qui a plusieurs prédécesseurs ?", r: ["On prend le maximum des (date au plus tôt + durée) de ses prédécesseurs", "On prend le minimum des dates au plus tôt de ses prédécesseurs", "On additionne les durées de ses prédécesseurs", "On fait la moyenne des dates de ses prédécesseurs"], ok: 0, e: "La tâche ne peut commencer que lorsque TOUS ses prédécesseurs sont terminés." },
        { q: "Comment calcule-t-on la date au plus tard d'une tâche ?", r: ["Minimum des dates au plus tard de ses successeurs, moins sa propre durée", "Maximum des dates au plus tôt de ses successeurs", "Date au plus tôt plus sa durée", "Durée du projet moins sa date au plus tôt"], ok: 0, e: "On remonte le graphe depuis la fin, en partant de la durée totale du projet." },
        { q: "Dans un graphe MPM, comment chaque tâche est-elle représentée ?", r: ["Par un sommet (nœud)", "Par un arc", "Par une étape (événement)", "Par une contrainte"], ok: 0, e: "Dans un graphe PERT, à l'inverse, les tâches sont portées par les arcs et les sommets représentent des étapes." },
        { q: "En programmation linéaire à deux variables, qu'est-ce que la région admissible ?", r: ["L'ensemble des points qui vérifient toutes les contraintes", "La droite représentant la fonction objectif", "Le point où la fonction objectif est nulle", "L'ensemble des points situés sur les axes"], ok: 0, e: "Pour un problème à deux variables, on la trace dans le plan, en tenant compte des contraintes de positivité." },
        { q: "Lorsqu'un programme linéaire admet un optimum fini, où cet optimum est-il atteint ?", r: ["En au moins un sommet de la région admissible", "Toujours à l'origine (0, 0)", "Au centre de la région admissible", "Nécessairement sur l'un des axes"], ok: 0, e: "C'est pourquoi la méthode graphique et le simplexe examinent les sommets." },
    ],

    "l2-gp": [
        { q: "Quelles contraintes forment le « triangle » d'un projet ?", r: ["Le coût, le délai et la qualité (ou le périmètre)", "Le client, le fournisseur et la banque", "L'analyse, la conception et les tests", "L'équipe, le matériel et les locaux"], ok: 0, e: "Modifier l'une de ces contraintes a presque toujours un effet sur les deux autres." },
        { q: "Qu'est-ce qu'un jalon (milestone) ?", r: ["Un point de contrôle important du projet, de durée nulle", "Une tâche de très longue durée", "Le budget prévisionnel", "Un membre de l'équipe projet"], ok: 0, e: "Exemples : validation du cahier des charges, livraison d'une version, recette finale." },
        { q: "Que représente un diagramme de Gantt ?", r: ["Les tâches du projet sous forme de barres sur une échelle de temps", "L'organigramme de l'entreprise", "Les flux de données entre services", "Le budget par poste de dépense"], ok: 0, e: "La longueur de chaque barre correspond à la durée de la tâche ; on y voit aussi les dépendances et les jalons." },
        { q: "Que désigne le WBS (ou organigramme des tâches, OT) ?", r: ["La décomposition hiérarchique du projet en lots de travaux", "Le planning des congés de l'équipe", "La liste des risques du projet", "Le compte rendu d'une réunion"], ok: 0, e: "WBS signifie Work Breakdown Structure : on découpe le projet jusqu'à obtenir des tâches faciles à estimer et à confier." },
        { q: "Qui est le maître d'ouvrage (MOA) ?", r: ["Le commanditaire, pour qui le projet est réalisé", "L'entreprise qui réalise techniquement le projet", "Le chef de l'équipe de développement", "L'organisme de contrôle qualité"], ok: 0, e: "Celui qui réalise le projet est le maître d'œuvre (MOE)." },
        { q: "À quoi sert le cahier des charges ?", r: ["À décrire les besoins et les exigences auxquels le projet doit répondre", "À noter les heures travaillées", "À facturer le client", "À lister les bugs après la livraison"], ok: 0, e: "Il sert de référence commune entre le maître d'ouvrage et le maître d'œuvre." },
    ],

    "l2-docker": [
        { q: "Quelle est la différence entre une image et un conteneur Docker ?", r: ["L'image est un modèle en lecture seule ; le conteneur est une instance de cette image en cours d'exécution", "Le conteneur est le modèle ; l'image en est une instance", "Ce sont deux noms pour la même chose", "L'image est une machine virtuelle complète avec son propre noyau"], ok: 0, e: "On peut lancer plusieurs conteneurs à partir d'une même image." },
        { q: "Quel fichier décrit les étapes de construction d'une image ?", r: ["Le Dockerfile", "Le fichier docker-compose.yml", "Le fichier package.json", "Le Makefile"], ok: 0, e: "On le construit avec `docker build -t nom-image .`." },
        { q: "Quelle commande liste les conteneurs en cours d'exécution ?", r: ["`docker ps`", "`docker images`", "`docker run`", "`docker build`"], ok: 0, e: "`docker ps -a` affiche aussi les conteneurs arrêtés ; docker images liste les images." },
        { q: "Que fait la commande `docker run -p 8080:80 nginx` ?", r: ["Elle lance un conteneur nginx et relie le port 8080 de l'hôte au port 80 du conteneur", "Elle relie le port 80 de l'hôte au port 8080 du conteneur", "Elle construit une image nginx", "Elle arrête nginx sur le port 8080"], ok: 0, e: "Le format est -p port_hôte:port_conteneur. Le site est alors accessible sur http://localhost:8080." },
        { q: "Par rapport à une machine virtuelle, qu'est-ce qui rend un conteneur plus léger ?", r: ["Il partage le noyau du système hôte", "Il embarque son propre noyau complet", "Il ne peut exécuter qu'un seul fichier", "Il fonctionne sans système d'exploitation"], ok: 0, e: "Il démarre en quelques secondes, alors qu'une machine virtuelle doit démarrer tout un système d'exploitation." },
        { q: "Quel outil permet de décrire et de lancer ensemble plusieurs conteneurs, par exemple une application et sa base de données ?", r: ["Docker Compose", "Docker Hub", "Le Dockerfile", "La commande docker ps"], ok: 0, e: "Les services sont décrits dans docker-compose.yml, puis lancés avec `docker compose up`." },
    ],
};
