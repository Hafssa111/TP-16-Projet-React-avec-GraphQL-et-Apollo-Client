# Gestion des Comptes Bancaires - React + GraphQL + Apollo Client

Application web de gestion des comptes bancaires développée avec React, GraphQL et Apollo Client, stylisée avec Tailwind CSS.

## Fonctionnalités

- ✅ Liste des comptes bancaires
- ✅ Ajout d'un nouveau compte
- ✅ Modification d'un compte existant
- ✅ Suppression d'un compte avec confirmation
- ✅ Interface moderne et responsive avec Tailwind CSS
- ✅ Gestion des erreurs et états de chargement
- ✅ Types de comptes (Courant, Épargne)

## Technologies Utilisées

- **Frontend**: React 19.2.3
- **GraphQL Client**: Apollo Client
- **Styling**: Tailwind CSS
- **Build Tool**: Create React App

## Prérequis

Avant de commencer, assurez-vous d'avoir :

- Node.js (version 14 ou supérieure)
- npm ou yarn
- Un serveur GraphQL fonctionnel sur `http://localhost:4000/graphql`

## Installation

1. Clonez ce dépôt :
```bash
git clone <url-du-repository>
cd gestion-comptes
```

2. Installez les dépendances :
```bash
npm install
```

3. Démarrez l'application de développement :
```bash
npm start
```

L'application sera disponible à l'adresse [http://localhost:3000](http://localhost:3000).

## Configuration du Backend GraphQL

L'application est configurée pour se connecter à un serveur GraphQL sur `http://localhost:4000/graphql`. 

Pour modifier l'endpoint, éditez le fichier `src/apollo/client.js` :

```javascript
const httpLink = createHttpLink({
  uri: 'http://votre-endpoint-graphql', // Modifiez cette ligne
});
```

## Schéma GraphQL Attendu

Le serveur GraphQL doit implémenter le schéma suivant :

### Types
```graphql
type Compte {
  id: ID!
  nom: String!
  prenom: String!
  email: String!
  solde: Float!
  type: String!
  dateCreation: String
}
```

### Queries
```graphql
query GetComptes {
  comptes {
    id
    nom
    prenom
    email
    solde
    type
    dateCreation
  }
}

query GetCompteById($id: ID!) {
  compte(id: $id) {
    id
    nom
    prenom
    email
    solde
    type
    dateCreation
  }
}
```

### Mutations
```graphql
mutation CreateCompte($nom: String!, $prenom: String!, $email: String!, $solde: Float!, $type: String!) {
  createCompte(nom: $nom, prenom: $prenom, email: $email, solde: $solde, type: $type) {
    id
    nom
    prenom
    email
    solde
    type
    dateCreation
  }
}

mutation UpdateCompte($id: ID!, $nom: String, $prenom: String, $email: String, $solde: Float, $type: String) {
  updateCompte(id: $id, nom: $nom, prenom: $prenom, email: $email, solde: $solde, type: $type) {
    id
    nom
    prenom
    email
    solde
    type
    dateCreation
  }
}

mutation DeleteCompte($id: ID!) {
  deleteCompte(id: $id) {
    id
    nom
    prenom
    email
    solde
    type
    dateCreation
  }
}
```

## Structure du Projet

```
gestion-comptes/
├── public/
│   ├── index.html
│   └── ...
├── src/
│   ├── apollo/
│   │   └── client.js          # Configuration Apollo Client
│   ├── components/
│   │   ├── CompteForm.js      # Formulaire d'ajout/modification
│   │   ├── CompteList.js      # Liste des comptes
│   │   └── DeleteConfirm.js   # Modal de confirmation de suppression
│   ├── graphql/
│   │   ├── queries.js         # Queries GraphQL
│   │   └── mutations.js       # Mutations GraphQL
│   ├── App.js                 # Composant principal
│   ├── index.js
│   └── index.css              # Styles avec Tailwind
├── tailwind.config.js
├── package.json
└── README.md
```

## Scripts Disponibles

Dans le répertoire du projet, vous pouvez exécuter :

### `npm start`

Lance l'application en mode développement.
Ouvrez [http://localhost:3000](http://localhost:3000) pour la visualiser dans votre navigateur.

### `npm test`

Lance le test runner en mode interactif.

### `npm run build`

Crée une version de production de l'application dans le dossier `build`.

### `npm run eject`

**Note : cette opération est irréversible.**
Si vous n'êtes pas satisfait des outils de build, vous pouvez utiliser `eject` pour copier toutes les configurations de build dans votre projet.

## Personnalisation

### Modification des couleurs

Les couleurs principales sont définies dans les composants avec des classes Tailwind. Vous pouvez modifier :

- `bg-blue-600` / `bg-blue-800` : Couleurs principales (bleu)
- `bg-green-600` : Couleur d'ajout (vert)
- `bg-red-600` : Couleur de suppression (rouge)

### Ajout de nouvelles fonctionnalités

Pour ajouter de nouvelles fonctionnalités :

1. Ajoutez les nouvelles queries/mutations dans les fichiers correspondants
2. Créez de nouveaux composants dans `src/components/`
3. Intégrez-les dans `App.js`

## Déploiement

Pour déployer cette application :

1. Créez le build de production :
```bash
npm run build
```

2. Déployez le dossier `build` sur votre serveur web préféré.

## Support

Si vous rencontrez des problèmes :

1. Vérifiez que votre serveur GraphQL est en cours d'exécution
2. Vérifiez que l'endpoint est correctement configuré dans `src/apollo/client.js`
3. Consultez la console du navigateur pour les erreurs GraphQL
4. Assurez-vous que toutes les dépendances sont correctement installées

## Licence

Ce projet est créé à des fins éducatives.
