# SkillAcademy — Plateforme e-learning (HTML5 / CSS3 / JavaScript)

Projet universitaire sans backend. Données fictives, sauvegarde dans le LocalStorage du navigateur.

## Lancer
Ouvrir `index.html` (ou utiliser Live Server). Sans compte, le site redirige vers `pages/connexion.html`.
Pour une démonstration rapide : bouton **« Essayer avec un compte de démonstration »**
(compte `demo@skillacademy.tn` / `demo1234`, avec progression et quiz fictifs).

## Pages
| Page | Rôle |
|---|---|
| `pages/connexion.html` | Connexion / création de compte (validation côté client) |
| `index.html` | Accueil : bannière, recherche, statistiques, domaines, carrousel, parcours |
| `pages/formations.html` | Catalogue : recherche, catégories, filtres domaine/niveau, tri par durée |
| `pages/detail.html?id=N` | Cours complet : chapitres, leçons avec exemples, points à retenir, exercices corrigés, fiches de révision, notes téléchargeables, inscription, progression. Sans `id`, ouvre la dernière formation consultée. |
| `pages/quiz.html?id=N` | Quiz de 5 questions, score, correction, tentatives enregistrées |
| `pages/apprentissage.html` | Espace personnel : statistiques, graphiques, objectif, filtres, résultats |

## Fichiers
- `css/site.css` : feuille de style unique (design complet, responsive)
- `js/art.js` : 12 illustrations vectorielles, une par formation, et illustrations des domaines
- `js/common.js` : authentification simulée, menu utilisateur, pied de page, illustrations
- `js/courses.js` (formations) · `js/course-lessons-1..4.js` (70 chapitres, 210 leçons, 210 exercices corrigés) · `js/quiz-data.js` (60 questions)

## LocalStorage
`skillAcademyUsers`, `skillAcademySession`, et par utilisateur :
`skillAcademyProgress:<email>`, `skillAcademyAttempts:<email>`, `skillAcademyGoal:<email>`.

## À savoir
- L'authentification est **simulée** : elle n'offre aucune sécurité réelle (pas de serveur).
- Les illustrations des cours sont des dessins vectoriels (SVG) créés pour ce projet, sans dépendance réseau. Pour une vraie photo à la place, ajouter
  `image: "../img/photo.jpg"` à un cours dans `js/courses.js`.
