import React, { useState } from "react";
import DashboardLayout from "../../components/Layout/DashboradLayout";
import { useNavigate } from "react-router-dom";

const operateurs = [
  "CNPCIC",
  "SHT",
  "TotalEnergies Chad",
  "Glencore Chad",
  "Savannah Energy",
  "Oryx Petroleum",
];

const typesAutorisation = [
  "Exploitation",
  "Transport",
  "Stockage",
  "Distribution",
  "Importation",
  "Inspection",
  "Maintenance",
];

const NewAutorisation = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    reference: "",
    objet: "",
    beneficiaire: "",
    type: "",
    dateDelivrance: "",
    dateExpiration: "",
    zone: "",
    statut: "En attente",
    description: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Nouvelle autorisation :", formData);
    alert("Autorisation enregistrée avec succès !");
  };
  return (
    <DashboardLayout activeMenu="autorisation">
      <div className="min-h-screen bg-gray-100 p-6">
        <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-md">
          {/* Header */}
          <div className="border-b p-6">
            <h1 className="text-2xl font-bold text-gray-800">
              Nouvelle Autorisation
            </h1>
            <p className="text-sm text-gray-500 mt-1">
              Créer une nouvelle autorisation pour un opérateur pétrolier
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Référence */}
              <div>
                <label className="text-sm font-medium">Référence</label>
                <input
                  type="text"
                  name="reference"
                  value={formData.reference}
                  onChange={handleChange}
                  placeholder="AUT-2026-001"
                  className="w-full mt-1 p-2 border rounded-lg"
                  required
                />
              </div>

              {/* Type */}
              <div>
                <label className="text-sm font-medium">
                  Type d’autorisation
                </label>
                <select
                  name="type"
                  value={formData.type}
                  onChange={handleChange}
                  className="w-full mt-1 p-2 border rounded-lg"
                  required
                >
                  <option value="">Sélectionner</option>
                  {typesAutorisation.map((type) => (
                    <option key={type}>{type}</option>
                  ))}
                </select>
              </div>

              {/* Bénéficiaire */}
              <div>
                <label className="text-sm font-medium">Bénéficiaire</label>
                <select
                  name="beneficiaire"
                  value={formData.beneficiaire}
                  onChange={handleChange}
                  className="w-full mt-1 p-2 border rounded-lg"
                  required
                >
                  <option value="">Sélectionner</option>
                  {operateurs.map((op) => (
                    <option key={op}>{op}</option>
                  ))}
                </select>
              </div>

              {/* Zone */}
              <div>
                <label className="text-sm font-medium">Zone / Site</label>
                <input
                  type="text"
                  name="zone"
                  value={formData.zone}
                  onChange={handleChange}
                  placeholder="Doba / Komé"
                  className="w-full mt-1 p-2 border rounded-lg"
                />
              </div>

              {/* Date délivrance */}
              <div>
                <label className="text-sm font-medium">
                  Date de délivrance
                </label>
                <input
                  type="date"
                  name="dateDelivrance"
                  value={formData.dateDelivrance}
                  onChange={handleChange}
                  className="w-full mt-1 p-2 border rounded-lg"
                  required
                />
              </div>

              {/* Date expiration */}
              <div>
                <label className="text-sm font-medium">Date d’expiration</label>
                <input
                  type="date"
                  name="dateExpiration"
                  value={formData.dateExpiration}
                  onChange={handleChange}
                  className="w-full mt-1 p-2 border rounded-lg"
                  required
                />
              </div>

              {/* Statut */}
              <div>
                <label className="text-sm font-medium">Statut</label>
                <select
                  name="statut"
                  value={formData.statut}
                  onChange={handleChange}
                  className="w-full mt-1 p-2 border rounded-lg"
                >
                  <option>En attente</option>
                  <option>Valide</option>
                  <option>Suspendue</option>
                  <option>Expirée</option>
                </select>
              </div>

              {/* Objet */}
              <div className="md:col-span-2">
                <label className="text-sm font-medium">Objet</label>
                <input
                  type="text"
                  name="objet"
                  value={formData.objet}
                  onChange={handleChange}
                  placeholder="Autorisation d’exploitation du bloc..."
                  className="w-full mt-1 p-2 border rounded-lg"
                  required
                />
              </div>

              {/* Description */}
              <div className="md:col-span-2">
                <label className="text-sm font-medium">Description</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows="4"
                  placeholder="Détails supplémentaires..."
                  className="w-full mt-1 p-2 border rounded-lg"
                />
              </div>
            </div>

            {/* Actions */}
            <div className="mt-6 flex gap-3">
              <button
                type="submit"
                className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700"
              >
                Enregistrer
              </button>

              <button
                type="reset"
                className="border px-5 py-2 rounded-lg hover:bg-gray-50"
                onClick={() => {
                  setFormData({
                    reference: "",
                    objet: "",
                    beneficiaire: "",
                    type: "",
                    dateDelivrance: "",
                    dateExpiration: "",
                    zone: "",
                    statut: "En attente",
                    description: "",
                  });
                  navigate("/autorisation");
                }}
              >
                Réinitialiser
              </button>
            </div>
          </form>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default NewAutorisation;
