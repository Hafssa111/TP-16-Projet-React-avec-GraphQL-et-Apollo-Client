import React, { useState, useEffect } from 'react';
import { useMutation } from '@apollo/client';
import { CREATE_COMPTE, UPDATE_COMPTE } from '../graphql/mutations';

const CompteForm = ({ compte, onSave, onCancel }) => {
  const [formData, setFormData] = useState({
    nom: '',
    prenom: '',
    email: '',
    solde: '',
    type: 'COURANT'
  });

  const [createCompte] = useMutation(CREATE_COMPTE, {
    onCompleted: () => {
      onSave();
      resetForm();
    },
    refetchQueries: ['GetComptes']
  });

  const [updateCompte] = useMutation(UPDATE_COMPTE, {
    onCompleted: () => {
      onSave();
      resetForm();
    },
    refetchQueries: ['GetComptes']
  });

  useEffect(() => {
    if (compte) {
      setFormData({
        nom: compte.nom || '',
        prenom: compte.prenom || '',
        email: compte.email || '',
        solde: compte.solde?.toString() || '',
        type: compte.type || 'COURANT'
      });
    }
  }, [compte]);

  const resetForm = () => {
    setFormData({
      nom: '',
      prenom: '',
      email: '',
      solde: '',
      type: 'COURANT'
    });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const variables = {
      ...formData,
      solde: parseFloat(formData.solde)
    };

    if (compte) {
      updateCompte({
        variables: {
          id: compte.id,
          ...variables
        }
      });
    } else {
      createCompte({
        variables
      });
    }
  };

  return (
    <div className="bg-white shadow-lg rounded-lg p-6">
      <div className="bg-blue-600 text-white -m-6 mb-4 px-6 py-4 rounded-t-lg">
        <h2 className="text-xl font-bold">
          {compte ? 'Modifier le Compte' : 'Ajouter un Compte'}
        </h2>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="nom" className="block text-sm font-medium text-gray-700 mb-1">
              Nom *
            </label>
            <input
              type="text"
              id="nom"
              name="nom"
              value={formData.nom}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Entrez le nom"
            />
          </div>

          <div>
            <label htmlFor="prenom" className="block text-sm font-medium text-gray-700 mb-1">
              Prénom *
            </label>
            <input
              type="text"
              id="prenom"
              name="prenom"
              value={formData.prenom}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Entrez le prénom"
            />
          </div>

          <div className="md:col-span-2">
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
              Email *
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="exemple@email.com"
            />
          </div>

          <div>
            <label htmlFor="solde" className="block text-sm font-medium text-gray-700 mb-1">
              Solde initial (€) *
            </label>
            <input
              type="number"
              id="solde"
              name="solde"
              value={formData.solde}
              onChange={handleChange}
              required
              step="0.01"
              min="0"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="0.00"
            />
          </div>

          <div>
            <label htmlFor="type" className="block text-sm font-medium text-gray-700 mb-1">
              Type de compte *
            </label>
            <select
              id="type"
              name="type"
              value={formData.type}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="COURANT">Compte Courant</option>
              <option value="EPARGNE">Compte Épargne</option>
            </select>
          </div>
        </div>

        <div className="flex justify-end space-x-3 pt-4">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-500"
          >
            Annuler
          </button>
          <button
            type="submit"
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {compte ? 'Modifier' : 'Ajouter'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default CompteForm;
