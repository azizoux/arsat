import React, { useState } from "react";
import DashboardLayout from "../../components/Layout/DashboradLayout";
const clients = [
  "SHT",
  "CNPCIC",
  "Glencore",
  "Ministère du Pétrole",
  "Dépôt Central de N'Djamena",
];

const produits = [
  "Pétrole brut",
  "Diesel",
  "Essence",
  "Kérosène",
  "Lubrifiant industriel",
];

const Command = () => {
  const [formData, setFormData] = useState({
    reference: "",
    client: "",
    produit: "",
    quantite: "",
    unite: "Barils",
    prixUnitaire: "",
    devise: "FCFA",
    dateCommande: "",
    dateLivraison: "",
    lieuLivraison: "",
    modePaiement: "",
    statut: "En attente",
    observations: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const montantTotal =
    Number(formData.quantite || 0) * Number(formData.prixUnitaire || 0);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Commande créée :", {
      ...formData,
      montantTotal,
    });
    alert("Commande de pétrole enregistrée avec succès.");
  };

  return (
    <DashboardLayout activeMenu="command">
      <div className="min-h-screen bg-gray-100 p-6">
        <div className="mx-auto max-w-4xl rounded-2xl bg-white shadow-lg">
          <div className="border-b px-6 py-4">
            <h1 className="text-2xl font-bold text-gray-800">
              Création d’une commande de pétrole
            </h1>
            <p className="mt-1 text-sm text-gray-500">
              Renseignez les informations nécessaires pour enregistrer une
              nouvelle commande.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="p-6">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Référence commande
                </label>
                <input
                  type="text"
                  name="reference"
                  value={formData.reference}
                  onChange={handleChange}
                  placeholder="CMD-PET-2026-001"
                  className="w-full rounded-lg border border-gray-300 px-4 py-2 outline-none focus:border-blue-500"
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Client
                </label>
                <select
                  name="client"
                  value={formData.client}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-gray-300 px-4 py-2 outline-none focus:border-blue-500"
                  required
                >
                  <option value="">Sélectionner un client</option>
                  {clients.map((client) => (
                    <option key={client} value={client}>
                      {client}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Produit
                </label>
                <select
                  name="produit"
                  value={formData.produit}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-gray-300 px-4 py-2 outline-none focus:border-blue-500"
                  required
                >
                  <option value="">Sélectionner un produit</option>
                  {produits.map((produit) => (
                    <option key={produit} value={produit}>
                      {produit}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Quantité
                  </label>
                  <input
                    type="number"
                    name="quantite"
                    value={formData.quantite}
                    onChange={handleChange}
                    placeholder="5000"
                    className="w-full rounded-lg border border-gray-300 px-4 py-2 outline-none focus:border-blue-500"
                    required
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Unité
                  </label>
                  <select
                    name="unite"
                    value={formData.unite}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-gray-300 px-4 py-2 outline-none focus:border-blue-500"
                  >
                    <option value="Barils">Barils</option>
                    <option value="Litres">Litres</option>
                    <option value="Tonnes">Tonnes</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Prix unitaire
                  </label>
                  <input
                    type="number"
                    name="prixUnitaire"
                    value={formData.prixUnitaire}
                    onChange={handleChange}
                    placeholder="250000"
                    className="w-full rounded-lg border border-gray-300 px-4 py-2 outline-none focus:border-blue-500"
                    required
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Devise
                  </label>
                  <select
                    name="devise"
                    value={formData.devise}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-gray-300 px-4 py-2 outline-none focus:border-blue-500"
                  >
                    <option value="FCFA">FCFA</option>
                    <option value="USD">USD</option>
                    <option value="EUR">EUR</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Date de commande
                </label>
                <input
                  type="date"
                  name="dateCommande"
                  value={formData.dateCommande}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-gray-300 px-4 py-2 outline-none focus:border-blue-500"
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Date de livraison
                </label>
                <input
                  type="date"
                  name="dateLivraison"
                  value={formData.dateLivraison}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-gray-300 px-4 py-2 outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Lieu de livraison
                </label>
                <input
                  type="text"
                  name="lieuLivraison"
                  value={formData.lieuLivraison}
                  onChange={handleChange}
                  placeholder="Dépôt de Djermaya"
                  className="w-full rounded-lg border border-gray-300 px-4 py-2 outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Mode de paiement
                </label>
                <select
                  name="modePaiement"
                  value={formData.modePaiement}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-gray-300 px-4 py-2 outline-none focus:border-blue-500"
                >
                  <option value="">Sélectionner</option>
                  <option value="Virement bancaire">Virement bancaire</option>
                  <option value="Chèque">Chèque</option>
                  <option value="Paiement comptant">Paiement comptant</option>
                  <option value="Crédit">Crédit</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Statut
                </label>
                <select
                  name="statut"
                  value={formData.statut}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-gray-300 px-4 py-2 outline-none focus:border-blue-500"
                >
                  <option value="En attente">En attente</option>
                  <option value="Validée">Validée</option>
                  <option value="En cours">En cours</option>
                  <option value="Livrée">Livrée</option>
                  <option value="Annulée">Annulée</option>
                </select>
              </div>

              <div className="md:col-span-2">
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Observations
                </label>
                <textarea
                  name="observations"
                  value={formData.observations}
                  onChange={handleChange}
                  rows="4"
                  placeholder="Ajouter des précisions sur la commande..."
                  className="w-full rounded-lg border border-gray-300 px-4 py-2 outline-none focus:border-blue-500"
                />
              </div>
            </div>

            <div className="mt-6 rounded-xl bg-gray-50 p-4">
              <h2 className="text-lg font-semibold text-gray-800">
                Résumé de la commande
              </h2>
              <div className="mt-3 grid grid-cols-1 gap-3 text-sm text-gray-700 md:grid-cols-3">
                <div className="rounded-lg bg-white p-3 shadow-sm">
                  <span className="block text-gray-500">Quantité</span>
                  <strong>
                    {formData.quantite || 0} {formData.unite}
                  </strong>
                </div>
                <div className="rounded-lg bg-white p-3 shadow-sm">
                  <span className="block text-gray-500">Prix unitaire</span>
                  <strong>
                    {formData.prixUnitaire || 0} {formData.devise}
                  </strong>
                </div>
                <div className="rounded-lg bg-white p-3 shadow-sm">
                  <span className="block text-gray-500">Montant total</span>
                  <strong>
                    {montantTotal.toLocaleString()} {formData.devise}
                  </strong>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="submit"
                className="rounded-lg bg-blue-600 px-5 py-2.5 font-medium text-white hover:bg-blue-700"
              >
                Enregistrer la commande
              </button>
              <button
                type="button"
                onClick={() =>
                  setFormData({
                    reference: "",
                    client: "",
                    produit: "",
                    quantite: "",
                    unite: "Barils",
                    prixUnitaire: "",
                    devise: "FCFA",
                    dateCommande: "",
                    dateLivraison: "",
                    lieuLivraison: "",
                    modePaiement: "",
                    statut: "En attente",
                    observations: "",
                  })
                }
                className="rounded-lg border border-gray-300 px-5 py-2.5 font-medium text-gray-700 hover:bg-gray-50"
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

export default Command;
