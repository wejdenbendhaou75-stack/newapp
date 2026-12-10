// COURS DÉTAILLÉS — partie 2 : Full Stack, Marketing digital, Gestion de projet

// ---------- 4. DÉVELOPPEMENT WEB FULL STACK ----------
courseLessons[4] = {
cheat: "Front-end dans le navigateur, back-end sur le serveur. Une API REST échange du JSON : GET lit, POST crée, PUT modifie, DELETE supprime. Valider toutes les entrées, hacher les mots de passe, ne jamais faire confiance au client.",
chapters: [

C("Comprenez comment le navigateur et le serveur communiquent.", [
 ["Client et serveur", "Une application web repose sur deux parties. Le front-end s'exécute dans le navigateur de l'utilisateur : interface, interactions, affichage. Le back-end s'exécute sur un serveur : logique métier, accès à la base de données, sécurité. Le client envoie une requête HTTP, le serveur renvoie une réponse. Le full stack développeur maîtrise les deux côtés.", "Navigateur --requête GET /cours--> Serveur\nNavigateur <--réponse 200 + JSON-- Serveur"],
 ["Le protocole HTTP", "Une requête HTTP comporte une méthode (GET, POST, PUT, DELETE), une URL, des en-têtes et parfois un corps. La réponse contient un code de statut : 200 (succès), 201 (créé), 400 (requête invalide), 401 (non authentifié), 404 (introuvable), 500 (erreur serveur). HTTPS chiffre l'échange et protège les données en transit.", "GET /api/cours/3 HTTP/1.1\nHost: skillacademy.tn\n\nHTTP/1.1 200 OK\nContent-Type: application/json"],
 ["Architecture d'un projet", "Un projet full stack organise ses fichiers par responsabilité : un dossier public pour le front-end (HTML, CSS, JavaScript), un dossier serveur pour les routes, la logique et l'accès aux données. Cette séparation facilite les tests, le travail en équipe et l'évolution. Le format JSON est le langage commun entre les deux côtés.", "projet/\n  public/   (index.html, style.css, app.js)\n  server/   (routes, controllers, db)\n  package.json"]
], ["Front-end = navigateur ; back-end = serveur.", "Méthode + URL → requête ; code de statut → réponse.", "JSON est le format d'échange standard."], [
 ["Que signifie le code 404 ? Et 500 ?", "404 : ressource introuvable (erreur côté client) ; 500 : erreur interne du serveur."],
 ["Dans quelle partie placer la vérification du mot de passe ?", "Dans le back-end : le front-end est modifiable par l'utilisateur et ne peut pas être digne de confiance."],
 ["Pourquoi utiliser HTTPS ?", "Pour chiffrer les échanges et empêcher l'interception ou la modification des données."]
]),

C("Construisez une interface qui s'adapte à tous les écrans.", [
 ["Mobile first et unités relatives", "L'approche mobile first consiste à concevoir d'abord pour le petit écran puis à enrichir. On utilise des unités relatives (rem, %, vw) plutôt que des pixels fixes, ainsi que max-width: 100% sur les images. Une base de 16 px en rem permet à l'utilisateur de zoomer le texte sans casser la mise en page.", "img { max-width: 100%; height: auto; }\nh1 { font-size: 2rem; }\n.conteneur { width: min(100% - 2rem, 1200px); margin-inline: auto; }"],
 ["Grid, Flexbox et media queries", "Grid structure la page, Flexbox aligne les composants. Les points de rupture (media queries) modifient la disposition : une colonne sur mobile, plusieurs sur ordinateur. Testez toujours sur plusieurs tailles avec les outils de développement du navigateur (mode appareil mobile).", ".grille { display: grid; gap: 1rem; }\n@media (min-width: 768px) {\n  .grille { grid-template-columns: repeat(3, 1fr); }\n}"],
 ["Accessibilité", "Une interface accessible fonctionne pour tous : balises sémantiques (header, nav, main, footer), texte alternatif sur les images, contrastes suffisants, focus visible au clavier et zones cliquables d'au moins 44 px. L'accessibilité améliore aussi le référencement et l'expérience globale.", "<nav aria-label='Menu principal'>…</nav>\n<button type='button'>Valider</button>\n:focus-visible { outline: 3px solid #6c47ff; }"]
], ["Concevoir d'abord pour mobile, enrichir ensuite.", "Unités relatives et images fluides.", "Sémantique + contraste + clavier = accessibilité."], [
 ["Pourquoi préférer rem à px pour les tailles de texte ?", "rem s'adapte aux préférences de taille de police de l'utilisateur, alors que px est fixe."],
 ["Écrivez une media query qui affiche 2 colonnes à partir de 700 px.", "@media (min-width: 700px) { .grille { grid-template-columns: repeat(2, 1fr); } }"],
 ["Citez deux bonnes pratiques d'accessibilité.", "Par exemple : renseigner alt sur les images et garantir un contraste suffisant entre texte et fond."]
]),

C("Faites vivre l'interface avec JavaScript et récupérez des données avec fetch.", [
 ["Le JavaScript côté client", "Le JavaScript du navigateur écoute les événements, modifie le DOM, valide les formulaires et dialogue avec le serveur. Organisez le code en modules (import / export) et en petites fonctions. La validation côté client améliore l'expérience mais ne remplace jamais la validation côté serveur.", "import { afficherCours } from './ui.js';\nformulaire.addEventListener('submit', async e => {\n  e.preventDefault();\n  // validation puis envoi…\n});"],
 ["Appeler une API avec fetch", "fetch envoie une requête HTTP et renvoie une promesse. Avec async/await on écrit un code lisible : on attend la réponse, on vérifie response.ok, puis on lit le JSON. Gérez toujours les erreurs réseau avec try/catch et informez l'utilisateur.", "async function chargerCours() {\n  try {\n    const rep = await fetch('/api/cours');\n    if (!rep.ok) throw new Error('Erreur ' + rep.status);\n    return await rep.json();\n  } catch (e) {\n    afficherErreur(e.message);\n  }\n}"],
 ["Envoyer des données (POST)", "Pour créer une ressource, on envoie une requête POST avec un en-tête Content-Type: application/json et un corps obtenu par JSON.stringify. Le serveur répond généralement par le code 201 et l'objet créé. Désactivez le bouton pendant l'envoi pour éviter les doublons.", "await fetch('/api/inscriptions', {\n  method: 'POST',\n  headers: { 'Content-Type': 'application/json' },\n  body: JSON.stringify({ coursId: 3 })\n});"]
], ["fetch renvoie une promesse : utiliser async/await.", "Toujours tester response.ok et gérer les erreurs.", "POST = corps JSON + en-tête Content-Type."], [
 ["Pourquoi vérifier response.ok ?", "fetch ne rejette pas la promesse pour un code 404 ou 500 : il faut tester explicitement le statut."],
 ["Pourquoi valider aussi côté serveur ?", "Parce qu'un utilisateur peut contourner le front-end et envoyer des requêtes directement."],
 ["Quel en-tête indique qu'on envoie du JSON ?", "Content-Type: application/json."]
]),

C("Créez un serveur avec Node.js et Express.", [
 ["Node.js et npm", "Node.js exécute JavaScript en dehors du navigateur, ce qui permet d'écrire le back-end dans le même langage que le front-end. npm installe des bibliothèques. npm init crée le fichier package.json, qui liste le projet et ses dépendances. Les dépendances sont installées dans node_modules, un dossier qu'on ne versionne jamais.", "npm init -y\nnpm install express\nnode server.js"],
 ["Un premier serveur Express", "Express simplifie la création de serveurs : on déclare des routes qui associent une méthode HTTP et une URL à une fonction. La fonction reçoit req (la requête) et res (la réponse). Le serveur écoute sur un port. res.json envoie des données au format JSON.", "const express = require('express');\nconst app = express();\napp.use(express.json());\n\napp.get('/api/cours', (req, res) => {\n  res.json([{ id: 1, titre: 'HTML' }]);\n});\n\napp.listen(3000, () => console.log('Serveur prêt'));"],
 ["Middlewares et paramètres", "Un middleware est une fonction exécutée entre la requête et la réponse : lecture du JSON, journalisation, vérification de l'authentification. Les paramètres d'URL se lisent avec req.params, les paramètres de requête avec req.query et le corps avec req.body. Chaque route doit répondre avec le bon code de statut.", "app.get('/api/cours/:id', (req, res) => {\n  const c = cours.find(x => x.id === Number(req.params.id));\n  if (!c) return res.status(404).json({ erreur: 'Introuvable' });\n  res.json(c);\n});"]
], ["Express = routes (méthode + URL → fonction).", "req.params, req.query et req.body lisent les données reçues.", "Toujours renvoyer le statut adapté (404, 400…)."], [
 ["Quel fichier décrit les dépendances d'un projet Node ?", "package.json."],
 ["Que fait app.use(express.json()) ?", "Il ajoute un middleware qui lit le corps JSON des requêtes et le place dans req.body."],
 ["Écrivez une route GET /api/ping qui renvoie { ok: true }.", "app.get('/api/ping', (req, res) => res.json({ ok: true }));"]
]),

C("Concevez une API REST propre et prévisible.", [
 ["Ressources et verbes", "Une API REST expose des ressources (cours, utilisateurs) identifiées par des URL au pluriel, et utilise les verbes HTTP pour les actions : GET lit, POST crée, PUT/PATCH modifie, DELETE supprime. L'URL désigne ce dont on parle, le verbe désigne ce qu'on en fait : on écrit DELETE /cours/5 et non GET /supprimerCours?id=5.", "GET    /api/cours        liste\nGET    /api/cours/5      détail\nPOST   /api/cours        création\nPUT    /api/cours/5      modification\nDELETE /api/cours/5      suppression"],
 ["Codes de statut et erreurs", "Une bonne API renvoie des codes cohérents : 200 pour une lecture réussie, 201 après création, 204 sans contenu, 400 pour une requête invalide, 401 si non authentifié, 403 si interdit, 404 si introuvable. Le message d'erreur est un objet JSON clair, jamais une trace technique qui révélerait la structure du serveur.", "res.status(400).json({ erreur: 'Le titre est obligatoire' });"],
 ["Validation et documentation", "Chaque donnée reçue doit être validée : présence, type, longueur, format. Un champ invalide produit une réponse 400 explicite. Documentez l'API : liste des routes, paramètres, exemples de réponses. Un outil comme Postman ou un simple fichier README permet de tester et partager l'API.", "if (typeof titre !== 'string' || titre.trim().length < 3) {\n  return res.status(400).json({ erreur: 'Titre invalide' });\n}"]
], ["Noms de ressources au pluriel + verbes HTTP.", "Codes de statut cohérents et messages d'erreur clairs.", "Valider chaque entrée et documenter l'API."], [
 ["Quelle requête permet de supprimer l'utilisateur 8 ?", "DELETE /api/utilisateurs/8."],
 ["Quel code renvoyer après la création réussie d'une ressource ?", "201 Created, idéalement avec la ressource créée dans le corps."],
 ["Pourquoi ne pas renvoyer l'erreur technique brute au client ?", "Elle peut révéler des informations sensibles sur le serveur ; on renvoie un message clair et on journalise le détail côté serveur."]
]),

C("Stockez durablement les données avec une base relationnelle.", [
 ["Tables, lignes et clés", "Une base relationnelle organise les données en tables composées de colonnes (champs) et de lignes (enregistrements). Chaque table possède une clé primaire qui identifie chaque ligne de façon unique. Une clé étrangère relie une table à une autre : par exemple inscriptions.cours_id référence cours.id. Cette structure évite de dupliquer l'information.", "cours(id, titre, niveau)\nutilisateurs(id, nom, email)\ninscriptions(id, utilisateur_id, cours_id)"],
 ["Requêtes SQL de base", "SQL interroge et modifie la base. SELECT lit, INSERT crée, UPDATE modifie, DELETE supprime. WHERE filtre les lignes, ORDER BY trie, LIMIT restreint le nombre de résultats. Sans WHERE, un UPDATE ou un DELETE touche toutes les lignes : une erreur classique et coûteuse.", "SELECT titre FROM cours WHERE niveau = 'Débutant' ORDER BY titre;\nINSERT INTO cours (titre, niveau) VALUES ('SQL', 'Débutant');\nUPDATE cours SET niveau = 'Avancé' WHERE id = 4;"],
 ["Jointures et sécurité des requêtes", "JOIN combine des tables en suivant les clés étrangères. Pour éviter l'injection SQL, ne construisez jamais une requête en concaténant des textes saisis par l'utilisateur : utilisez des requêtes paramétrées, où les valeurs sont transmises séparément de la requête.", "SELECT u.nom, c.titre\nFROM inscriptions i\nJOIN utilisateurs u ON u.id = i.utilisateur_id\nJOIN cours c ON c.id = i.cours_id;\n\ndb.query('SELECT * FROM utilisateurs WHERE email = ?', [email]);"]
], ["Clé primaire = identifiant unique ; clé étrangère = lien entre tables.", "Toujours un WHERE sur UPDATE et DELETE.", "Requêtes paramétrées contre l'injection SQL."], [
 ["Écrivez la requête qui liste les cours de niveau Avancé.", "SELECT * FROM cours WHERE niveau = 'Avancé';"],
 ["Que fait DELETE FROM cours; sans WHERE ?", "Elle supprime toutes les lignes de la table : il faut toujours préciser WHERE."],
 ["Pourquoi les requêtes paramétrées protègent-elles ?", "Les valeurs sont traitées comme des données et jamais comme du code SQL, ce qui empêche l'injection."]
]),

C("Protégez votre application : authentification, sessions et bonnes pratiques.", [
 ["Authentification et mots de passe", "L'authentification prouve l'identité de l'utilisateur. On ne stocke jamais un mot de passe en clair : on stocke son empreinte, calculée avec un algorithme conçu pour cela (bcrypt, argon2) qui ajoute un sel aléatoire. À la connexion, on calcule l'empreinte du mot de passe saisi et on la compare à celle enregistrée. Un hachage rapide comme MD5 est à proscrire.", "const hash = await bcrypt.hash(motDePasse, 10);\nconst ok = await bcrypt.compare(saisi, hash);"],
 ["Sessions et jetons", "Après connexion, le serveur doit reconnaître l'utilisateur à chaque requête. Une session mémorise l'identité côté serveur et envoie un identifiant dans un cookie. Un jeton signé (JWT) transporte l'identité elle-même. Dans les deux cas, utilisez HTTPS, des cookies httpOnly et une durée de vie limitée. L'autorisation (qui a le droit de faire quoi) se vérifie sur chaque route sensible.", "function exigerConnexion(req, res, next) {\n  if (!req.session.userId) return res.status(401).json({ erreur: 'Non connecté' });\n  next();\n}"],
 ["Les principales failles", "Les failles courantes : injection SQL (requêtes concaténées), XSS (affichage de texte non échappé qui exécute du script), CSRF (requête forgée depuis un autre site), secrets exposés dans le code (mots de passe de base de données). Parades : requêtes paramétrées, échappement des sorties, jetons anti-CSRF, variables d'environnement pour les secrets, et mises à jour régulières des dépendances.", "# .env  (jamais versionné)\nDB_PASSWORD=secret\nSESSION_KEY=chaine-aleatoire"]
], ["Hacher les mots de passe avec bcrypt/argon2 + sel.", "Authentification (qui ?) ≠ autorisation (a-t-il le droit ?).", "Secrets dans des variables d'environnement, jamais dans le code."], [
 ["Pourquoi stocker l'empreinte du mot de passe plutôt que le mot de passe ?", "Si la base est volée, les mots de passe ne sont pas lisibles ; l'empreinte ne permet pas de retrouver le mot de passe d'origine."],
 ["Que signifie XSS et comment s'en protéger ?", "Cross-Site Scripting : du script injecté s'exécute dans la page d'un autre utilisateur. On échappe les sorties et on évite innerHTML avec des données non sûres."],
 ["Où placer la clé secrète de la base de données ?", "Dans une variable d'environnement (fichier .env exclu du dépôt), jamais dans le code source."]
]),

C("Mettez votre application en ligne et surveillez-la.", [
 ["Préparer le déploiement", "Avant la mise en ligne : configurer les variables d'environnement, utiliser une base de production distincte de la base de test, activer HTTPS, vérifier les dépendances, minifier les fichiers front-end et lancer les tests. Le port du serveur doit pouvoir être défini par l'hébergeur (process.env.PORT).", "const port = process.env.PORT || 3000;\napp.listen(port);"],
 ["Hébergement et Git", "Le code est versionné avec Git (commits clairs, branches pour les nouvelles fonctionnalités) et hébergé sur un dépôt distant. Les plateformes d'hébergement récupèrent le dépôt, installent les dépendances et lancent l'application. Un site statique peut être publié très simplement ; un site avec serveur demande un service capable d'exécuter Node.js.", "git add .\ngit commit -m 'Ajoute la page de connexion'\ngit push origin main"],
 ["Surveillance et maintenance", "Après la mise en ligne, le travail continue : lire les journaux (logs) pour repérer les erreurs, sauvegarder régulièrement la base de données, mettre à jour les dépendances, surveiller la disponibilité et mesurer les performances. Planifiez aussi un retour arrière (rollback) pour revenir rapidement à la version précédente en cas de problème.", "# Exemple de routine\n- sauvegarde quotidienne de la base\n- vérification hebdomadaire des erreurs\n- mise à jour mensuelle des dépendances"]
], ["Environnement de production distinct du développement.", "Git + dépôt distant = historique et collaboration.", "Journaux, sauvegardes et plan de retour arrière."], [
 ["Pourquoi lire le port dans process.env.PORT ?", "Parce que l'hébergeur impose souvent le port à utiliser."],
 ["Citez trois tâches de maintenance après la mise en ligne.", "Par exemple : consulter les journaux, sauvegarder la base et mettre à jour les dépendances."],
 ["Pourquoi ne pas versionner node_modules ?", "Il est volumineux et se régénère avec npm install à partir de package.json."]
])
]};


// ---------- 5. MARKETING DIGITAL ----------
courseLessons[5] = {
cheat: "Cible → message → canal → mesure → amélioration. Entonnoir : attirer, convertir, fidéliser. Indicateurs : trafic, taux de conversion, coût d'acquisition, retour sur investissement.",
chapters: [

C("Posez les bases d'une stratégie digitale cohérente.", [
 ["Qu'est-ce que le marketing digital ?", "Le marketing digital regroupe les actions de promotion menées sur des canaux numériques : site web, moteurs de recherche, réseaux sociaux, e-mail, publicité en ligne. Son grand avantage est la mesure : on sait combien de personnes ont vu un contenu, cliqué ou acheté, et on ajuste rapidement.", "Canaux : site · SEO · réseaux sociaux · e-mailing · publicité payante"],
 ["Cible et persona", "Impossible de s'adresser à tout le monde. On définit une cible, puis des personas : des profils fictifs détaillés (âge, besoins, freins, canaux utilisés). Un persona oriente le ton, le choix des canaux et le contenu. Il se construit à partir d'entretiens, de questionnaires et de statistiques réelles.", "Persona : Sami, 21 ans, étudiant en informatique. Besoin : apprendre vite. Canaux : Instagram, YouTube."],
 ["L'entonnoir de conversion", "Le parcours client se découpe en étapes : attirer l'attention, susciter l'intérêt, provoquer la décision, passer à l'action puis fidéliser. À chaque étape correspond un type de contenu et un indicateur : visiteurs, inscrits, clients, clients fidèles. On repère l'étape où l'on perd le plus de monde pour y concentrer ses efforts.", "1000 visiteurs → 100 inscrits (10 %) → 20 clients (20 %)"]
], ["Le digital se mesure : c'est son principal atout.", "Un persona guide le message et les canaux.", "L'entonnoir révèle où l'on perd des clients."], [
 ["Pourquoi définir un persona avant de créer du contenu ?", "Pour adapter le message, le ton et les canaux aux besoins réels de la cible."],
 ["Un site reçoit 2000 visiteurs et 100 achètent. Quel est le taux de conversion ?", "100 / 2000 = 5 %."],
 ["Citez trois canaux du marketing digital.", "Par exemple le SEO, les réseaux sociaux et l'e-mailing."]
]),

C("Construisez une présence efficace sur les réseaux sociaux.", [
 ["Choisir ses plateformes", "Chaque réseau a son public et ses formats : Instagram et TikTok pour le visuel et la vidéo courte, LinkedIn pour le professionnel, Facebook pour les communautés locales, YouTube pour les contenus longs. Mieux vaut être excellent sur deux plateformes que médiocre sur cinq : choisissez celles où se trouve votre persona.", "Cible étudiante → Instagram + YouTube\nCible B2B → LinkedIn"],
 ["Créer un calendrier éditorial", "Un calendrier éditorial planifie les publications : date, plateforme, sujet, format et objectif. Il garantit la régularité et la variété : conseils, coulisses, témoignages, promotions. La règle courante : environ 80 % de contenus utiles ou divertissants, 20 % de contenus promotionnels.", "Lundi : astuce du jour (carrousel)\nMercredi : vidéo courte\nVendredi : quiz ou sondage"],
 ["Animer la communauté", "Une communauté se construit par la conversation : répondre aux commentaires et aux messages rapidement, poser des questions, encourager les contenus des abonnés. Surveillez les indicateurs d'engagement (mentions J'aime, commentaires, partages, enregistrements) plus que le simple nombre d'abonnés. Préparez une procédure pour répondre calmement aux critiques.", "Taux d'engagement = interactions / abonnés × 100"]
], ["Choisir peu de plateformes mais bien les maîtriser.", "Un calendrier éditorial assure régularité et variété.", "L'engagement compte plus que le nombre d'abonnés."], [
 ["Quel réseau privilégier pour une offre destinée aux professionnels ?", "LinkedIn, où se trouve l'audience professionnelle."],
 ["Un post a 50 interactions pour 1000 abonnés. Quel est le taux d'engagement ?", "50 / 1000 × 100 = 5 %."],
 ["Pourquoi ne pas publier que des promotions ?", "Cela lasse l'audience : un mélange de contenus utiles, divertissants et promotionnels fidélise mieux."]
]),

C("Apprenez à être trouvé sur les moteurs de recherche et à créer du contenu utile.", [
 ["Le SEO, principes de base", "Le SEO (Search Engine Optimization) améliore la visibilité naturelle d'un site dans les résultats de recherche. Trois piliers : le contenu (répondre réellement à la question de l'internaute), la technique (site rapide, adapté au mobile, structure claire) et la popularité (autres sites qui renvoient vers vous). Les résultats demandent du temps, contrairement à la publicité payante.", "Contenu + Technique + Popularité = visibilité durable"],
 ["Mots-clés et balises", "On identifie les mots-clés tapés par la cible, avec leurs variantes et leur intention (s'informer, comparer, acheter). On les place naturellement dans le titre de la page (balise title), la méta-description, les titres h1/h2 et le texte. Éviter le bourrage de mots-clés, pénalisé par les moteurs. Une URL claire et des images avec texte alternatif complètent l'optimisation.", "<title>Apprendre Python en 10 leçons | SkillAcademy</title>\n<meta name='description' content='Cours Python pour débutants avec exercices corrigés.'>"],
 ["Le marketing de contenu", "Le marketing de contenu attire et fidélise en publiant des contenus réellement utiles : articles, guides, vidéos, newsletters. Un bon contenu répond à une question précise, est structuré (titres, listes), clair et mis à jour. On le réutilise sous plusieurs formats : un article devient une vidéo, un carrousel et une newsletter.", "1 article → 1 vidéo + 1 carrousel + 3 posts + 1 newsletter"]
], ["SEO = contenu utile + technique + popularité.", "Mots-clés naturels dans title, h1, méta-description.", "Réutiliser un contenu sous plusieurs formats."], [
 ["Qu'est-ce que le bourrage de mots-clés et pourquoi l'éviter ?", "Répéter artificiellement les mots-clés : les moteurs le pénalisent et le texte devient illisible."],
 ["Citez deux endroits où placer un mot-clé.", "Par exemple le titre de la page (title) et le titre principal h1."],
 ["Quelle différence entre SEO et publicité payante ?", "Le SEO apporte un trafic gratuit mais lent à construire ; la publicité payante donne des résultats immédiats mais s'arrête avec le budget."]
]),

C("Mesurez, comparez et améliorez vos résultats.", [
 ["Les indicateurs clés (KPI)", "Un KPI est un indicateur lié à un objectif. Les plus courants : le trafic (visiteurs), le taux de rebond, le taux de conversion, le coût d'acquisition client (CAC = dépenses marketing / nouveaux clients) et le retour sur investissement (ROI = (gain - coût) / coût). Un indicateur sans objectif ne sert à rien : fixez d'abord ce que vous voulez améliorer.", "CAC = 500 DT / 25 clients = 20 DT par client\nROI = (1500 - 500) / 500 = 200 %"],
 ["Outils d'analyse", "Un outil d'analyse web (par exemple Google Analytics) mesure la provenance des visiteurs, les pages vues et les conversions. Les réseaux sociaux fournissent leurs propres statistiques. On met en place des objectifs de conversion (inscription, achat) et on consulte les tableaux de bord régulièrement, sans se noyer dans les chiffres.", "Sources : recherche · réseaux sociaux · direct · e-mail"],
 ["Les tests A/B", "Un test A/B compare deux versions d'un élément (titre, bouton, image) en changeant UNE seule chose à la fois, présentées à des groupes comparables. On retient la version qui convertit le mieux, une fois l'échantillon suffisant pour que la différence soit fiable. Tester en continu est la base de l'amélioration.", "Version A : bouton « Acheter » → 3,1 %\nVersion B : bouton « Essayer gratuitement » → 4,8 %"]
], ["Un KPI sert un objectif précis.", "CAC = dépenses / nouveaux clients ; ROI = (gain − coût) / coût.", "Tester une seule variable à la fois."], [
 ["Vous dépensez 300 DT et obtenez 15 clients. Quel est le CAC ?", "300 / 15 = 20 DT par client."],
 ["Une campagne coûte 400 DT et rapporte 1000 DT. Quel est le ROI ?", "(1000 − 400) / 400 = 150 %."],
 ["Pourquoi ne modifier qu'un élément dans un test A/B ?", "Pour savoir précisément quel changement explique la différence de résultats."]
])
]};


// ---------- 6. GESTION DE PROJET ----------
courseLessons[6] = {
cheat: "Un projet est temporaire, unique et vise un livrable. Équilibrer périmètre, délai, coût et qualité. Outils : objectifs SMART, WBS, Gantt, matrice des risques, Kanban. Scrum : sprints, backlog, rétrospective.",
chapters: [

C("Comprenez ce qu'est un projet et comment il se déroule.", [
 ["Définition d'un projet", "Un projet est une démarche temporaire, avec un début et une fin, qui vise à produire un résultat unique : un livrable. Il se distingue d'une activité courante, qui est répétitive. Il est contraint par un périmètre (ce qu'on livre), un délai, un budget et un niveau de qualité : modifier l'une de ces contraintes influence les autres.", "Projet : organiser le forum étudiant de mai\nActivité courante : traiter les factures chaque mois"],
 ["Le cycle de vie", "Un projet passe par cinq phases : initialisation (justifier et cadrer), planification (découper, planifier, budgéter), exécution (réaliser), suivi et contrôle (mesurer, corriger) et clôture (livrer, faire le bilan). On passe plus de temps à planifier et à contrôler qu'on ne le pense : un projet bien préparé est un projet à moitié réussi.", "Initialiser → Planifier → Exécuter → Contrôler → Clôturer"],
 ["Les rôles", "Le chef de projet coordonne et répond du résultat ; le commanditaire finance et valide ; l'équipe réalise ; les parties prenantes (clients, utilisateurs, partenaires) sont concernées par le projet. Les identifier tôt permet de comprendre leurs attentes et de gérer leur influence. Chaque tâche doit avoir un responsable clairement désigné.", "Commanditaire : la direction\nChef de projet : Amira\nÉquipe : 4 étudiants"]
], ["Projet = temporaire + livrable unique.", "Contraintes liées : périmètre, délai, coût, qualité.", "Cinq phases : initialiser, planifier, exécuter, contrôler, clôturer."], [
 ["Citez deux différences entre un projet et une activité courante.", "Un projet est temporaire et produit un résultat unique ; une activité est répétitive et continue."],
 ["Quelle phase suit la planification ?", "L'exécution (la réalisation), accompagnée du suivi et du contrôle."],
 ["Qui valide et finance le projet ?", "Le commanditaire."]
]),

C("Cadrez le projet : périmètre, objectifs et découpage du travail.", [
 ["Objectifs SMART", "Un bon objectif est SMART : Spécifique (précis), Mesurable (chiffré), Atteignable, Réaliste et Temporel (daté). « Améliorer le site » n'est pas un objectif ; « augmenter de 20 % les inscriptions au quiz avant le 30 juin » l'est. Des objectifs SMART permettent de savoir objectivement si le projet a réussi.", "Objectif : livrer un site de 5 pages responsive avant le 15 mai, avec 0 erreur bloquante."],
 ["Périmètre et cahier des charges", "Le périmètre précise ce qui est inclus ET ce qui est exclu du projet. Le cahier des charges décrit les besoins : fonctionnalités attendues, contraintes techniques, délais, budget, critères d'acceptation. Un périmètre flou entraîne le « scope creep » : des demandes qui s'ajoutent sans cesse et font déraper délais et coûts.", "Inclus : catalogue, quiz, espace personnel\nExclu : paiement en ligne, application mobile"],
 ["Le découpage WBS", "Le WBS (Work Breakdown Structure) découpe le projet en livrables, puis en lots et en tâches de plus en plus petites, jusqu'à des tâches estimables et attribuables. Règle utile : une tâche dure rarement plus de quelques jours. Le découpage sert de base à toutes les estimations de durée et de coût.", "Site web\n ├ Conception (maquettes)\n ├ Développement (pages, scripts)\n └ Tests et livraison"]
], ["SMART : spécifique, mesurable, atteignable, réaliste, temporel.", "Un périmètre précise l'inclus et l'exclu.", "WBS : découper jusqu'à des tâches attribuables."], [
 ["Reformulez en objectif SMART : « Avoir plus de visiteurs ».", "Par exemple : « Atteindre 1 000 visiteurs mensuels d'ici le 30 septembre grâce à 8 articles publiés »."],
 ["Qu'est-ce que le scope creep ?", "L'ajout progressif et non maîtrisé de demandes qui élargit le périmètre et fait déraper délais et coûts."],
 ["Pourquoi découper un projet en tâches ?", "Pour estimer, attribuer, planifier et suivre chaque morceau du travail."]
]),

C("Planifiez les tâches dans le temps avec un diagramme de Gantt.", [
 ["Durées, dépendances et jalons", "Chaque tâche a une durée estimée et des dépendances : on ne peut pas tester avant d'avoir développé. Les jalons sont des événements clés sans durée (validation des maquettes, livraison). Estimez avec l'équipe, ajoutez une marge raisonnable et gardez les hypothèses par écrit.", "Maquettes (3 j) → Développement (8 j) → Tests (3 j) → Livraison (jalon)"],
 ["Le diagramme de Gantt", "Le Gantt place les tâches en barres sur une ligne de temps : la longueur de la barre est la durée, les flèches montrent les dépendances. Il donne une vision claire de l'enchaînement, des chevauchements possibles et de la date de fin. On le met à jour régulièrement ; un Gantt jamais révisé devient vite faux.", "Tâche        S1 S2 S3 S4\nMaquettes    ███\nDév.            ██████\nTests                  ███"],
 ["Le chemin critique", "Le chemin critique est la suite de tâches dépendantes la plus longue : elle fixe la durée minimale du projet, et tout retard sur l'une d'elles retarde la livraison. Les tâches hors chemin critique disposent d'une marge. On surveille de près le chemin critique et on y affecte les ressources en priorité.", "Chemin A : 3 + 8 + 3 = 14 jours (critique)\nChemin B : 3 + 5 + 3 = 11 jours (marge de 3 j)"]
], ["Dépendances et jalons structurent le planning.", "Gantt : durée (barre) + dépendances (flèches).", "Chemin critique = durée minimale du projet."], [
 ["Deux chemins durent 12 et 9 jours. Lequel est critique ? Quelle marge a l'autre ?", "Le chemin de 12 jours est critique ; l'autre a 3 jours de marge."],
 ["Pourquoi mettre à jour un Gantt régulièrement ?", "Parce que la réalité diverge du plan ; un Gantt périmé induit en erreur."],
 ["Qu'est-ce qu'un jalon ?", "Un événement clé du projet, sans durée, par exemple la validation d'un livrable."]
]),

C("Anticipez ce qui peut mal tourner.", [
 ["Identifier les risques", "Un risque est un événement incertain qui, s'il se produit, a un effet sur le projet. On les identifie en équipe : ateliers, retours d'expérience, listes de vérification. Chaque risque est décrit clairement : cause, événement, conséquence. À ne pas confondre avec un problème, qui est déjà arrivé.", "Cause : un seul développeur connaît le module de connexion\nRisque : il est absent\nConséquence : retard de 2 semaines"],
 ["Évaluer et hiérarchiser", "On note chaque risque selon sa probabilité et son impact (par exemple de 1 à 3). Le produit des deux donne un niveau de criticité. La matrice des risques classe visuellement les risques ; on traite d'abord ceux dont la criticité est la plus élevée.", "Probabilité 3 × Impact 3 = criticité 9 (prioritaire)\nProbabilité 1 × Impact 2 = criticité 2 (surveillé)"],
 ["Plans de réponse", "Quatre stratégies : éviter (changer le plan pour supprimer le risque), réduire (diminuer probabilité ou impact), transférer (assurance, sous-traitance) ou accepter (avec un plan de secours). Chaque risque a un responsable et fait l'objet d'un suivi régulier ; la liste évolue tout au long du projet.", "Risque : absence du développeur clé\nRéponse : documenter le code + former un remplaçant (réduire)"]
], ["Risque = événement incertain ; problème = déjà arrivé.", "Criticité = probabilité × impact.", "Éviter, réduire, transférer ou accepter."], [
 ["Un risque a une probabilité de 2 et un impact de 3. Quelle est sa criticité ?", "2 × 3 = 6."],
 ["Donnez un exemple de réponse « transférer ».", "Souscrire une assurance ou confier une tâche risquée à un prestataire spécialisé."],
 ["Pourquoi revoir la liste des risques pendant tout le projet ?", "Parce que de nouveaux risques apparaissent et que d'autres disparaissent à mesure que le projet avance."]
]),

C("Suivez l'avancement et faites circuler l'information.", [
 ["Tableaux de bord et indicateurs", "Le suivi compare le réel au prévu : pourcentage d'avancement, écart de planning, consommation du budget, tâches en retard. Un tableau de bord simple (quelques indicateurs clairs) vaut mieux qu'un document illisible. Une alerte précoce permet de corriger avant que l'écart ne devienne critique.", "Avancement réel : 40 %  | prévu : 55 %  → écart : -15 points"],
 ["Réunions efficaces", "Une réunion a un objectif, un ordre du jour envoyé à l'avance, un animateur, un chronomètre et un compte rendu qui liste décisions, actions, responsables et échéances. Le point d'équipe court (15 minutes) répond à trois questions : qu'ai-je fait ? que vais-je faire ? qu'est-ce qui me bloque ?", "Compte rendu : décision / action / responsable / date"],
 ["Communication et gestion des changements", "Un plan de communication précise qui reçoit quelle information, à quelle fréquence et par quel canal. Pour les changements demandés en cours de route, on suit un processus : décrire la demande, évaluer l'impact sur délais, coûts et qualité, faire valider par le commanditaire, puis mettre à jour les plans. On évite ainsi les modifications « au passage »."]
], ["Comparer régulièrement le réel au prévu.", "Une réunion : objectif, ordre du jour, compte rendu.", "Tout changement est évalué puis validé."], [
 ["Quelles trois questions pose le point d'équipe court ?", "Ce que j'ai fait, ce que je vais faire, ce qui me bloque."],
 ["Un projet est avancé à 30 % alors que 50 % étaient prévus. Quel est l'écart ?", "-20 points de retard sur le planning."],
 ["Pourquoi évaluer l'impact d'une demande de changement ?", "Pour mesurer ses conséquences sur délais, budget et qualité avant de décider."]
]),

C("Découvrez les méthodes agiles et le tableau Kanban.", [
 ["Le principe de l'agilité", "Les méthodes agiles livrent le produit par petites étapes (itérations), recueillent les retours et s'adaptent, plutôt que de tout planifier au début comme en cycle en V ou en cascade. Elles reposent sur quatre valeurs : les personnes et leurs interactions, un produit fonctionnel, la collaboration avec le client, l'adaptation au changement. Elles conviennent aux projets dont les besoins évoluent.", "Cascade : besoin → conception → développement → test → livraison\nAgile : [mini-cycle] → livraison → retour → [mini-cycle]…"],
 ["Scrum en pratique", "Scrum organise le travail en sprints d'une à quatre semaines. Trois rôles : le Product Owner (priorise le backlog, la liste des fonctionnalités), le Scrum Master (facilite la méthode) et l'équipe de développement. Événements : planification du sprint, mêlée quotidienne de 15 minutes, revue de sprint (démonstration) et rétrospective (comment s'améliorer).", "Backlog → Sprint (2 semaines) → Incrément livré → Revue → Rétrospective"],
 ["Kanban", "Kanban visualise le flux de travail sur un tableau à colonnes : À faire, En cours, Terminé. On limite le nombre de tâches en cours (WIP) pour éviter la dispersion et faire apparaître les blocages. Il suffit de déplacer les cartes au fil de l'avancement. Kanban s'adapte très bien à un projet étudiant ou à la maintenance."]
], ["Agile = livrer par itérations et s'adapter.", "Scrum : sprint, backlog, mêlée, revue, rétrospective.", "Kanban : visualiser et limiter le travail en cours."], [
 ["Quel est le rôle du Product Owner ?", "Définir et prioriser le backlog pour maximiser la valeur du produit."],
 ["À quoi sert la rétrospective ?", "À analyser le sprint écoulé et à décider comment améliorer le fonctionnement de l'équipe."],
 ["Pourquoi limiter le travail en cours dans Kanban ?", "Pour éviter de démarrer trop de tâches à la fois, repérer les blocages et terminer plus vite."]
])
]};
