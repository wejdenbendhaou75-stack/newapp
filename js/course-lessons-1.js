// =====================================
// COURS DÉTAILLÉS (fictifs mais pédagogiques) — partie 1 : Informatique web
// Structure d'un chapitre : C(introduction, leçons, points à retenir, exercices)
//   leçon    = [titre, explication, exemple (optionnel)]
//   exercice = [énoncé, correction détaillée]
// =====================================

const courseLessons = {};
const C = (intro, parts, keys, ex) => ({ intro, parts, keys, ex });

// ---------- 1. HTML ET CSS POUR DÉBUTANTS ----------
courseLessons[1] = {
cheat: "HTML structure, CSS décore. Un élément = balise ouvrante + contenu + balise fermante. Le modèle de boîte : content + padding + border + margin. Flexbox aligne sur un axe, Grid sur deux.",
chapters: [

C("Découvrez comment fonctionne le web, puis écrivez votre première page HTML.", [
 ["Comment fonctionne le web", "Quand vous saisissez une adresse dans le navigateur, celui-ci (le client) envoie une requête à un serveur, qui renvoie des fichiers : HTML pour le contenu, CSS pour l'apparence, JavaScript pour le comportement. Le navigateur assemble ces fichiers et affiche la page. Une URL se lit en trois morceaux : le protocole (https), le nom de domaine (skillacademy.tn) et le chemin du fichier demandé (cours.html).", "https://skillacademy.tn/cours.html\nprotocole : https | domaine : skillacademy.tn | chemin : /cours.html"],
 ["Votre première page", "Un fichier HTML est un simple fichier texte enregistré avec l'extension .html. Il commence par <!DOCTYPE html>, puis contient l'élément html divisé en deux parties : head (informations invisibles : titre de l'onglet, encodage des caractères) et body (tout ce qui s'affiche). Enregistrez le fichier puis ouvrez-le dans le navigateur : à chaque modification, rechargez la page pour voir le résultat.", "<!DOCTYPE html>\n<html lang='fr'>\n<head>\n  <meta charset='UTF-8'>\n  <title>Ma première page</title>\n</head>\n<body>\n  <h1>Bonjour !</h1>\n</body>\n</html>"],
 ["Balises, éléments et attributs", "Une balise s'écrit entre chevrons. La plupart vont par paires : une balise ouvrante et une balise fermante précédée de /. L'ensemble forme un élément. Certaines balises, comme img ou br, sont auto-fermantes. Un attribut complète une balise sous la forme nom='valeur', par exemple lang sur html ou href sur un lien. Les éléments peuvent s'imbriquer : on ferme toujours dans l'ordre inverse de l'ouverture.", "<p class='intro'>Texte avec <strong>un mot important</strong>.</p>"]
], ["HTML décrit la structure et le contenu, pas l'apparence.", "Une page = doctype + html contenant head et body.", "Les balises s'imbriquent et se ferment dans l'ordre inverse."], [
 ["Quelle partie de la page contient le titre affiché dans l'onglet du navigateur ?", "La partie head, grâce à la balise title. Le body contient uniquement ce qui s'affiche dans la fenêtre."],
 ["Corrigez ce code : <p>Bonjour <strong>à tous</p></strong>", "Il faut fermer dans l'ordre inverse : <p>Bonjour <strong>à tous</strong></p>. Le strong ouvert en dernier se ferme en premier."],
 ["Décomposez l'URL https://exemple.com/blog/article.html.", "Protocole : https ; nom de domaine : exemple.com ; chemin : /blog/article.html (dossier blog, fichier article.html)."]
]),

C("Apprenez à organiser un contenu avec des titres, des listes et des liens.", [
 ["Titres et paragraphes", "Les titres vont de h1 (le plus important) à h6. Une page n'a normalement qu'un seul h1, qui résume son sujet ; les h2 découpent les grandes parties et les h3 les sous-parties. Ne choisissez jamais un niveau pour sa taille : l'aspect se règle en CSS. Un paragraphe s'écrit avec p ; br force un retour à la ligne.", "<h1>Mon portfolio</h1>\n<h2>Présentation</h2>\n<p>Bienvenue sur ma page.</p>"],
 ["Listes à puces et numérotées", "Une liste à puces utilise ul, une liste numérotée ol, et chaque élément est un li. Les listes peuvent s'imbriquer pour représenter des sous-éléments. Le menu de navigation d'un site est lui-même, en général, une liste de liens : c'est la structure la plus propre pour un menu.", "<ol>\n  <li>Installer l'éditeur</li>\n  <li>Créer le fichier\n    <ul><li>index.html</li></ul>\n  </li>\n</ol>"],
 ["Liens et chemins", "La balise a crée un lien grâce à l'attribut href. Pour une page du même site, on utilise un chemin relatif : pages/cours.html descend dans un dossier, ../index.html remonte d'un niveau. Pour un autre site, on écrit l'adresse complète commençant par https://. Avec target='_blank' le lien s'ouvre dans un nouvel onglet. Le texte du lien doit être explicite : évitez « cliquez ici ».", "<a href='pages/cours.html'>Voir le cours</a>\n<a href='https://developer.mozilla.org' target='_blank'>Documentation MDN</a>"]
], ["Un seul h1 par page, puis h2, h3 dans l'ordre.", "ul = liste à puces, ol = liste numérotée, li = élément.", "href reçoit un chemin relatif (même site) ou une URL complète."], [
 ["Quelle balise utiliser pour un menu de trois liens ?", "Une liste ul contenant trois li, chacun avec un lien a. C'est la structure sémantique d'un menu."],
 ["Écrivez un lien vers la page contact.html située dans le même dossier.", "<a href='contact.html'>Contact</a>"],
 ["Pourquoi ne pas utiliser h3 uniquement pour obtenir un texte plus petit ?", "Les niveaux de titre décrivent la hiérarchie du contenu (utilisée par les lecteurs d'écran et les moteurs de recherche). La taille se règle avec la propriété CSS font-size."]
]),

C("Enrichissez vos pages avec des images, des tableaux et des formulaires.", [
 ["Images", "La balise img affiche une image. L'attribut src indique son emplacement et alt son texte alternatif, lu par les lecteurs d'écran et affiché si l'image ne charge pas. Précisez toujours alt. Choisissez un format adapté : JPEG pour les photos, PNG pour les images avec transparence, SVG pour les logos et illustrations vectorielles.", "<img src='images/equipe.jpg' alt='Photo de l’équipe en réunion' width='400'>"],
 ["Tableaux", "Un tableau affiche des données organisées en lignes et colonnes : table contient des lignes tr, elles-mêmes composées de cellules td (ou th pour les en-têtes). thead et tbody séparent l'en-tête du corps. N'utilisez jamais un tableau pour la mise en page : réservez-le aux vraies données.", "<table>\n  <thead><tr><th>Cours</th><th>Durée</th></tr></thead>\n  <tbody><tr><td>HTML</td><td>10 h</td></tr></tbody>\n</table>"],
 ["Formulaires", "Un formulaire (form) permet à l'utilisateur de saisir des données. Chaque champ input possède un type (text, email, password, number…) et un label relié par l'attribut for/id, ce qui agrandit la zone cliquable et aide l'accessibilité. Les attributs required, minlength ou min déclenchent une validation automatique par le navigateur avant l'envoi.", "<form>\n  <label for='mail'>E-mail</label>\n  <input type='email' id='mail' required>\n  <button type='submit'>Envoyer</button>\n</form>"]
], ["Toujours renseigner alt sur une image.", "Un tableau sert aux données, pas à la mise en page.", "Chaque champ a un label ; required et type='email' valident la saisie."], [
 ["Quel format choisir pour un logo qui doit rester net à toutes les tailles ?", "Le SVG, un format vectoriel qui ne perd pas en qualité lorsqu'on l'agrandit."],
 ["Écrivez un champ de mot de passe obligatoire avec son label.", "<label for='mdp'>Mot de passe</label>\n<input type='password' id='mdp' required>"],
 ["Quelle différence entre td et th ?", "th est une cellule d'en-tête (en gras et centrée par défaut, utile aux lecteurs d'écran) ; td est une cellule de données ordinaire."]
]),

C("Passez de la structure à l'apparence : sélecteurs, couleurs, texte et modèle de boîte.", [
 ["Brancher et écrire du CSS", "Le CSS se place dans un fichier .css relié par link dans le head. Une règle contient un sélecteur (ce qu'on cible) et des déclarations propriété: valeur entre accolades. On cible une balise (p), une classe (.carte) ou un identifiant unique (#menu). Quand deux règles se contredisent, la plus spécifique l'emporte, puis la plus récente dans le fichier.", "<link rel='stylesheet' href='css/style.css'>\n\n.carte { background: white; border-radius: 12px; }\nh1 { color: #4f46e5; }"],
 ["Couleurs et texte", "Les couleurs s'expriment par un nom (red), un code hexadécimal (#4f46e5) ou rgb(). Pour le texte : color, font-family (toujours avec une police de secours), font-size, font-weight, line-height et text-align. Un interligne d'environ 1,5 améliore nettement la lisibilité. Vérifiez toujours le contraste entre le texte et le fond.", "body {\n  font-family: 'Segoe UI', Arial, sans-serif;\n  font-size: 16px;\n  line-height: 1.5;\n  color: #1f2937;\n}"],
 ["Le modèle de boîte", "Chaque élément est une boîte composée, de l'intérieur vers l'extérieur, du contenu (content), d'un espace intérieur (padding), d'une bordure (border) et d'un espace extérieur (margin). Avec box-sizing: border-box, la largeur déclarée inclut le padding et la bordure : le calcul des dimensions devient beaucoup plus simple. C'est pourquoi on l'applique à tous les éléments.", "* { box-sizing: border-box; }\n.bouton {\n  padding: 12px 24px;\n  border: 2px solid #4f46e5;\n  margin-bottom: 16px;\n}"]
], ["Une règle CSS = sélecteur + déclarations propriété: valeur.", "Contenu, padding, border, margin : les 4 couches de la boîte.", "box-sizing: border-box simplifie le calcul des largeurs."], [
 ["Quelle propriété ajoute de l'espace à l'intérieur d'une boîte, entre le texte et la bordure ?", "padding. La propriété margin, elle, crée de l'espace à l'extérieur de la bordure."],
 ["Écrivez une règle qui met tous les titres h2 en violet (#6c47ff) et en gras.", "h2 { color: #6c47ff; font-weight: bold; }"],
 ["Une boîte a width: 200px, padding: 20px et border: 5px. Quelle largeur totale avec border-box ? Et avec content-box ?", "Avec border-box : 200 px (padding et bordure sont inclus). Avec content-box : 200 + 2×20 + 2×5 = 250 px."]
]),

C("Construisez des mises en page modernes qui s'adaptent à tous les écrans.", [
 ["Flexbox : aligner sur un axe", "Avec display: flex sur un conteneur, ses enfants se placent côte à côte sur un axe principal. justify-content répartit l'espace le long de cet axe (center, space-between…), align-items aligne sur l'axe perpendiculaire et gap fixe l'espacement. flex-wrap permet de passer à la ligne. Flexbox est idéal pour les barres de navigation, les boutons groupés et les petites composantes.", ".menu {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 16px;\n}"],
 ["Grid : organiser en lignes et colonnes", "Avec display: grid, on définit des colonnes grâce à grid-template-columns. L'unité fr représente une fraction de l'espace disponible. repeat(3, 1fr) crée trois colonnes égales. Grid est idéal pour les pages entières et les grilles de cartes, car il maîtrise les deux axes en même temps.", ".cartes {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 24px;\n}"],
 ["Responsive design et media queries", "Un site responsive s'adapte aux ordinateurs, tablettes et téléphones. On ajoute d'abord la balise viewport dans le head, puis on utilise des media queries pour modifier la mise en page selon la largeur de l'écran. L'approche « mobile d'abord » consiste à écrire le style pour petit écran, puis à l'enrichir avec min-width.", "<meta name='viewport' content='width=device-width, initial-scale=1'>\n\n@media (max-width: 700px) {\n  .cartes { grid-template-columns: 1fr; }\n}"]
], ["Flexbox : un axe. Grid : deux axes.", "fr = fraction de l'espace disponible.", "La balise viewport + les media queries rendent un site responsive."], [
 ["Quelle propriété centre les enfants d'un conteneur flex sur l'axe horizontal ?", "justify-content: center (l'axe principal est horizontal par défaut)."],
 ["Écrivez une grille de 2 colonnes égales avec un espace de 20 px.", ".grille { display: grid; grid-template-columns: repeat(2, 1fr); gap: 20px; }"],
 ["À quoi sert la balise meta viewport ?", "Elle indique au navigateur mobile d'adapter la largeur de la page à celle de l'écran ; sans elle, le téléphone affiche une page de bureau réduite."]
])
]};


// ---------- 2. JAVASCRIPT MODERNE ----------
courseLessons[2] = {
cheat: "let/const déclarent des variables. === compare valeur et type. map/filter/find traitent les tableaux. Les événements (click, input, submit) déclenchent des fonctions qui modifient le DOM. localStorage stocke du texte (JSON).",
chapters: [

C("Apprenez à stocker et manipuler des valeurs : variables, types et opérateurs.", [
 ["Déclarer des variables", "Une variable est un nom associé à une valeur. Avec let on peut changer la valeur plus tard ; avec const elle ne peut plus être réaffectée. Préférez const par défaut et n'utilisez let que lorsque la valeur doit évoluer. Évitez var, hérité d'anciennes versions du langage. Les noms s'écrivent en camelCase : nombreEtudiants.", "const ecole = 'Polytechnique Sousse';\nlet age = 20;\nage = 21; // autorisé avec let"],
 ["Les types de données", "JavaScript distingue les chaînes (string), les nombres (number), les booléens (true/false), undefined, null, les tableaux (array) et les objets (object). L'opérateur typeof renvoie le type d'une valeur. Les chaînes se concatènent avec + ou, plus lisible, avec les gabarits entre accents graves qui insèrent des variables avec ${...}.", "typeof 42;        // 'number'\ntypeof 'salut';   // 'string'\nconst msg = `Bonjour ${prenom}, vous avez ${age} ans`;"],
 ["Opérateurs et conversions", "Les opérateurs arithmétiques sont + - * / et % (reste). Pour comparer, utilisez toujours === et !== qui comparent valeur ET type : 5 === '5' donne false, alors que 5 == '5' donne true, source d'erreurs. Number('12') convertit un texte en nombre. Attention : '5' + 1 donne '51' car + concatène dès qu'une chaîne est présente.", "10 % 3;        // 1\n'5' + 1;        // '51'\nNumber('5') + 1; // 6"]
], ["const par défaut, let si la valeur change.", "Comparer avec === (valeur et type).", "+ concatène dès qu'une chaîne est impliquée : convertir avec Number()."], [
 ["Que vaut '3' + 4 ? Et Number('3') + 4 ?", "'3' + 4 donne '34' (concaténation) ; Number('3') + 4 donne 7."],
 ["Pourquoi préférer === à == ?", "=== compare la valeur et le type sans conversion implicite ; == convertit parfois les valeurs et peut donner des résultats surprenants (0 == '' est vrai)."],
 ["Écrivez un texte « Bonjour Sara » à partir de la variable prenom avec un gabarit.", "const msg = `Bonjour ${prenom}`;"]
]),

C("Faites prendre des décisions et répéter des actions à votre programme.", [
 ["Conditions if / else", "if exécute un bloc seulement si la condition est vraie ; else if et else gèrent les autres cas. Les opérateurs logiques combinent les conditions : && (ET), || (OU), ! (NON). Les valeurs « fausses » en JavaScript sont false, 0, '', null, undefined et NaN ; toutes les autres sont considérées comme vraies.", "if (note >= 16) {\n  mention = 'Très bien';\n} else if (note >= 10) {\n  mention = 'Admis';\n} else {\n  mention = 'Ajourné';\n}"],
 ["Boucles for et while", "La boucle for répète un bloc un nombre connu de fois : initialisation, condition, incrément. while répète tant qu'une condition est vraie : attention à modifier la variable dans la boucle, sinon elle ne s'arrête jamais. for...of parcourt directement les éléments d'un tableau et reste la forme la plus lisible.", "for (let i = 1; i <= 3; i++) {\n  console.log('Tour ' + i);\n}\nfor (const nom of ['Ali', 'Sara']) { console.log(nom); }"],
 ["switch et opérateur ternaire", "switch compare une valeur à plusieurs cas et évite une longue suite de else if ; n'oubliez pas break à la fin de chaque cas. L'opérateur ternaire condition ? a : b est une écriture courte d'un if/else qui produit une valeur.", "const statut = age >= 18 ? 'majeur' : 'mineur';\nswitch (jour) {\n  case 'samedi':\n  case 'dimanche': msg = 'week-end'; break;\n  default: msg = 'semaine';\n}"]
], ["if / else if / else choisit une branche.", "for = répétitions connues ; while = tant que ; for...of = parcourir un tableau.", "Ne jamais oublier de faire évoluer la condition d'un while."], [
 ["Écrivez une boucle qui affiche les nombres de 1 à 5.", "for (let i = 1; i <= 5; i++) { console.log(i); }"],
 ["Que se passe-t-il avec while (true) { } sans break ?", "La boucle ne s'arrête jamais (boucle infinie) et bloque la page."],
 ["Réécrivez avec un ternaire : si connecte est vrai, 'Bienvenue', sinon 'Connectez-vous'.", "const texte = connecte ? 'Bienvenue' : 'Connectez-vous';"]
]),

C("Découvrez les fonctions, les tableaux et les objets, la base de tout programme réel.", [
 ["Fonctions", "Une fonction regroupe des instructions réutilisables. Elle reçoit des paramètres et renvoie un résultat avec return. Les fonctions fléchées offrent une écriture courte, très utilisée pour les petites opérations. Une bonne fonction fait une seule chose et porte un nom qui la décrit : calculerMoyenne, afficherCours.", "function moyenne(a, b) {\n  return (a + b) / 2;\n}\nconst carre = x => x * x;\nmoyenne(12, 16); // 14"],
 ["Tableaux et méthodes", "Un tableau contient une liste ordonnée de valeurs, indexées à partir de 0. push ajoute un élément à la fin, pop retire le dernier. Les méthodes de transformation sont essentielles : filter garde les éléments qui respectent une condition, map transforme chaque élément, find renvoie le premier élément correspondant, sort trie. Elles ne modifient pas toujours le tableau d'origine : lisez la documentation.", "const notes = [8, 12, 15, 17];\nconst admis = notes.filter(n => n >= 10); // [12, 15, 17]\nconst sur20 = notes.map(n => n + ' / 20');\nconst premier = notes.find(n => n > 14);   // 15"],
 ["Objets et tableaux d'objets", "Un objet regroupe des propriétés sous la forme clé: valeur et se lit avec la notation pointée. La plupart des applications manipulent des tableaux d'objets : c'est exactement la structure de la liste des formations de ce site. On les filtre et on les trie avec les méthodes de tableau.", "const cours = [\n  { titre: 'HTML', duree: 10 },\n  { titre: 'Python', duree: 12 }\n];\nconst longs = cours.filter(c => c.duree > 10);\nconsole.log(cours[0].titre); // 'HTML'"]
], ["return renvoie une valeur ; une fonction = une tâche.", "filter garde, map transforme, find cherche.", "Tableaux d'objets : la structure de données la plus courante."], [
 ["Écrivez une fonction double(x) qui renvoie le double d'un nombre.", "function double(x) { return x * 2; } ou const double = x => x * 2;"],
 ["Avec const n = [4, 9, 12], que renvoie n.filter(x => x > 5) ?", "[9, 12] : seuls les éléments supérieurs à 5 sont conservés."],
 ["Comment obtenir la durée du deuxième cours du tableau cours de l'exemple ?", "cours[1].duree (les indices commencent à 0), soit 12."]
]),

C("Découvrez le DOM : l'arbre qui représente la page et que JavaScript peut modifier.", [
 ["Sélectionner des éléments", "Le navigateur transforme la page HTML en un arbre d'objets appelé DOM. Avec JavaScript on le parcourt : getElementById récupère un élément par son identifiant, querySelector le premier élément qui correspond à un sélecteur CSS, querySelectorAll tous les éléments correspondants. Placez le script en fin de body, ou utilisez defer, pour que les éléments existent au moment de l'exécution.", "const titre = document.getElementById('titre');\nconst cartes = document.querySelectorAll('.carte');"],
 ["Modifier le contenu et le style", "textContent remplace le texte d'un élément en toute sécurité. innerHTML interprète du HTML mais peut être dangereux avec des données saisies par l'utilisateur. classList.add, remove et toggle modifient les classes CSS, ce qui est préférable à la modification directe des styles. setAttribute et dataset permettent de gérer les attributs.", "titre.textContent = 'Bienvenue';\ncarte.classList.toggle('active');\nlien.setAttribute('href', 'cours.html');"],
 ["Créer et insérer des éléments", "createElement crée un nouvel élément en mémoire ; appendChild ou append l'insère dans la page. C'est ainsi que l'on affiche dynamiquement une liste issue d'un tableau de données : on boucle sur le tableau et on crée un élément par entrée. remove supprime un élément.", "const ul = document.querySelector('#liste');\nfor (const c of cours) {\n  const li = document.createElement('li');\n  li.textContent = c.titre;\n  ul.appendChild(li);\n}"]
], ["Le DOM est l'arbre de la page, modifiable par JavaScript.", "textContent est sûr ; innerHTML est risqué avec du texte saisi.", "Créer, remplir, puis insérer : le schéma de l'affichage dynamique."], [
 ["Quelle méthode récupère l'élément ayant l'identifiant 'menu' ?", "document.getElementById('menu') ou document.querySelector('#menu')."],
 ["Pourquoi préférer textContent à innerHTML pour afficher le nom saisi par un utilisateur ?", "innerHTML interprète le HTML : un nom contenant du code malveillant pourrait s'exécuter (faille XSS). textContent affiche toujours du texte brut."],
 ["Écrivez le code qui ajoute un élément li « Nouveau » à la liste d'identifiant maListe.", "const li = document.createElement('li'); li.textContent = 'Nouveau'; document.getElementById('maListe').appendChild(li);"]
]),

C("Rendez la page interactive en réagissant aux actions de l'utilisateur.", [
 ["Écouter un événement", "Un événement est une action : clic, frappe au clavier, soumission d'un formulaire, survol… addEventListener associe une fonction à un événement sur un élément. La fonction reçoit un objet event qui décrit ce qui s'est passé (event.target désigne l'élément concerné). Plusieurs écouteurs peuvent être ajoutés au même élément.", "const bouton = document.querySelector('#valider');\nbouton.addEventListener('click', () => {\n  alert('Merci !');\n});"],
 ["Lire un champ et valider un formulaire", "L'événement input se déclenche à chaque frappe, change à la validation du champ. Pour lire la valeur : champ.value. Sur un formulaire, l'événement submit recharge la page par défaut : on l'empêche avec event.preventDefault() pour effectuer sa propre validation et afficher un message d'erreur clair. Pensez à utiliser trim() pour ignorer les espaces inutiles.", "form.addEventListener('submit', e => {\n  e.preventDefault();\n  if (nom.value.trim().length < 2) {\n    erreur.textContent = 'Nom trop court';\n    return;\n  }\n  erreur.textContent = '';\n});"],
 ["Délégation d'événements", "Quand une liste contient beaucoup d'éléments, ou des éléments créés dynamiquement, on place un seul écouteur sur le parent et on lit event.target pour savoir quel enfant a été cliqué. closest remonte jusqu'à l'élément recherché. C'est plus performant et cela fonctionne aussi pour les éléments ajoutés plus tard.", "liste.addEventListener('click', e => {\n  const carte = e.target.closest('.carte');\n  if (carte) carte.classList.toggle('choisie');\n});"]
], ["addEventListener(type, fonction) relie un événement à du code.", "preventDefault() empêche le comportement par défaut (rechargement).", "La délégation évite de multiplier les écouteurs."], [
 ["Quel événement utiliser pour filtrer une liste pendant la frappe dans un champ de recherche ?", "L'événement input, qui se déclenche à chaque modification du champ."],
 ["Pourquoi appeler event.preventDefault() dans un gestionnaire submit ?", "Pour empêcher le rechargement de la page et traiter la validation en JavaScript."],
 ["Dans quel cas la délégation d'événements est-elle utile ?", "Quand les éléments sont nombreux ou ajoutés dynamiquement : un seul écouteur sur le parent suffit."]
]),

C("Sauvegardez des données dans le navigateur et assemblez votre premier mini-projet.", [
 ["LocalStorage et JSON", "localStorage conserve des paires clé/valeur dans le navigateur, même après fermeture de la page. Il ne stocke que du texte : on convertit les objets avec JSON.stringify avant d'enregistrer, et avec JSON.parse après lecture. Les données restent propres à un navigateur et ne conviennent jamais pour des informations sensibles. Entourez JSON.parse d'un try/catch si la valeur peut être corrompue.", "const profil = { nom: 'Sara', score: 12 };\nlocalStorage.setItem('profil', JSON.stringify(profil));\nconst lu = JSON.parse(localStorage.getItem('profil'));"],
 ["Organiser un petit projet", "Un projet reste maintenable lorsqu'on sépare trois rôles : les données (un tableau d'objets), l'affichage (des fonctions qui construisent le DOM à partir des données) et les interactions (des écouteurs qui modifient les données puis relancent l'affichage). Écrivez une petite fonction par tâche et testez chaque fonctionnalité au fur et à mesure.", "let taches = [];\nfunction afficher() { /* reconstruit la liste */ }\nfunction ajouter(t) { taches.push(t); sauver(); afficher(); }"],
 ["Mini-projet : liste de tâches", "Objectif : saisir une tâche, l'ajouter à une liste, la cocher et la supprimer, avec sauvegarde automatique. Étapes : 1) créer le HTML (champ, bouton, liste) ; 2) écrire le tableau de données ; 3) écrire afficher() ; 4) ajouter les écouteurs ; 5) sauvegarder à chaque modification et recharger au démarrage. Cette méthode est exactement celle utilisée dans l'application SkillAcademy.", "const sauver = () => localStorage.setItem('taches', JSON.stringify(taches));\ntaches = JSON.parse(localStorage.getItem('taches') || '[]');"]
], ["localStorage ne stocke que du texte : JSON.stringify / JSON.parse.", "Données → affichage → interactions : trois rôles séparés.", "Sauvegarder après chaque modification, recharger au démarrage."], [
 ["Pourquoi localStorage.setItem('n', {a:1}) n'est-il pas correct ?", "L'objet serait converti en texte '[object Object]'. Il faut JSON.stringify({a:1})."],
 ["Que renvoie localStorage.getItem('inconnu') ?", "null. D'où l'usage de || '[]' pour obtenir une valeur par défaut."],
 ["Citez deux limites de localStorage.", "Il ne stocke que du texte, il est propre à un navigateur et lisible par l'utilisateur : on n'y met jamais de données sensibles."]
])
]};


// ---------- 3. PYTHON POUR DÉBUTANTS ----------
courseLessons[3] = {
cheat: "print() affiche, input() lit (toujours du texte). # commente. L'indentation définit les blocs. Listes [], dictionnaires {clé: valeur}. def définit une fonction, return renvoie un résultat.",
chapters: [

C("Installez Python et exécutez vos premières instructions.", [
 ["Qu'est-ce que Python ?", "Python est un langage de programmation créé pour être lisible. Il est utilisé en développement web, en analyse de données, en automatisation et en intelligence artificielle. Un programme Python est un fichier texte .py exécuté ligne par ligne par l'interpréteur : si une ligne contient une erreur, l'exécution s'arrête à cet endroit et le message indique le numéro de ligne.", "python mon_programme.py"],
 ["Afficher et commenter", "La fonction print() affiche du texte ou des valeurs. Les chaînes s'écrivent entre guillemets simples ou doubles. Un commentaire commence par # : Python l'ignore, mais il aide les lecteurs (et vous dans six mois) à comprendre le code. Commentez le pourquoi, pas l'évidence.", "# Affiche un message de bienvenue\nprint('Bonjour Python !')\nprint('2 + 3 =', 2 + 3)"],
 ["Lire une saisie", "input() affiche une question et renvoie ce que l'utilisateur tape, toujours sous forme de texte (str). Pour faire des calculs, il faut convertir avec int() ou float(). Une conversion impossible (int('abc')) provoque une erreur ValueError : on apprend à la gérer plus tard avec try/except.", "nom = input('Votre nom ? ')\nage = int(input('Votre âge ? '))\nprint('Bonjour', nom, ', dans 1 an vous aurez', age + 1, 'ans')"]
], ["Python s'exécute de haut en bas, ligne par ligne.", "print() affiche, input() lit du texte.", "Convertir avec int() / float() avant de calculer."], [
 ["Que renvoie input() si l'utilisateur tape 15 ?", "La chaîne de caractères '15' (type str), pas le nombre 15."],
 ["Écrivez un programme qui demande un prénom et affiche « Salut » suivi du prénom.", "prenom = input('Prénom ? ')\nprint('Salut', prenom)"],
 ["À quoi sert le symbole # ?", "À écrire un commentaire ignoré par Python, destiné aux lecteurs du code."]
]),

C("Stockez et combinez des valeurs : variables, types et opérations.", [
 ["Variables et noms", "Une variable se crée par simple affectation : age = 19. Python détermine le type automatiquement (typage dynamique). Les noms s'écrivent en minuscules avec des underscores (nombre_etudiants), ne commencent pas par un chiffre et ne peuvent pas être un mot réservé comme if ou for. Une variable peut changer de valeur, et même de type.", "age = 19\nprix = 12.5\nnom = 'Sara'\nest_inscrit = True"],
 ["Les types de base", "Les quatre types fondamentaux sont int (entier), float (décimal), str (texte) et bool (True ou False). type() renvoie le type d'une valeur. Les chaînes se concatènent avec + et se répètent avec *. Les f-strings, écrites f'...', insèrent des variables directement dans le texte et sont la méthode recommandée.", "type(3.14)          # <class 'float'>\nprint(f'{nom} a {age} ans')\n'ab' * 3           # 'ababab'"],
 ["Opérations et priorités", "Python propose + - * / (division décimale), // (division entière), % (reste) et ** (puissance). Les priorités respectent les mathématiques : on utilise des parenthèses pour clarifier. Les opérateurs de comparaison (==, !=, <, >, <=, >=) produisent des booléens, combinables avec and, or et not.", "17 // 5   # 3\n17 % 5    # 2\n2 ** 10   # 1024\nage >= 18 and est_inscrit"]
], ["Python devine le type d'une variable à l'affectation.", "f'{variable}' insère une valeur dans un texte.", "// division entière, % reste, ** puissance."], [
 ["Calculez 17 // 5, 17 % 5 et 2 ** 3.", "3, 2 et 8."],
 ["Écrivez une f-string affichant « Sara a 19 ans » avec les variables nom et age.", "print(f'{nom} a {age} ans')"],
 ["Quel est le type de 7 / 2 ? Et de 7 // 2 ?", "7 / 2 vaut 3.5 (float) ; 7 // 2 vaut 3 (int)."]
]),

C("Faites décider et répéter votre programme.", [
 ["if, elif, else et l'indentation", "En Python, les blocs ne sont pas délimités par des accolades mais par l'indentation (4 espaces) après un deux-points. if teste une condition, elif en teste une autre, else couvre tous les autres cas. Une erreur d'indentation est l'erreur la plus courante des débutants : soyez régulier.", "note = 14\nif note >= 16:\n    print('Très bien')\nelif note >= 10:\n    print('Admis')\nelse:\n    print('Ajourné')"],
 ["La boucle for et range", "for parcourt une séquence : une liste, un texte, ou une suite de nombres générée par range(). range(5) donne 0, 1, 2, 3, 4 ; range(1, 6) donne 1 à 5 ; range(0, 10, 2) avance de 2 en 2. Une boucle peut contenir une autre boucle, par exemple pour générer une table de multiplication.", "for i in range(1, 4):\n    print('Tour', i)\nfor lettre in 'abc':\n    print(lettre)"],
 ["while, break et continue", "while répète tant que la condition est vraie : vérifiez que quelque chose change dans la boucle. break l'arrête immédiatement, continue passe à l'itération suivante. Un schéma classique : demander une saisie jusqu'à ce qu'elle soit valide.", "while True:\n    n = int(input('Un nombre positif : '))\n    if n > 0:\n        break\n    print('Réessayez')"]
], ["L'indentation délimite les blocs (4 espaces après « : »).", "range(debut, fin, pas) : la fin est exclue.", "break arrête la boucle, continue passe au tour suivant."], [
 ["Que produit list(range(2, 8, 2)) ?", "[2, 4, 6] : on part de 2, on avance de 2, et 8 est exclu."],
 ["Écrivez une boucle qui affiche la table de 7 de 1 à 10.", "for i in range(1, 11):\n    print(f'7 x {i} = {7 * i}')"],
 ["Pourquoi le code suivant ne s'arrête-t-il jamais ? i = 0 puis while i < 3: print(i)", "La variable i n'est jamais modifiée : il faut ajouter i += 1 dans la boucle."]
]),

C("Manipulez des ensembles de données avec les listes et les dictionnaires.", [
 ["Listes", "Une liste est une collection ordonnée et modifiable, écrite entre crochets. On accède aux éléments par leur indice (le premier est à 0, le dernier à -1). append ajoute, remove supprime une valeur, len donne la taille, sorted trie sans modifier la liste d'origine et in teste la présence. Le slicing liste[1:3] extrait une portion.", "notes = [12, 15, 9]\nnotes.append(18)\nprint(notes[0], notes[-1])   # 12 18\nprint(len(notes), sorted(notes))\nprint(15 in notes)           # True"],
 ["Dictionnaires", "Un dictionnaire associe des clés à des valeurs, entre accolades. C'est idéal pour décrire une entité : un étudiant, un produit. On lit avec d['cle'] (ou d.get('cle') qui ne plante pas si la clé manque), on modifie par affectation et on parcourt avec items().", "etudiant = {'nom': 'Sara', 'age': 19}\netudiant['ville'] = 'Sousse'\nfor cle, valeur in etudiant.items():\n    print(cle, ':', valeur)"],
 ["Parcourir et combiner", "On combine souvent les deux structures : une liste de dictionnaires représente un tableau de données, comme une liste de formations. On la parcourt avec for et on filtre avec une condition. Les compréhensions de liste offrent une écriture compacte pour transformer ou filtrer.", "cours = [{'titre': 'HTML', 'duree': 10}, {'titre': 'Python', 'duree': 12}]\nlongs = [c['titre'] for c in cours if c['duree'] > 10]\n# ['Python']"]
], ["Les indices commencent à 0 ; -1 désigne le dernier élément.", "Liste = ordonnée ; dictionnaire = clé → valeur.", "Liste de dictionnaires = tableau de données."], [
 ["Avec l = [5, 8, 2], que valent l[1] et l[-1] ?", "l[1] vaut 8 et l[-1] vaut 2."],
 ["Écrivez un dictionnaire pour un livre avec titre et auteur, puis affichez le titre.", "livre = {'titre': 'Les Misérables', 'auteur': 'Victor Hugo'}\nprint(livre['titre'])"],
 ["Calculez la moyenne d'une liste notes avec sum et len.", "moyenne = sum(notes) / len(notes)"]
]),

C("Structurez votre code avec des fonctions, puis réalisez un mini-projet.", [
 ["Définir et appeler une fonction", "Une fonction se définit avec def, un nom, des paramètres entre parenthèses, puis un bloc indenté. return renvoie un résultat ; sans return, la fonction renvoie None. Les paramètres peuvent avoir des valeurs par défaut. Une fonction doit faire une seule chose, et son nom doit la décrire (calculer_moyenne).", "def moyenne(notes):\n    return sum(notes) / len(notes)\n\ndef saluer(nom, politesse='Bonjour'):\n    return f'{politesse} {nom}'\n\nprint(saluer('Sara'))"],
 ["Portée des variables et erreurs", "Une variable créée dans une fonction est locale : elle n'existe plus après l'appel. Évitez les variables globales modifiées depuis les fonctions. Pour gérer les erreurs prévisibles, on utilise try/except : le programme continue au lieu de s'arrêter, et affiche un message utile.", "try:\n    n = int(input('Nombre : '))\nexcept ValueError:\n    print(\"Ce n'est pas un nombre\")"],
 ["Mini-projet : jeu du nombre mystère", "Le programme choisit un nombre secret entre 1 et 20 (module random) ; le joueur propose des nombres et reçoit « trop grand » ou « trop petit » jusqu'à la bonne réponse, puis le nombre d'essais s'affiche. Cet exercice rassemble variables, boucle while, conditions, saisie et gestion d'erreur. Découpez-le en fonctions : choisir_nombre(), demander_nombre(), jouer().", "import random\nsecret = random.randint(1, 20)\nessais = 0\nwhile True:\n    essais += 1\n    n = int(input('Votre proposition : '))\n    if n == secret:\n        print(f'Gagné en {essais} essais')\n        break\n    print('Trop grand' if n > secret else 'Trop petit')"]
], ["def nom(parametres): puis un bloc indenté ; return renvoie le résultat.", "Les variables d'une fonction sont locales.", "try/except gère les erreurs prévisibles sans arrêter le programme."], [
 ["Écrivez une fonction est_pair(n) qui renvoie True si n est pair.", "def est_pair(n):\n    return n % 2 == 0"],
 ["Que renvoie une fonction qui n'a pas d'instruction return ?", "None, une valeur spéciale qui signifie « rien »."],
 ["Complétez le jeu du nombre mystère pour accepter au maximum 5 essais.", "Ajouter dans la boucle : if essais == 5: print('Perdu, le nombre était', secret); break (ou remplacer while True par while essais < 5)."]
])
]};
