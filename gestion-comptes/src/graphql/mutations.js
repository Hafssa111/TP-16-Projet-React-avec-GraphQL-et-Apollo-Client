import { gql } from '@apollo/client';

export const CREATE_COMPTE = gql`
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
`;

export const UPDATE_COMPTE = gql`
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
`;

export const DELETE_COMPTE = gql`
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
`;
