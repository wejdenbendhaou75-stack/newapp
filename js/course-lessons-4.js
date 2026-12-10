// COURS DÉTAILLÉS — partie 4 : UI/UX Design, Anglais professionnel, Français communication

// ---------- 10. UI/UX DESIGN ----------
courseLessons[10] = {
cheat: "UX = expérience globale, UI = interface visible. Démarche : comprendre → définir → concevoir → prototyper → tester → itérer. 5 utilisateurs révèlent environ 80 % des problèmes majeurs. Cible tactile ≥ 44 px, contraste ≥ 4,5 : 1.",
chapters: [

C("Distinguez UX et UI, et découvrez la démarche de conception.", [
 ["UX et UI : deux notions complémentaires", "L'UX (User Experience) concerne tout ce que vit l'utilisateur : efficacité, facilité, plaisir, confiance. L'UI (User Interface) concerne l'aspect visible : couleurs, typographie, boutons, icônes. Une belle interface (UI) peut offrir une mauvaise expérience (UX) si l'utilisateur ne trouve pas ce qu'il cherche. Les deux se conçoivent ensemble.", "Beau bouton introuvable = bonne UI, mauvaise UX"],
 ["La démarche centrée utilisateur", "On conçoit pour de vrais utilisateurs en suivant un cycle : comprendre (recherche), définir (problèmes, besoins), imaginer (idées, croquis), prototyper, tester puis itérer. Chaque étape alimente la suivante, et on revient en arrière quand les tests le montrent. Le design est une hypothèse qu'on vérifie, pas une opinion.", "Comprendre → Définir → Imaginer → Prototyper → Tester → (recommencer)"],
 ["Les heuristiques de Nielsen", "Jakob Nielsen a formulé dix règles d'évaluation, par exemple : visibilité de l'état du système (indiquer ce qui se passe), correspondance avec le monde réel (utiliser le langage de l'utilisateur), contrôle et liberté (permettre d'annuler), cohérence, prévention des erreurs, reconnaissance plutôt que rappel. Elles servent de grille pour auditer une interface.", "Heuristique « visibilité de l'état » : afficher « Enregistré ✓ » après une action."]
], ["UX = expérience globale ; UI = apparence et éléments d'interaction.", "Démarche itérative : tester, corriger, recommencer.", "Les heuristiques de Nielsen aident à auditer."], [
 ["Une page très belle mais où l'on ne trouve pas le bouton d'achat : problème d'UX ou d'UI ?", "D'UX (et partiellement d'UI) : la beauté ne compense pas la difficulté d'usage."],
 ["Quelle heuristique justifie un message « Chargement… » ?", "La visibilité de l'état du système."],
 ["Pourquoi dit-on que le design est itératif ?", "Parce qu'on teste, on apprend, on corrige et on recommence plusieurs fois."]
]),

C("Comprenez vos utilisateurs avant de dessiner quoi que ce soit.", [
 ["Entretiens et observations", "Un entretien utilisateur utilise des questions ouvertes (« Racontez-moi la dernière fois que... ») pour comprendre habitudes, motivations et frustrations, sans orienter les réponses. L'observation montre ce que les gens font réellement, souvent différent de ce qu'ils disent. On enregistre (avec accord), on note les citations marquantes et on cherche des motifs récurrents.", "Question fermée : « Aimez-vous cette appli ? »\nQuestion ouverte : « Comment avez-vous appris cette semaine ? »"],
 ["Personas et parcours", "Un persona est un profil fictif construit à partir de vraies données : nom, âge, objectifs, frustrations, contexte d'usage. Il aide l'équipe à décider du point de vue de l'utilisateur. Le parcours (user journey) décrit les étapes qu'il suit pour atteindre un objectif, avec ses actions, ses pensées et ses émotions : on y repère les points de friction à corriger en priorité.", "Persona : Sami, 21 ans, apprend sur mobile entre deux cours.\nFriction : inscription trop longue."],
 ["Synthétiser les besoins", "Après la collecte, on regroupe les observations (tri par similarité) pour formuler des problèmes clairs : « Comment permettre à Sami de reprendre un cours en 10 secondes ? ». Une bonne formulation décrit l'utilisateur, son besoin et la raison, sans imposer de solution. On priorise ensuite selon l'impact et la faisabilité.", "Utilisateur + besoin + raison → problème à résoudre"]
], ["Questions ouvertes, sans orienter.", "Persona = profil fictif basé sur du réel.", "Formuler le problème sans imposer la solution."], [
 ["Transformez en question ouverte : « Utilisez-vous souvent votre téléphone pour apprendre ? »", "« Comment utilisez-vous votre téléphone pour apprendre ? »"],
 ["À quoi sert un parcours utilisateur ?", "À repérer les étapes, émotions et points de friction qu'il rencontre pour atteindre son objectif."],
 ["Pourquoi observer plutôt que seulement interroger ?", "Parce que les gens ne décrivent pas toujours exactement ce qu'ils font."]
]),

C("Structurez l'interface avec des wireframes et une architecture claire.", [
 ["Architecture de l'information", "Avant de dessiner, on organise le contenu : quelles pages, quelles catégories, quels libellés, dans quelle hiérarchie. Un tri par cartes avec de vrais utilisateurs révèle comment ils regroupent naturellement les informations. Un menu de 5 à 7 entrées maximum, aux noms clairs, facilite la navigation.", "Accueil · Formations · Quiz · Mon apprentissage · Profil"],
 ["Les wireframes", "Un wireframe est une maquette volontairement simple (noir et blanc, rectangles, texte factice) qui représente la structure d'un écran : emplacement des blocs, hiérarchie, actions possibles. Sans couleurs ni images, on discute de la fonction avant de la forme. On commence au crayon : c'est rapide et facile à jeter.", "[ En-tête : logo | menu | profil ]\n[ Titre + recherche ]\n[ Carte ][ Carte ][ Carte ]"],
 ["Parcours et priorités d'écran", "Pour chaque écran, on définit l'action principale (une seule) et on la rend évidente. On dessine ensuite les écrans clés du parcours : découverte, inscription, utilisation, résultat. On vérifie que l'utilisateur peut atteindre son objectif en peu d'étapes, sans impasse, avec un moyen de revenir en arrière.", "Objectif : s'inscrire à un cours en 3 clics maximum"]
], ["Menu court et libellés clairs.", "Wireframe = structure, pas esthétique.", "Un écran, une action principale."], [
 ["Pourquoi un wireframe est-il en noir et blanc ?", "Pour se concentrer sur la structure et la fonction sans être distrait par les couleurs et le style."],
 ["Combien d'entrées de menu viser environ ?", "Entre 5 et 7."],
 ["Donnez l'action principale de la page d'un cours.", "Par exemple « S'inscrire à la formation »."]
]),

C("Donnez à l'interface une identité visuelle cohérente.", [
 ["Les composants d'une interface", "Une interface se construit à partir de composants réutilisables : boutons, champs de formulaire, cartes, menus, alertes. Chaque composant a des états : normal, survol, focus, actif, désactivé, erreur. Définir ces états à l'avance évite les incohérences et accélère le développement.", "Bouton : normal · survol · focus · désactivé"],
 ["Système de design", "Un système de design rassemble les règles : couleurs (primaire, secondaire, états), typographies et échelle de tailles, grille d'espacement (multiples de 8 px), rayons, ombres, bibliothèque de composants. Avec lui, une équipe produit des écrans cohérents rapidement et modifie un style partout en un seul endroit.", "Espacements : 8 · 16 · 24 · 32 · 48 px\nRayon : 12 px · Ombre douce"],
 ["Lisibilité et accessibilité", "Une cible tactile mesure au moins 44 × 44 px. Le contraste texte/fond atteint au moins 4,5 : 1. L'interface reste utilisable au clavier avec un focus visible, et au zoom à 200 %. Les icônes sont accompagnées d'un libellé quand leur sens n'est pas évident, et les messages d'erreur expliquent comment corriger.", "Erreur utile : « Mot de passe : 6 caractères minimum »\nErreur inutile : « Champ invalide »"]
], ["Définir tous les états d'un composant.", "Un système de design garantit la cohérence.", "44 px, contraste 4,5 : 1, clavier, messages d'erreur utiles."], [
 ["Citez trois états d'un bouton.", "Par exemple normal, survol et désactivé (ou focus)."],
 ["Pourquoi utiliser des multiples de 8 px pour les espacements ?", "Pour obtenir un rythme visuel régulier et simplifier les décisions de mise en page."],
 ["Réécrivez le message « Erreur » pour qu'il soit utile.", "Par exemple : « L'adresse e-mail n'est pas valide. Vérifiez qu'elle contient @. »"]
]),

C("Simulez le produit avant de le développer.", [
 ["Du wireframe au prototype", "Un prototype relie les écrans pour simuler la navigation : on clique et on voit la suite. Il peut être de basse fidélité (croquis, wireframes cliquables) pour tester la structure, ou de haute fidélité (design final animé) pour tester l'expérience complète. On choisit la fidélité selon la question à valider.", "Basse fidélité : tester le parcours\nHaute fidélité : tester l'apparence et les interactions"],
 ["Interactions et micro-interactions", "Les interactions décrivent la réponse de l'interface aux actions : survol, clic, glissement, chargement. Les micro-interactions sont de petits retours qui rassurent : un bouton qui change d'état, une coche animée après validation. Elles durent entre 150 et 400 ms, restent discrètes et ne ralentissent jamais l'action. Respectez le choix des utilisateurs qui réduisent les animations.", "Clic sur « Valider » → bouton « Enregistré ✓ » pendant 2 s"],
 ["Préparer le passage au développement", "Pour transmettre le design aux développeurs, on livre des écrans nommés, un système de composants, les mesures et couleurs, les états et les comportements décrits. Une bonne communication évite les allers-retours : on explique aussi les cas particuliers (écran vide, erreur, chargement, long texte)."]
], ["Choisir la fidélité du prototype selon l'objectif.", "Micro-interactions courtes, utiles, désactivables.", "Documenter les états : vide, chargement, erreur."], [
 ["Quand utiliser un prototype basse fidélité ?", "Pour valider rapidement la structure et le parcours avant d'investir dans le design détaillé."],
 ["Citez un exemple de micro-interaction utile.", "Une coche animée qui confirme l'enregistrement d'un formulaire."],
 ["Quels états d'écran faut-il prévoir en plus de l'état normal ?", "Vide, chargement et erreur."]
]),

C("Évaluez votre conception avec de vrais utilisateurs et améliorez-la.", [
 ["Préparer un test d'utilisabilité", "On définit des objectifs de test, on recrute des participants proches de la cible (cinq suffisent pour repérer la majorité des problèmes majeurs) et on rédige des scénarios de tâches réalistes sans donner la solution : « Vous voulez reprendre votre cours JavaScript : montrez-moi comment vous feriez ». On prépare un lieu calme et l'accord de l'utilisateur.", "Tâche : trouver et démarrer un cours de niveau débutant"],
 ["Mener et observer la séance", "Pendant la séance, on laisse l'utilisateur agir seul et penser à voix haute. On observe sans aider, sans justifier le design, et on note les hésitations, erreurs et paroles. On mesure le taux de réussite, le temps de la tâche et la satisfaction. Remerciez toujours : l'utilisateur teste le produit, pas lui-même.", "Mesures : réussite (oui/non) · temps · nombre d'erreurs · note de 1 à 5"],
 ["Analyser et itérer", "Après les séances, on regroupe les problèmes, on les classe par gravité (bloquant, important, mineur) et fréquence, puis on propose des solutions. On corrige d'abord les problèmes bloquants qui touchent plusieurs utilisateurs, on met à jour le prototype et on retest. Documentez les résultats pour que toute l'équipe en tire des leçons."]
], ["Scénarios réalistes, sans donner la solution.", "Observer sans aider, mesurer réussite, temps, erreurs.", "Prioriser par gravité et fréquence, puis retester."], [
 ["Combien d'utilisateurs peuvent déjà révéler l'essentiel des problèmes ?", "Environ cinq."],
 ["Pourquoi ne pas aider l'utilisateur pendant le test ?", "Pour observer les vraies difficultés qu'il rencontrerait seul."],
 ["Quel problème corriger en premier ?", "Celui qui est bloquant et qui touche plusieurs utilisateurs."]
])
]};


// ---------- 11. ANGLAIS PROFESSIONNEL ----------
courseLessons[11] = {
cheat: "Formal email: Dear Mr/Ms …, Kind regards. Polite requests: Could you…? Would you mind…? Meetings: agenda, minutes, action points. Use linking words (however, therefore, in addition). Past simple for experience, present perfect for results.",
chapters: [

C("Présentez-vous avec assurance en anglais dans un contexte professionnel.", [
 ["Se présenter", "Une bonne présentation professionnelle donne son nom, son poste ou ses études, son entreprise ou établissement et un détail intéressant. On reste concis (20 à 30 secondes) et clair. En anglais, on utilise le présent simple pour décrire son identité et ses habitudes, et le présent continu pour les actions en cours.", "Hello, my name is Amel Ben Ali. I'm a software engineering student at Polytechnique Sousse. I'm currently working on a web project."],
 ["Saluer et prendre congé", "Formel : « Good morning/afternoon », « How do you do? », « It's a pleasure to meet you », « Thank you for your time ». Moins formel : « Hi », « Nice to meet you », « See you soon ». Après une première rencontre, on échange sa carte ou ses coordonnées. Le choix du registre dépend de la personne et du contexte.", "Formal : It's a pleasure to meet you, Mr Smith.\nInformal : Nice to meet you, John."],
 ["Parler de son parcours et de ses objectifs", "Pour parler de son parcours, on utilise le prétérit (past simple) avec des repères : « I graduated in 2024 », « I worked as an intern for six months ». Pour les objectifs : « I'd like to », « I'm interested in », « My goal is to ». Quelques verbes d'action rendent le discours dynamique : develop, manage, create, improve.", "I developed a quiz application. I'm interested in working in web development."]
], ["Présentation : nom, rôle, entreprise, détail utile.", "Adapter le registre (formal / informal).", "Past simple pour le parcours, I'd like to pour les objectifs."], [
 ["Présentez-vous en trois phrases (nom, études, objectif).", "Exemple : « I'm Sara Trabelsi. I study computer science at Polytechnique Sousse. My goal is to become a web developer. »"],
 ["Quelle formule est la plus formelle : « Hi » ou « Good morning » ?", "« Good morning »."],
 ["Traduisez : « J'ai créé un site web pendant mon stage. »", "« I created a website during my internship. »"]
]),

C("Rédigez des e-mails professionnels clairs et polis.", [
 ["Structure d'un e-mail", "Un e-mail professionnel comprend : un objet clair (Subject: Meeting request), une salutation (Dear Mr Smith,), une phrase d'ouverture qui donne le but (I am writing to…), un corps en courts paragraphes, une demande ou action explicite, une formule de politesse (Kind regards, / Best regards,) et votre signature. Relisez toujours avant d'envoyer.", "Subject: Request for a meeting\n\nDear Ms Brown,\nI am writing to ask if we could meet next week to discuss the project.\nKind regards,\nAmel Ben Ali"],
 ["Formules utiles", "Pour demander : « Could you please send me… ? », « I would appreciate it if… ». Pour joindre un fichier : « Please find attached… ». Pour remercier : « Thank you for your prompt reply ». Pour s'excuser : « I apologise for the delay ». Pour conclure : « I look forward to hearing from you » (suivi de -ing).", "Please find attached the report.\nI look forward to hearing from you."],
 ["Registre et erreurs fréquentes", "Évitez les contractions (don't, I'm) dans les e-mails très formels, l'argot et les points d'exclamation multiples. Attention aux faux amis : « actually » signifie en fait, pas actuellement (currently) ; « eventually » signifie finalement, pas éventuellement (possibly). Utilisez « Dear Sir or Madam » seulement si vous ne connaissez pas le destinataire.", "Faux ami : I currently work here (et non « actually »)."]
], ["Objet précis + but dès la première phrase.", "Please find attached… / I look forward to hearing from you.", "Attention aux faux amis (actually, eventually)."], [
 ["Complétez : « I look forward to ___ (hear) from you. »", "hearing : après « look forward to », on utilise la forme en -ing."],
 ["Rédigez l'objet d'un e-mail pour demander un rendez-vous.", "Subject: Request for a meeting."],
 ["Que signifie « actually » ?", "En fait / en réalité (et non actuellement)."]
]),

C("Participez activement à une réunion.", [
 ["Vocabulaire de réunion", "Une réunion suit un agenda (ordre du jour), dirigé par un chairperson. On y prend des minutes (compte rendu) et on décide des action points (actions à mener), avec une deadline (date limite). Verbes utiles : to schedule, to postpone, to cancel, to attend, to raise an issue, to follow up.", "Agenda · minutes · action points · deadline · to postpone"],
 ["Donner son avis et réagir", "Pour donner son avis : « In my opinion… », « I think that… », « From my point of view… ». Pour approuver : « I agree », « That's a good point ». Pour nuancer ou être en désaccord poliment : « I see what you mean, but… », « I'm afraid I don't agree because… ». Pour demander de répéter : « Could you repeat that, please? ».", "I see your point, but I would suggest a different approach."],
 ["Prendre la parole et conclure", "Pour intervenir : « May I add something? », « Could I just say… ». Pour reformuler : « So, if I understand correctly… ». Pour conclure : « To sum up… », « Let's summarise the action points ». Après la réunion, on envoie un résumé écrit qui précise qui fait quoi et pour quand.", "To sum up, Amel will send the report by Friday."]
], ["Agenda, minutes, action points, deadline.", "Désaccord poli : I see your point, but…", "Conclure en résumant : To sum up…"], [
 ["Traduisez « ordre du jour » et « compte rendu ».", "Agenda et minutes."],
 ["Exprimez poliment un désaccord.", "Par exemple : « I see what you mean, but I'm afraid I don't agree. »"],
 ["Quelle expression introduit un résumé ?", "« To sum up » ou « Let's summarise »."]
]),

C("Gérez une conversation téléphonique professionnelle.", [
 ["Passer et recevoir un appel", "Pour répondre : « Good morning, Tech Sousse, Amel speaking. How can I help you? ». Pour appeler : « Hello, this is Sara Trabelsi from Polytechnique. I'm calling about… ». Pour demander quelqu'un : « Could I speak to Mr Ali, please? ». Pour mettre en attente : « Could you hold the line, please? ».", "Hello, this is Sara Trabelsi. I'm calling about the internship offer."],
 ["Clarifier et épeler", "Le téléphone supprime les gestes et les indices visuels, donc on confirme les informations importantes : « Could you spell that, please? », « Did you say 15 or 50? », « Let me repeat that to make sure ». Pour épeler, on utilise l'alphabet phonétique (A for Alpha, B for Bravo…). On parle lentement et on articule.", "A as in Alpha, M as in Mike, E as in Echo, L as in Lima"],
 ["Laisser un message", "Un bon message donne : qui appelle, la société, la raison, le numéro de téléphone (répété lentement) et le moment où l'on est joignable. « Could you ask him to call me back on 71 000 000? ». On termine poliment : « Thank you, goodbye ».", "Please ask Mr Ali to call me back on 71 000 000 after 2 pm."]
], ["Se présenter + donner le motif de l'appel.", "Confirmer les chiffres et épeler les noms.", "Message : nom, société, raison, numéro."], [
 ["Comment demande-t-on poliment à parler à quelqu'un ?", "« Could I speak to …, please? »"],
 ["Comment demander à quelqu'un d'épeler son nom ?", "« Could you spell that, please? »"],
 ["Que doit contenir un message laissé sur un répondeur ?", "Votre nom, votre société, la raison de l'appel, votre numéro et quand vous rappeler."]
]),

C("Réalisez une présentation orale structurée.", [
 ["Structurer sa présentation", "Une bonne présentation suit un plan : introduction (se présenter, annoncer le sujet et le plan), développement (2 à 3 idées clés illustrées) et conclusion (résumer et ouvrir aux questions). Les mots de transition guident l'auditoire : first, then, next, finally, in conclusion.", "Today I'm going to talk about three points. First… Then… Finally…"],
 ["Supports visuels et chiffres", "Une diapositive = une idée, peu de texte, des visuels clairs. On commente les graphiques : « As you can see, sales increased by 15% », « This chart shows… ». On prononce les nombres avec soin : 15 (fifteen) / 50 (fifty), 2026 (twenty twenty-six) et les pourcentages (twenty per cent).", "This graph shows a 20% increase in registrations."],
 ["Gérer les questions et le trac", "Pour répondre : « That's a good question », « Let me think about that ». Si vous ne savez pas : « I don't have that information now, but I'll find out and get back to you ». Pour gérer le stress : s'entraîner à voix haute, respirer, ralentir, regarder l'auditoire. Terminez toujours par « Thank you for your attention ».", "Thank you for your attention. Do you have any questions?"]
], ["Introduction, développement, conclusion.", "Une diapositive = une idée.", "Prévoir et accueillir les questions avec calme."], [
 ["Citez trois mots de transition en anglais.", "Par exemple first, then, finally."],
 ["Que dire quand on ne connaît pas la réponse à une question ?", "« I don't have that information now, but I'll find out and get back to you. »"],
 ["Comment dit-on « 15 % » à l'oral ?", "« Fifteen per cent »."]
]),

C("Négociez et convainquez avec un vocabulaire adapté.", [
 ["Faire des offres et des propositions", "On formule une offre avec les verbes modaux et le conditionnel : « We could offer you a discount », « Would you consider a six-month contract? », « We would be able to deliver by Friday ». Le premier conditionnel exprime une condition réaliste : « If you order 100 units, we will give you 10% off ».", "If you sign today, we will deliver within a week."],
 ["Accepter, refuser, négocier", "Accepter : « That sounds reasonable », « We have a deal ». Refuser poliment : « I'm afraid we can't accept that », « That's a bit higher than we expected ». Négocier : « Could we meet halfway? », « What if we adjusted the delivery date? ». On reste respectueux, factuel et on cherche un accord gagnant-gagnant.", "Could we meet halfway at 450 dinars?"],
 ["Conclure un accord", "Pour conclure : on résume les points convenus (« So, we agreed on… »), on précise les prochaines étapes et on confirme par écrit. Le vocabulaire utile : contract, terms and conditions, price, payment terms, delivery date, to sign, to confirm.", "So we agreed on 450 dinars, payment within 30 days, delivery on 15 May."]
], ["Conditionnel pour proposer, first conditional pour conditionner.", "Refuser sans heurter : I'm afraid…", "Résumer l'accord et le confirmer par écrit."], [
 ["Complétez : « If you ___ (order) today, we ___ (deliver) tomorrow. »", "order / will deliver (first conditional)."],
 ["Proposez un compromis en anglais.", "« Could we meet halfway? »"],
 ["Traduisez « conditions générales » et « date de livraison ».", "Terms and conditions ; delivery date."]
]),

C("Rédigez des rapports et des documents professionnels.", [
 ["Structure d'un rapport", "Un rapport court comprend : Introduction (objectif et contexte), Findings (résultats, avec chiffres), Conclusion et Recommendations (actions proposées). Le ton est neutre et factuel, à la voix passive quand l'auteur de l'action importe peu : « The survey was conducted in March ».", "Introduction · Findings · Conclusion · Recommendations"],
 ["Décrire des chiffres et des tendances", "Pour décrire une évolution : « sales rose/increased by 10% », « costs fell/decreased », « remained stable ». Adverbes : slightly, sharply, steadily. Comparaisons : « higher than », « twice as many as ». Utilisez le present perfect pour un résultat qui concerne le présent : « Registrations have increased since January ».", "Registrations rose sharply in March and then remained stable."],
 ["Connecteurs et relecture", "Les connecteurs structurent l'argumentation : however (cependant), therefore (par conséquent), in addition (de plus), although (bien que), as a result (en conséquence). Relisez pour vérifier l'orthographe, la ponctuation, l'accord sujet-verbe et la cohérence du temps. Une phrase courte vaut mieux qu'une phrase confuse.", "Sales increased; however, costs rose too, therefore profit stayed stable."]
], ["Introduction, résultats, conclusion, recommandations.", "Verbes de variation : rise, increase, fall, decrease, remain stable.", "Connecteurs : however, therefore, in addition."], [
 ["Traduisez « Les ventes ont augmenté de 10 %. »", "« Sales increased by 10%. »"],
 ["Choisissez le bon connecteur : « Costs rose; ___, profits stayed stable. » (however / in addition)", "However (idée d'opposition)."],
 ["Pourquoi utilise-t-on souvent la voix passive dans un rapport ?", "Parce que l'action importe plus que son auteur et que le ton reste neutre et factuel."]
]),

C("Réussissez un entretien d'embauche en anglais.", [
 ["Préparer l'entretien", "On se renseigne sur l'entreprise (activité, valeurs, actualités), on relit l'offre et on prépare des exemples concrets de ses réalisations. On répète à voix haute les questions classiques : « Tell me about yourself », « Why do you want this job? », « What are your strengths and weaknesses? ». Une tenue soignée et de la ponctualité comptent autant que les réponses.", "Prepare 3 examples: a project, a challenge, a teamwork situation."],
 ["Répondre avec la méthode STAR", "La méthode STAR structure une réponse : Situation (le contexte), Task (votre mission), Action (ce que vous avez fait) et Result (le résultat). On emploie le prétérit pour raconter. Cette méthode donne des réponses précises et crédibles au lieu de généralités.", "Situation: In my final-year project, our team had a tight deadline. Task: I was responsible for the quiz module. Action: I planned the work in sprints. Result: We delivered on time."],
 ["Poser des questions et conclure", "À la fin, posez deux questions pertinentes : « What does a typical day look like in this role? », « What are the opportunities for training? ». Concluez par un remerciement : « Thank you for your time. I'm very interested in the position ». Envoyez ensuite un e-mail de remerciement dans les 24 heures.", "Thank you for the interview. I look forward to hearing from you."]
], ["Se renseigner, préparer des exemples, s'entraîner.", "STAR : Situation, Task, Action, Result.", "Poser des questions et remercier."], [
 ["Que signifie le sigle STAR ?", "Situation, Task, Action, Result."],
 ["Proposez une question à poser au recruteur.", "« What does a typical day look like in this role? »"],
 ["Mettez au passé : « I manage a team of three students. »", "« I managed a team of three students. »"]
])
]};


// ---------- 12. FRANÇAIS COMMUNICATION ----------
courseLessons[12] = {
cheat: "Communiquer = émetteur, message, récepteur, canal, contexte. Adapter le registre. Structurer : introduction, développement, conclusion. Argumenter : thèse, arguments, exemples, connecteurs. Courriel : objet précis, formule d'appel et de politesse.",
chapters: [

C("Comprenez les mécanismes de la communication orale et améliorez votre prise de parole.", [
 ["Le schéma de la communication", "Communiquer, c'est transmettre un message : un émetteur le formule, un récepteur le reçoit par un canal (voix, écrit, image) dans un contexte précis. Des obstacles (bruit, vocabulaire inadapté, émotions, préjugés) peuvent déformer le message. Pour vérifier la compréhension, on reformule et on demande un retour.", "Émetteur → message → canal → récepteur (+ retour)"],
 ["La voix et le non-verbal", "À l'oral, le sens passe par les mots mais aussi par la voix (volume, débit, intonation, pauses) et le corps (posture, regard, gestes, sourire). Parlez à un rythme modéré, articulez, marquez des pauses après les idées importantes, regardez votre interlocuteur et gardez une posture ouverte. Le non-verbal doit être cohérent avec le discours.", "Débit : ~150 mots par minute · pauses · regard · gestes ouverts"],
 ["Structurer une intervention orale", "Une intervention efficace : une accroche (question, chiffre, anecdote), l'annonce du plan, le développement en deux ou trois idées appuyées par des exemples, puis une conclusion qui résume et ouvre. On prépare des mots-clés plutôt qu'un texte à lire, et on s'entraîne à voix haute en chronométrant.", "Accroche → plan → idée 1 → idée 2 → conclusion → questions"]
], ["Communication = émetteur, message, canal, récepteur, retour.", "Voix et corps portent aussi le message.", "Accroche, plan, développement, conclusion."], [
 ["Citez deux obstacles à la communication.", "Par exemple le bruit et un vocabulaire inadapté au récepteur."],
 ["Comment vérifier que son message a été compris ?", "En reformulant et en demandant un retour au récepteur."],
 ["Préparez une accroche pour parler du sommeil des étudiants.", "Exemple : « Combien d'heures avez-vous dormi cette nuit ? »"]
]),

C("Rédigez des messages clairs, adaptés et efficaces.", [
 ["Choisir le registre", "Le registre de langue (familier, courant, soutenu) dépend du destinataire et de la situation. À un camarade : registre familier ou courant. À un client, un professeur ou un employeur : registre courant à soutenu, avec vouvoiement. Évitez abréviations de SMS, argot et familiarités dans un écrit professionnel.", "Familier : « Salut, tu peux m'envoyer le truc ? »\nSoutenu : « Bonjour Madame, pourriez-vous m'envoyer le document ? »"],
 ["Le courriel professionnel", "Un courriel comprend : un objet précis (« Demande de rendez-vous – projet SkillAcademy »), une formule d'appel (Bonjour Madame Ben Ali,), une introduction qui donne le but, un corps court, une demande claire avec échéance, une formule de politesse (Cordialement,) et une signature. Relisez l'orthographe et le ton avant l'envoi.", "Objet : Demande de rendez-vous\nBonjour Madame Ben Ali,\nJe souhaiterais vous rencontrer la semaine prochaine…\nCordialement,\nAmel"],
 ["Clarté, concision et correction", "Une idée par phrase, des phrases courtes (15 à 20 mots), des verbes d'action, des mots précis. Supprimez les répétitions et les formules vides. Vérifiez les accords (sujet-verbe, participes), les homophones fréquents (a/à, et/est, ses/ces, ou/où) et la ponctuation. Relisez à voix haute : l'oreille repère les maladresses.", "Pas clair : « Il y a un problème qui fait que ça ne marche pas. »\nClair : « Le bouton d'envoi ne répond pas. »"]
], ["Adapter le registre au destinataire.", "Objet précis, but, demande claire, politesse.", "Phrases courtes et relecture."], [
 ["Réécrivez poliment : « Envoie-moi ton CV vite. »", "« Pourriez-vous m'envoyer votre CV dans les meilleurs délais ? »"],
 ["Rédigez un objet de courriel pour demander un stage.", "« Candidature spontanée – stage en développement web »."],
 ["Choisissez : « Il (a/à) un projet. »", "« Il a un projet » (verbe avoir, remplaçable par « avait »)."]
]),

C("Lisez efficacement et comprenez un texte en profondeur.", [
 ["Repérer l'essentiel", "Pour comprendre un texte, on repère d'abord son type (informatif, argumentatif, narratif), sa source, son titre et son plan : introduction, parties, conclusion. On identifie le thème, l'idée principale et les mots-clés. La lecture rapide (survol) puis la lecture attentive donne une compréhension plus solide qu'une seule lecture linéaire.", "Titre → chapô → intertitres → conclusion → lecture détaillée"],
 ["Distinguer faits, opinions et sous-entendus", "Un fait est vérifiable (« 40 % des étudiants travaillent »). Une opinion exprime un jugement (« c'est injuste »). Les mots d'opinion (heureusement, malheureusement, évidemment) révèlent le point de vue de l'auteur. Interrogez toujours la source et l'intention : informer, convaincre, vendre ?", "Fait : « La loi a été votée en 2020. » Opinion : « Cette loi est inutile. »"],
 ["Prendre des notes et résumer", "Pour résumer, on garde l'essentiel avec ses propres mots, sans opinion personnelle. Méthode : lire, souligner les mots-clés, reformuler chaque paragraphe en une phrase, relier les phrases par des connecteurs, relire. Un bon résumé représente environ un quart à un tiers du texte d'origine.", "Texte de 400 mots → résumé de 100 à 130 mots"]
], ["Survol puis lecture attentive.", "Fait vérifiable ≠ opinion.", "Résumer = reformuler l'essentiel, sans avis personnel."], [
 ["La phrase « Ce film est le meilleur de l'année » est-elle un fait ou une opinion ?", "Une opinion : c'est un jugement et non une donnée vérifiable."],
 ["Quel est l'intérêt de lire d'abord le titre et les intertitres ?", "Ils donnent le plan et le thème, ce qui facilite la compréhension de la lecture détaillée."],
 ["Pour un texte de 600 mots, quelle longueur de résumé viser ?", "Environ 150 à 200 mots."]
]),

C("Défendez une idée avec des arguments solides.", [
 ["Thèse, arguments, exemples", "Argumenter, c'est défendre une opinion (la thèse) avec des arguments : des raisons logiques. Chaque argument est illustré par un exemple (fait, chiffre, témoignage) qui le rend concret. Un argument sans exemple est abstrait ; un exemple sans argument ne prouve rien. On peut aussi envisager la thèse adverse pour la réfuter.", "Thèse : le télétravail est avantageux.\nArgument : il fait gagner du temps. Exemple : 1 h de transport évitée par jour."],
 ["Les connecteurs logiques", "Ils relient les idées et rendent le raisonnement visible. Addition : de plus, en outre. Cause : car, parce que, puisque. Conséquence : donc, c'est pourquoi, par conséquent. Opposition : mais, cependant, pourtant. Concession : certes… mais, bien que. Illustration : par exemple. Conclusion : en somme, finalement.", "Certes, le télétravail isole ; cependant, il permet de mieux s'organiser."],
 ["Réfuter et convaincre", "Pour être convaincant : respectez l'interlocuteur, utilisez des faits, évitez les généralisations (« tout le monde »), les attaques personnelles et les exagérations. Pour réfuter, reformulez l'argument adverse puis montrez sa limite : « Il est vrai que…, mais… ». Concluez en rappelant la thèse et son intérêt."]
], ["Thèse + arguments + exemples.", "Les connecteurs rendent le raisonnement visible.", "Réfuter sans attaquer la personne."], [
 ["Quel connecteur exprime la conséquence : « mais », « donc » ou « car » ?", "« Donc »."],
 ["Complétez : « Certes, ___ ; cependant, ___ . » avec un sujet de votre choix.", "Exemple : « Certes, les réseaux sociaux distraient ; cependant, ils permettent de rester en contact. »"],
 ["Pourquoi éviter « tout le monde pense que… » ?", "C'est une généralisation abusive, non prouvée, qui affaiblit l'argumentation."]
]),

C("Communiquez efficacement dans le monde professionnel.", [
 ["Le CV et la lettre de motivation", "Le CV tient sur une page : coordonnées, objectif, formation, expériences (verbes d'action, résultats), compétences, langues. La lettre de motivation montre pourquoi VOUS pour CE poste : une accroche, ce que vous apportez avec des exemples, ce que l'entreprise vous apporte, une demande d'entretien. Adaptez-la à chaque offre.", "Accroche → mes atouts (exemples) → pourquoi cette entreprise → conclusion"],
 ["Réunions et travail d'équipe", "En réunion : préparez, écoutez sans interrompre, parlez brièvement, reformulez, proposez des solutions. Après la réunion, rédigez un compte rendu (décisions, actions, responsables, échéances). En équipe, communiquez tôt sur les difficultés, partagez l'information, soyez fiable : confirmez ce que vous avez compris et respectez vos engagements.", "Compte rendu : décision · action · responsable · date"],
 ["Gérer les désaccords et les critiques", "Face à une critique, écoutez jusqu'au bout, reformulez, distinguez le fait de l'émotion, remerciez et proposez une solution. Pour un désaccord : parlez en « je » (« je ressens… ») plutôt qu'en « tu » accusateur, décrivez les faits, cherchez un terrain d'entente. Restez calme et courtois, même sous pression."]
], ["CV : une page, des résultats ; lettre : pourquoi vous, pourquoi ce poste.", "Compte rendu : décisions, actions, responsables, échéances.", "Critique : écouter, reformuler, proposer."], [
 ["Quelle est la différence de rôle entre CV et lettre de motivation ?", "Le CV présente factuellement le parcours ; la lettre explique la motivation et l'adéquation avec le poste."],
 ["Que contient un compte rendu de réunion ?", "Les décisions, les actions, les responsables et les échéances."],
 ["Reformulez en « je » : « Tu ne m'écoutes jamais ! »", "« Je me sens ignoré(e) quand je ne peux pas terminer mes phrases. »"]
])
]};
