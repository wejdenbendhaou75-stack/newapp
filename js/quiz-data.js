// ===== BANQUE DE QUESTIONS (5 questions par formation) =====
// Format : q(question, [options], indexBonneRéponse, explication)

const q = (question, options, correct, explanation) =>
    ({ question, options, correct, explanation });

const quizBank = {

    1: [
        q("Quel langage permet de structurer une page web ?", ["CSS", "HTML", "Python", "SQL"], 1, "HTML permet de structurer le contenu d'une page web."),
        q("Quel langage permet de styliser une page web ?", ["HTML", "JavaScript", "CSS", "PHP"], 2, "CSS gère les couleurs, les tailles et la mise en page."),
        q("Quelle balise crée un lien hypertexte ?", ["<p>", "<a>", "<img>", "<div>"], 1, "La balise <a> avec l'attribut href crée un lien."),
        q("Quelle propriété CSS change la couleur du texte ?", ["background", "font-size", "color", "margin"], 2, "La propriété color change la couleur du texte."),
        q("Quelle propriété CSS crée un espace intérieur ?", ["margin", "padding", "border", "display"], 1, "Padding définit l'espace entre le contenu et la bordure.")
    ],

    2: [
        q("Quel mot-clé déclare une variable modifiable ?", ["const", "let", "function", "return"], 1, "let déclare une variable dont la valeur peut changer."),
        q("Quelle instruction affiche un message dans la console ?", ["print()", "echo()", "console.log()", "alert.log()"], 2, "console.log() affiche un message dans la console."),
        q("Quel symbole teste une égalité stricte ?", ["=", "==", "===", "!="], 2, "=== compare la valeur et le type."),
        q("Quelle méthode ajoute un élément à la fin d'un tableau ?", ["pop()", "push()", "shift()", "sort()"], 1, "push() ajoute un élément à la fin d'un tableau."),
        q("Quel événement détecte un clic sur un élément ?", ["mouseover", "change", "click", "submit"], 2, "L'événement click détecte un clic de l'utilisateur.")
    ],

    3: [
        q("Quelle fonction affiche un message en Python ?", ["echo()", "print()", "console.log()", "display()"], 1, "print() permet d'afficher un message."),
        q("Quel symbole crée un commentaire ?", ["//", "#", "/*", "--"], 1, "En Python, # introduit un commentaire."),
        q("Quel type représente un nombre entier ?", ["str", "float", "int", "bool"], 2, "int représente un nombre entier."),
        q("Comment déclarer une liste en Python ?", ["{1, 2, 3}", "(1, 2, 3)", "[1, 2, 3]", "<1, 2, 3>"], 2, "Les crochets [] créent une liste."),
        q("Quelle instruction répète un bloc de code ?", ["if", "for", "print", "import"], 1, "La boucle for parcourt une séquence.")
    ],

    4: [
        q("Quelle partie d'une application s'exécute dans le navigateur ?", ["Le back-end", "Le front-end", "La base de données", "Le serveur DNS"], 1, "Le front-end est le code exécuté côté navigateur."),
        q("Quelle méthode HTTP sert à récupérer une ressource ?", ["POST", "DELETE", "GET", "PUT"], 2, "GET demande une ressource sans la modifier."),
        q("Quel environnement exécute JavaScript côté serveur ?", ["Node.js", "Bootstrap", "Sass", "Figma"], 0, "Node.js permet d'exécuter JavaScript hors du navigateur."),
        q("Quelle base de données utilise des tables et le langage SQL ?", ["Un cache navigateur", "Une base relationnelle", "Un fichier image", "Un tableur CSS"], 1, "Une base relationnelle organise les données en tables."),
        q("Pourquoi hacher un mot de passe ?", ["Pour le raccourcir", "Pour ne pas le stocker en clair", "Pour l'envoyer par email", "Pour l'afficher"], 1, "Le hachage évite de conserver le mot de passe lisible.")
    ],

    5: [
        q("Que signifie SEO ?", ["Search Engine Optimization", "Social Email Option", "Site Evaluation Online", "Secure Engine Output"], 0, "SEO désigne l'optimisation pour les moteurs de recherche."),
        q("Quel indicateur mesure le pourcentage de visiteurs qui font l'action souhaitée ?", ["Taux de rebond", "Portée", "Taux de conversion", "Impressions"], 2, "Le taux de conversion mesure les actions réalisées."),
        q("Qu'est-ce qu'une persona ?", ["Un budget publicitaire", "Un profil type de client", "Un logo", "Un concurrent"], 1, "Une persona représente un client type."),
        q("Quel canal envoie des messages à une liste d'abonnés ?", ["L'e-mailing", "L'affichage", "La radio", "Le parrainage"], 0, "L'e-mailing cible des abonnés par courriel."),
        q("Quel contenu attire du trafic de façon durable ?", ["Des pop-ups", "Des articles utiles et bien référencés", "Des messages répétitifs", "Des images sans texte"], 1, "Un contenu utile et référencé attire des visiteurs dans la durée.")
    ],

    6: [
        q("Quel outil visualise le planning d'un projet dans le temps ?", ["Matrice SWOT", "Organigramme", "Diagramme de Gantt", "Camembert"], 2, "Le diagramme de Gantt représente les tâches sur un calendrier."),
        q("À quoi sert la gestion des risques ?", ["À identifier et anticiper les problèmes", "À supprimer des tâches", "À augmenter le budget", "À changer l'équipe"], 0, "Elle prévoit les problèmes avant qu'ils surviennent."),
        q("Dans Scrum, comment s'appelle une courte période de travail ?", ["Backlog", "Sprint", "Epic", "Release"], 1, "Un sprint dure généralement une à quatre semaines."),
        q("Que définit le périmètre d'un projet ?", ["Seulement la date de fin", "Le logo du projet", "Ce qui est inclus et exclu", "Le nom de l'équipe"], 2, "Le périmètre précise ce que le projet doit livrer."),
        q("Qui est responsable global du projet ?", ["Le chef de projet", "Le comptable", "Le stagiaire", "Le fournisseur"], 0, "Le chef de projet pilote l'ensemble du projet.")
    ],

    7: [
        q("Le Business Model Canvas sert à :", ["Calculer les impôts", "Décrire le modèle économique", "Recruter des salariés", "Déposer un brevet"], 1, "Il résume comment l'entreprise crée et capte de la valeur."),
        q("Que permet une étude de marché ?", ["Analyser la demande et la concurrence", "Fixer le salaire du dirigeant", "Créer un logo", "Choisir un bureau"], 0, "Elle vérifie qu'il existe un marché pour l'offre."),
        q("Que représente le seuil de rentabilité ?", ["Le chiffre d'affaires maximal", "Le niveau de ventes où l'entreprise ne perd plus d'argent", "Le capital de départ", "Le prix des concurrents"], 1, "Au-dessus de ce seuil, l'entreprise réalise un bénéfice."),
        q("Qu'est-ce qu'un business angel ?", ["Un client fidèle", "Un comptable", "Un investisseur individuel dans une jeune entreprise", "Un concurrent"], 2, "Il finance des start-ups en échange de parts."),
        q("MVP signifie :", ["Produit minimum viable", "Marketing visuel premium", "Meilleur vendeur de l'année", "Modèle de vente permanent"], 0, "Un MVP teste une idée avec le minimum de fonctionnalités.")
    ],

    8: [
        q("Que représente l'actif d'un bilan ?", ["Ce que l'entreprise possède", "Ce qu'elle doit", "Ses impôts", "Ses salaires"], 0, "L'actif regroupe les biens et créances de l'entreprise."),
        q("Le total de l'actif est égal à :", ["Charges - produits", "Capitaux propres + dettes", "Seulement les stocks", "Le chiffre d'affaires"], 1, "Un bilan est équilibré : actif = passif."),
        q("Que contient le compte de résultat ?", ["Les brevets", "Les salariés", "Les charges et les produits", "Les emprunts uniquement"], 2, "Il compare charges et produits pour trouver le résultat."),
        q("Quel principe régit une écriture comptable ?", ["La partie double : débit = crédit", "Le hasard", "La moyenne", "L'arrondi"], 0, "Chaque opération est enregistrée au débit et au crédit."),
        q("L'amortissement constate :", ["Un gain exceptionnel", "Un remboursement de dette", "La perte de valeur d'un bien dans le temps", "Une vente"], 2, "Il répartit le coût d'un bien sur sa durée d'utilisation.")
    ],

    9: [
        q("Quel modèle de couleur est utilisé par les écrans ?", ["CMJN", "RVB", "Pantone", "Niveaux de gris"], 1, "Les écrans mélangent rouge, vert et bleu."),
        q("Une police avec empattements est dite :", ["Serif", "Sans serif", "Monospace", "Script"], 0, "Les empattements sont les petits traits aux extrémités des lettres."),
        q("À quoi sert la hiérarchie visuelle ?", ["À réduire le contraste", "À cacher le texte", "À guider l'œil vers l'essentiel", "À ajouter des effets"], 2, "Tailles et contrastes indiquent l'ordre de lecture."),
        q("Quel format d'image est vectoriel ?", ["SVG", "JPEG", "PNG", "GIF"], 0, "Le SVG reste net à toutes les tailles."),
        q("Quel modèle de couleur est utilisé pour l'impression ?", ["RVB", "HEX", "CMJN", "HSL"], 2, "L'impression combine cyan, magenta, jaune et noir.")
    ],

    10: [
        q("UX signifie :", ["User Experience", "Universal Extension", "Unique Exchange", "User Export"], 0, "UX désigne l'expérience utilisateur."),
        q("Qu'est-ce qu'un wireframe ?", ["Un logo final", "Une base de données", "Une maquette schématique sans design final", "Un langage de programmation"], 2, "Il montre la structure d'un écran avant le design."),
        q("Un test d'utilisabilité consiste à :", ["Observer de vrais utilisateurs utiliser le produit", "Corriger l'orthographe", "Compter les lignes de code", "Choisir les couleurs"], 0, "Il révèle les difficultés rencontrées par les utilisateurs."),
        q("Qu'est-ce qu'une persona ?", ["Un testeur payé", "Un profil fictif représentant un groupe d'utilisateurs", "Un développeur", "Un client réel"], 1, "Elle aide à concevoir pour des besoins précis."),
        q("Un bon contraste texte/fond améliore :", ["Le poids de la page", "La vitesse du serveur", "La lisibilité et l'accessibilité", "Le référencement uniquement"], 2, "Un contraste suffisant facilite la lecture pour tous.")
    ],

    11: [
        q("Quelle formule d'ouverture convient pour un e-mail formel ?", ["Hey buddy,", "Dear Mr Smith,", "Yo Smith,", "What's up,"], 1, "« Dear Mr Smith, » est une formule professionnelle."),
        q("Quelle phrase demande poliment de répéter ?", ["Could you repeat that, please?", "Say it again.", "I am agree.", "Speak better."], 0, "C'est la formulation polie et correcte."),
        q("Quelle phrase est correcte ?", ["I look forward to hear from you.", "I look forward to hearing from you.", "I look forward hear from you.", "I looking forward to hearing you."], 1, "Après « look forward to », on utilise la forme en -ing."),
        q("« Deadline » signifie :", ["Réunion", "Salaire", "Date limite", "Contrat"], 2, "Une deadline est la date limite d'une tâche."),
        q("« Meeting agenda » signifie :", ["Compte rendu", "Ordre du jour", "Invitation", "Salle de réunion"], 1, "L'agenda liste les sujets à traiter pendant la réunion.")
    ],

    12: [
        q("Quel mot marque l'opposition entre deux idées ?", ["car", "mais", "donc", "et"], 1, "« Mais » exprime une opposition."),
        q("Quel registre convient à un courriel adressé à un client ?", ["Familier", "Argotique", "Courant ou soutenu", "Abrégé SMS"], 2, "Un ton poli et clair est attendu en contexte professionnel."),
        q("Quelle formule termine un courrier formel ?", ["Cordialement,", "Salut !", "À+", "Bisous"], 0, "« Cordialement, » est une formule de politesse courante."),
        q("À quoi sert un argument ?", ["À décorer le texte", "À appuyer une idée", "À allonger la conclusion", "À corriger une faute"], 1, "Il justifie une idée pour convaincre."),
        q("Quel temps exprime une action passée terminée ?", ["Le futur simple", "Le présent", "Le passé composé", "Le conditionnel"], 2, "Le passé composé exprime une action achevée.")
    ]
};
