import React, { useState } from 'react';
import { ApolloProvider } from '@apollo/client';
import client from './apollo/client';
import CompteList from './components/CompteList';
import CompteForm from './components/CompteForm';
import DeleteConfirm from './components/DeleteConfirm';

function App() {
  const [showForm, setShowForm] = useState(false);
  const [editingCompte, setEditingCompte] = useState(null);
  const [deletingCompteId, setDeletingCompteId] = useState(null);

  const handleAddCompte = () => {
    setEditingCompte(null);
    setShowForm(true);
  };

  const handleEditCompte = (compte) => {
    setEditingCompte(compte);
    setShowForm(true);
  };

  const handleDeleteCompte = (compteId) => {
    setDeletingCompteId(compteId);
  };

  const handleSaveCompte = () => {
    setShowForm(false);
    setEditingCompte(null);
  };

  const handleCancelForm = () => {
    setShowForm(false);
    setEditingCompte(null);
  };

  const handleConfirmDelete = () => {
    setDeletingCompteId(null);
  };

  const handleCancelDelete = () => {
    setDeletingCompteId(null);
  };

  return (
    <ApolloProvider client={client}>
      <div className="min-h-screen bg-gray-100">
        <header className="bg-blue-800 text-white shadow-md">
          <div className="container mx-auto px-4 py-6">
            <div className="flex justify-between items-center">
              <h1 className="text-3xl font-bold">Gestion des Comptes Bancaires</h1>
              <button
                onClick={handleAddCompte}
                className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-lg flex items-center space-x-2 transition duration-200"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
                <span>Ajouter un Compte</span>
              </button>
            </div>
          </div>
        </header>

        <main className="container mx-auto px-4 py-8">
          {showForm ? (
            <div className="mb-8">
              <CompteForm
                compte={editingCompte}
                onSave={handleSaveCompte}
                onCancel={handleCancelForm}
              />
            </div>
          ) : (
            <CompteList
              onEdit={handleEditCompte}
              onDelete={handleDeleteCompte}
            />
          )}
        </main>

        {deletingCompteId && (
          <DeleteConfirm
            compteId={deletingCompteId}
            onConfirm={handleConfirmDelete}
            onCancel={handleCancelDelete}
          />
        )}

        <footer className="bg-gray-800 text-white py-6 mt-12">
          <div className="container mx-auto px-4 text-center">
            <p>&copy; 2024 Gestion des Comptes. Application React avec GraphQL et Apollo Client.</p>
          </div>
        </footer>
      </div>
    </ApolloProvider>
  );
}

export default App;
