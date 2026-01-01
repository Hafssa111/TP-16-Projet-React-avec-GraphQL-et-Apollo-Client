import { gql } from '@apollo/client';

export const GET_COMPTES = gql`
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
`;

export const GET_COMPTE_BY_ID = gql`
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
`;
