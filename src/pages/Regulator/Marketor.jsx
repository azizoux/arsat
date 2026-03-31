import React from "react";
import DashboardLayout from "../../components/Layout/DashboradLayout";

const marketeurs = [
  {
    id: "mkt_001",
    name: "Mahamat Abakar",
    region: "N'Djamena",
    status: "active",
    performanceScore: 87,
    leads: 24,
    conversions: 12,
  },
  {
    id: "mkt_002",
    name: "Amina Saleh",
    region: "Doba",
    status: "active",
    performanceScore: 92,
    leads: 40,
    conversions: 18,
  },
  {
    id: "mkt_003",
    name: "Issa Mahamat",
    region: "Moundou",
    status: "inactive",
    performanceScore: 65,
    leads: 12,
    conversions: 5,
  },
  {
    id: "mkt_004",
    name: "Fatimé Haroun",
    region: "Sarh",
    status: "active",
    performanceScore: 78,
    leads: 20,
    conversions: 10,
  },
  {
    id: "mkt_005",
    name: "Abdelkerim Ali",
    region: "Abéché",
    status: "active",
    performanceScore: 83,
    leads: 28,
    conversions: 14,
  },
  {
    id: "mkt_006",
    name: "Hassan Djibrine",
    region: "Mongo",
    status: "active",
    performanceScore: 74,
    leads: 18,
    conversions: 9,
  },
  {
    id: "mkt_007",
    name: "Zeinab Oumar",
    region: "Ati",
    status: "inactive",
    performanceScore: 60,
    leads: 10,
    conversions: 3,
  },
  {
    id: "mkt_008",
    name: "Saleh Moussa",
    region: "Faya",
    status: "active",
    performanceScore: 88,
    leads: 35,
    conversions: 16,
  },
  {
    id: "mkt_009",
    name: "Aïcha Brahim",
    region: "Bongor",
    status: "active",
    performanceScore: 81,
    leads: 22,
    conversions: 11,
  },
  {
    id: "mkt_010",
    name: "Youssouf Adam",
    region: "Kélo",
    status: "active",
    performanceScore: 90,
    leads: 30,
    conversions: 17,
  },
];

const getStatusColor = (status) => {
  return status === "active"
    ? "bg-green-100 text-green-700"
    : "bg-red-100 text-red-700";
};

const getPerformanceColor = (score) => {
  if (score >= 85) return "text-green-600";
  if (score >= 70) return "text-yellow-600";
  return "text-red-600";
};

const Marketor = () => {
  return (
    <DashboardLayout activeMenu="marketor" className="p-6 max-w-3xl">
      <h1 className="text-2xl font-bold mb-4">Liste des Marketeurs</h1>

      <div className="overflow-x-auto bg-white shadow rounded-lg">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-100 text-left">
            <tr>
              <th className="p-3">Nom</th>
              <th className="p-3">Région</th>
              <th className="p-3">Statut</th>
              <th className="p-3">Score</th>
              <th className="p-3">Leads</th>
              <th className="p-3">Conversions</th>
            </tr>
          </thead>

          <tbody>
            {marketeurs.map((mkt) => (
              <tr key={mkt.id} className="border-t hover:bg-gray-50">
                <td className="p-3 font-medium">{mkt.name}</td>
                <td className="p-3">{mkt.region}</td>

                <td className="p-3">
                  <span
                    className={`px-2 py-1 rounded text-xs ${getStatusColor(
                      mkt.status,
                    )}`}
                  >
                    {mkt.status}
                  </span>
                </td>

                <td
                  className={`p-3 font-semibold ${getPerformanceColor(mkt.performanceScore)}`}
                >
                  {mkt.performanceScore}
                </td>

                <td className="p-3">{mkt.leads}</td>
                <td className="p-3">{mkt.conversions}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardLayout>
  );
};

export default Marketor;
