import React from "react";
import DashboardLayout from "../../components/Layout/DashboradLayout";
import { useNavigate } from "react-router-dom";

const autorisations = [
  {
    id: "AUT-001",
    objet: "Autorisation d’exploitation du bloc DOBA-01",
    beneficiaire: "CNPCIC",
    type: "Exploitation",
    dateDelivrance: "2026-01-12",
    dateExpiration: "2027-01-11",
    statut: "Valide",
  },
  {
    id: "AUT-002",
    objet: "Autorisation de transport de produits pétroliers",
    beneficiaire: "SHT",
    type: "Transport",
    dateDelivrance: "2025-11-03",
    dateExpiration: "2026-11-02",
    statut: "Valide",
  },
  {
    id: "AUT-003",
    objet: "Autorisation de stockage au dépôt de Djermaya",
    beneficiaire: "TotalEnergies Chad",
    type: "Stockage",
    dateDelivrance: "2025-06-20",
    dateExpiration: "2026-06-19",
    statut: "Expiree",
  },
  {
    id: "AUT-004",
    objet: "Autorisation de commercialisation de carburants",
    beneficiaire: "Glencore Chad",
    type: "Commercialisation",
    dateDelivrance: "2026-02-08",
    dateExpiration: "2027-02-07",
    statut: "Valide",
  },
  {
    id: "AUT-005",
    objet: "Autorisation d’importation de lubrifiants",
    beneficiaire: "Oryx Petroleum Chad",
    type: "Importation",
    dateDelivrance: "2025-09-15",
    dateExpiration: "2026-09-14",
    statut: "En attente",
  },
  {
    id: "AUT-006",
    objet: "Autorisation de distribution régionale",
    beneficiaire: "PetroChad Ltd",
    type: "Distribution",
    dateDelivrance: "2026-03-01",
    dateExpiration: "2027-02-28",
    statut: "Valide",
  },
  {
    id: "AUT-007",
    objet: "Autorisation de maintenance d’oléoduc",
    beneficiaire: "ExxonMobil Chad",
    type: "Maintenance",
    dateDelivrance: "2025-12-10",
    dateExpiration: "2026-12-09",
    statut: "Suspendue",
  },
  {
    id: "AUT-008",
    objet: "Autorisation d’inspection technique",
    beneficiaire: "ARSAT",
    type: "Inspection",
    dateDelivrance: "2026-01-25",
    dateExpiration: "2026-07-25",
    statut: "Valide",
  },
  {
    id: "AUT-009",
    objet: "Autorisation de construction de dépôt",
    beneficiaire: "Savannah Energy Chad",
    type: "Infrastructure",
    dateDelivrance: "2025-10-05",
    dateExpiration: "2026-10-04",
    statut: "En attente",
  },
  {
    id: "AUT-010",
    objet: "Autorisation de transit frontalier",
    beneficiaire: "Africa Oil Corp Chad",
    type: "Transit",
    dateDelivrance: "2026-02-14",
    dateExpiration: "2026-08-13",
    statut: "Valide",
  },
];

const getStatusStyle = (statut) => {
  switch (statut) {
    case "Valide":
      return "bg-green-100 text-green-700";
    case "Expiree":
      return "bg-red-100 text-red-700";
    case "En attente":
      return "bg-yellow-100 text-yellow-700";
    case "Suspendue":
      return "bg-gray-200 text-gray-700";
    default:
      return "bg-gray-100 text-gray-600";
  }
};

const Autorisation = () => {
  const navigate = useNavigate();
  return (
    <DashboardLayout activeMenu="autorisation">
      <div className="p-6 bg-gray-100 min-h-screen">
        <div className="bg-white rounded-2xl shadow-md p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-800">
                Liste des autorisations
              </h1>
              <p className="text-sm text-gray-500 mt-1">
                Consultez et suivez l’ensemble des autorisations délivrées.
              </p>
            </div>

            <button
              onClick={() => navigate("/new-autorisation")}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium"
            >
              Nouvelle autorisation
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead className="bg-gray-100 text-left text-gray-600">
                <tr>
                  <th className="px-4 py-3">Référence</th>
                  <th className="px-4 py-3">Objet</th>
                  <th className="px-4 py-3">Bénéficiaire</th>
                  <th className="px-4 py-3">Type</th>
                  <th className="px-4 py-3">Délivrance</th>
                  <th className="px-4 py-3">Expiration</th>
                  <th className="px-4 py-3">Statut</th>
                  <th className="px-4 py-3 text-center">Actions</th>
                </tr>
              </thead>
              <tbody>
                {autorisations.map((item) => (
                  <tr
                    key={item.id}
                    className="border-b last:border-b-0 hover:bg-gray-50"
                  >
                    <td className="px-4 py-3 font-medium text-gray-800">
                      {item.id}
                    </td>
                    <td className="px-4 py-3 text-gray-700">{item.objet}</td>
                    <td className="px-4 py-3 text-gray-700">
                      {item.beneficiaire}
                    </td>
                    <td className="px-4 py-3 text-gray-700">{item.type}</td>
                    <td className="px-4 py-3 text-gray-700">
                      {item.dateDelivrance}
                    </td>
                    <td className="px-4 py-3 text-gray-700">
                      {item.dateExpiration}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusStyle(
                          item.statut,
                        )}`}
                      >
                        {item.statut}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-center space-x-2">
                      <button className="text-blue-600 hover:underline">
                        Voir
                      </button>
                      <button className="text-green-600 hover:underline">
                        Modifier
                      </button>
                      <button className="text-red-600 hover:underline">
                        Supprimer
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Autorisation;
