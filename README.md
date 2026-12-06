# API de gestion des demandes administratives

## 1. Présentation du projet

Ce projet consiste à développer une API REST permettant de gérer les demandes d'actes administratifs effectuées par les usagers.

L'API permet aux usagers de soumettre leurs demandes et aux agents administratifs de consulter ces demandes et de mettre à jour leur statut.

Les actes concernés sont :
- Acte de naissance
- Casier judiciaire
- Certificat de résidence

## 2. Technologies utilisées

- **Node.js** : environnement d'exécution JavaScript.
- **Express.js** : framework de création de l'API REST.
- **SQLite** : système de gestion de base de données.
- **Better-SQLite3** : connexion et manipulation de la base de données.
- **Vitest** : framework de tests.
- **Supertest** : tests des endpoints HTTP.
- **Nodemon** : redémarrage automatique du serveur en développement.

## 3. Installation du projet

### Prérequis

- Node.js
- npm

### Cloner le projet

```bash
git clone URL_DU_DEPOT
cd gestion-demandes-administratives
```

### Installer les dépendances

```bash
npm install
```

### Configurer les variables d'environnement

Créer un fichier `.env` à la racine du projet :

```env
PORT=3000
DATABASE_PATH=./data/database.sqlite
```

## 4. Démarrage de l'API

Pour lancer le serveur en mode développement :

```bash
npm run dev
```

Pour lancer le serveur en production :

```bash
npm start
```

L'API sera accessible à l'adresse :

`http://localhost:3000`

## 5. Endpoints disponibles

| Méthode | Endpoint | Description |
|---|---|---|
| POST | `/api/demandes` | Créer une demande |
| GET | `/api/demandes/:id` | Consulter une demande |
| GET | `/api/demandes/npi/:npi` | Consulter les demandes d'un usager |
| PATCH | `/api/demandes/:id/statut` | Modifier le statut d'une demande |

## 6. Exemple de création d'une demande

**Requête :**

```http
POST /api/demandes
Content-Type: application/json
```

**Corps JSON :**

```json
{
  "npi": "1234567890",
  "type_acte": "acte_naissance",
  "nombre_copies": 2
}
```

## 7. Règles de gestion

- Le NPI doit contenir exactement 10 chiffres.
- Le type d'acte doit être valide.
- Le nombre de copies doit être compris entre 1 et 5.
- Chaque demande possède un identifiant généré automatiquement.
- Une demande nouvellement créée possède le statut `deposee`.
- Une demande rejetée doit obligatoirement comporter un motif de rejet.
- Une demande validée ou rejetée est considérée comme terminée et ne peut plus être modifiée.

## 8. Statuts des demandes

- `deposee` : demande soumise par l'usager.
- `en_cours` : demande en cours de traitement.
- `validee` : demande acceptée.
- `rejetee` : demande refusée.

## 9. Documentation et tests de l'API

L'API dispose d'une documentation interactive réalisée avec Swagger UI.

Elle permet de consulter les différents endpoints, d'exécuter les requêtes HTTP et de vérifier les réponses directement depuis le navigateur.

**Accès à la documentation :**

http://localhost:3000/api-docs/

### Tests

Les endpoints ont été testés avec Swagger UI afin de vérifier leur bon fonctionnement, notamment :

- La création d'une demande administrative.
- La consultation d'une demande par son identifiant.
- La consultation des demandes par NPI.
- La modification du statut d'une demande.
- La validation des données envoyées.
- La gestion des erreurs et des règles métier.

Les tests automatisés peuvent également être exécutés avec :

```bash
npm test
```
## 10. Structure du projet

```text
gestion-demandes-administratives/
├── data/
├── src/
│   ├── config/
│   │   └── database.js
│   ├── controllers/
│   │   └── demande.controller.js
│   ├── middlewares/
│   │   └── error.middleware.js
│   ├── routes/
│   │   └── demande.routes.js
│   ├── services/
│   │   └── demande.service.js
│   ├── validators/
│   │   └── demande.validator.js
│   ├── app.js
│   └── server.js
├── tests/
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## 11. Auteur

Projet réalisé dans le cadre d'un challenge de développement d'une API REST de gestion des demandes administratives.