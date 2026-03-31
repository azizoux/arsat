import React from "react";
import DashboardLayout from "../../components/Layout/DashboradLayout";
import {
  FileCheck,
  ShoppingCart,
  Users,
  AlertTriangle,
  TrendingUp,
  BarChart3,
  Clock3,
  ShieldCheck,
} from "lucide-react";

const stats = [
  {
    title: "Autorisations actives",
    value: 128,
    icon: FileCheck,
    change: "+12 ce mois",
  },
  {
    title: "Commandes enregistrées",
    value: 46,
    icon: ShoppingCart,
    change: "+5 aujourd'hui",
  },
  {
    title: "Marketeurs actifs",
    value: 18,
    icon: Users,
    change: "+3 cette semaine",
  },
  {
    title: "Alertes en cours",
    value: 9,
    icon: AlertTriangle,
    change: "2 critiques",
  },
];

const recentAutorisations = [
  {
    id: "AUT-2026-001",
    objet: "Autorisation d’exploitation du bloc DOBA-01",
    beneficiaire: "CNPCIC",
    statut: "Valide",
  },
  {
    id: "AUT-2026-002",
    objet: "Autorisation de transport de pétrole brut",
    beneficiaire: "SHT",
    statut: "En attente",
  },
  {
    id: "AUT-2026-003",
    objet: "Autorisation de stockage stratégique",
    beneficiaire: "TotalEnergies Chad",
    statut: "Suspendue",
  },
  {
    id: "AUT-2026-004",
    objet: "Autorisation de distribution régionale",
    beneficiaire: "Savannah Energy",
    statut: "Valide",
  },
];

const recentOrders = [
  {
    ref: "CMD-2026-001",
    client: "SHT",
    produit: "Pétrole brut",
    quantite: "5 000 barils",
    statut: "Validée",
  },
  {
    ref: "CMD-2026-002",
    client: "CNPCIC",
    produit: "Diesel",
    quantite: "20 000 litres",
    statut: "En attente",
  },
  {
    ref: "CMD-2026-003",
    client: "Glencore Chad",
    produit: "Kérosène",
    quantite: "8 500 litres",
    statut: "Livrée",
  },
];

const marketeurs = [
  {
    nom: "Mahamat Abakar",
    zone: "N'Djamena",
    score: 92,
    leads: 25,
  },
  {
    nom: "Amina Saleh",
    zone: "Doba",
    score: 88,
    leads: 19,
  },
  {
    nom: "Issa Haroun",
    zone: "Moundou",
    score: 81,
    leads: 16,
  },
];

const alerts = [
  {
    title: "Autorisation proche expiration",
    description: "AUT-2026-011 expire dans 5 jours",
    level: "warning",
  },
  {
    title: "Commande non validée",
    description: "CMD-2026-008 en attente depuis 72h",
    level: "danger",
  },
  {
    title: "Retard de reporting",
    description: "Opérateur PetroChad n’a pas soumis son rapport mensuel",
    level: "warning",
  },
];

const activities = [
  "Nouvelle autorisation créée pour CNPCIC",
  "Commande CMD-2026-003 marquée comme livrée",
  "Mise à jour du statut de AUT-2026-002",
  "Ajout d’un nouveau marketeur à la zone de Doba",
  "Alerte générée sur une expiration imminente",
];

const getBadgeClass = (status) => {
  switch (status) {
    case "Valide":
    case "Validée":
    case "Livrée":
      return "bg-green-100 text-green-700";
    case "En attente":
      return "bg-yellow-100 text-yellow-700";
    case "Suspendue":
      return "bg-red-100 text-red-700";
    default:
      return "bg-gray-100 text-gray-700";
  }
};

const getAlertClass = (level) => {
  switch (level) {
    case "danger":
      return "border-red-200 bg-red-50 text-red-700";
    case "warning":
      return "border-yellow-200 bg-yellow-50 text-yellow-700";
    default:
      return "border-gray-200 bg-gray-50 text-gray-700";
  }
};

// eslint-disable-next-line no-unused-vars
function StatCard({ title, value, change, Icon }) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-gray-500">{title}</p>
          <h3 className="mt-2 text-3xl font-bold text-gray-800">{value}</h3>
          <p className="mt-2 text-sm text-gray-500">{change}</p>
        </div>
        <div className="rounded-xl bg-gray-100 p-3">
          <Icon className="h-6 w-6 text-gray-700" />
        </div>
      </div>
    </div>
  );
}

const RegulatorDashboard = () => {
  return (
    <DashboardLayout activeMenu="regulator-dashboard">
      <div className="min-h-screen bg-gray-100 p-6">
        <div className="mx-auto max-w-7xl space-y-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-800">
                Dashboard global
              </h1>
              <p className="mt-1 text-sm text-gray-500">
                Vue d’ensemble des autorisations, commandes, marketeurs et
                alertes
              </p>
            </div>

            <div className="flex gap-3">
              <button className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">
                Nouvelle autorisation
              </button>
              <button className="rounded-xl border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50">
                Nouvelle commande
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
            {stats.map((item) => (
              <StatCard
                key={item.title}
                title={item.title}
                value={item.value}
                change={item.change}
                Icon={item.icon}
              />
            ))}
          </div>

          <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm xl:col-span-2">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="flex items-center gap-2 text-lg font-semibold text-gray-800">
                  <BarChart3 className="h-5 w-5" />
                  Synthèse opérationnelle
                </h2>
                <span className="text-sm text-gray-500">
                  Mise à jour en temps réel
                </span>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                <div className="rounded-xl bg-gray-50 p-4">
                  <p className="text-sm text-gray-500">Taux de conformité</p>
                  <h3 className="mt-2 text-2xl font-bold text-gray-800">87%</h3>
                  <p className="mt-1 text-sm text-green-600">+4% ce mois</p>
                </div>

                <div className="rounded-xl bg-gray-50 p-4">
                  <p className="text-sm text-gray-500">
                    Autorisations expirant bientôt
                  </p>
                  <h3 className="mt-2 text-2xl font-bold text-gray-800">14</h3>
                  <p className="mt-1 text-sm text-yellow-600">Sous 30 jours</p>
                </div>

                <div className="rounded-xl bg-gray-50 p-4">
                  <p className="text-sm text-gray-500">Performance terrain</p>
                  <h3 className="mt-2 text-2xl font-bold text-gray-800">
                    91/100
                  </h3>
                  <p className="mt-1 text-sm text-green-600">Bonne dynamique</p>
                </div>
              </div>

              <div className="mt-6 h-64 rounded-2xl border border-dashed border-gray-300 bg-gray-50 p-4">
                <div className="flex h-full flex-col items-center justify-center text-center text-gray-400">
                  <TrendingUp className="mb-3 h-8 w-8" />
                  <p className="font-medium">
                    Zone réservée au graphique principal
                  </p>
                  <p className="text-sm">
                    Production, évolution des commandes, conformité ou revenus
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
              <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-gray-800">
                <AlertTriangle className="h-5 w-5" />
                Alertes récentes
              </h2>

              <div className="space-y-3">
                {alerts.map((alert, index) => (
                  <div
                    key={index}
                    className={`rounded-xl border p-4 ${getAlertClass(alert.level)}`}
                  >
                    <p className="font-semibold">{alert.title}</p>
                    <p className="mt-1 text-sm">{alert.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-lg font-semibold text-gray-800">
                  Autorisations récentes
                </h2>
                <button className="text-sm font-medium text-blue-600 hover:underline">
                  Voir tout
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="min-w-full text-sm">
                  <thead className="border-b bg-gray-50 text-left text-gray-500">
                    <tr>
                      <th className="px-3 py-3">Réf.</th>
                      <th className="px-3 py-3">Objet</th>
                      <th className="px-3 py-3">Bénéficiaire</th>
                      <th className="px-3 py-3">Statut</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentAutorisations.map((item) => (
                      <tr key={item.id} className="border-b last:border-b-0">
                        <td className="px-3 py-3 font-medium text-gray-800">
                          {item.id}
                        </td>
                        <td className="px-3 py-3 text-gray-700">
                          {item.objet}
                        </td>
                        <td className="px-3 py-3 text-gray-700">
                          {item.beneficiaire}
                        </td>
                        <td className="px-3 py-3">
                          <span
                            className={`rounded-full px-3 py-1 text-xs font-medium ${getBadgeClass(
                              item.statut,
                            )}`}
                          >
                            {item.statut}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-lg font-semibold text-gray-800">
                  Commandes récentes
                </h2>
                <button className="text-sm font-medium text-blue-600 hover:underline">
                  Voir tout
                </button>
              </div>

              <div className="space-y-3">
                {recentOrders.map((order) => (
                  <div
                    key={order.ref}
                    className="rounded-xl border border-gray-200 p-4"
                  >
                    <div className="flex flex-col justify-between gap-2 md:flex-row md:items-center">
                      <div>
                        <p className="font-semibold text-gray-800">
                          {order.ref}
                        </p>
                        <p className="text-sm text-gray-500">
                          {order.client} • {order.produit}
                        </p>
                        <p className="mt-1 text-sm text-gray-700">
                          Quantité : {order.quantite}
                        </p>
                      </div>

                      <span
                        className={`inline-flex w-fit rounded-full px-3 py-1 text-xs font-medium ${getBadgeClass(
                          order.statut,
                        )}`}
                      >
                        {order.statut}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
              <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-gray-800">
                <Users className="h-5 w-5" />
                Top marketeurs
              </h2>

              <div className="space-y-4">
                {marketeurs.map((item, index) => (
                  <div
                    key={item.nom}
                    className="flex items-center justify-between rounded-xl border border-gray-200 p-4"
                  >
                    <div>
                      <p className="font-semibold text-gray-800">
                        {index + 1}. {item.nom}
                      </p>
                      <p className="text-sm text-gray-500">{item.zone}</p>
                    </div>

                    <div className="text-right">
                      <p className="font-bold text-gray-800">
                        {item.score}/100
                      </p>
                      <p className="text-sm text-gray-500">
                        {item.leads} leads
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
              <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-gray-800">
                <Clock3 className="h-5 w-5" />
                Activité récente
              </h2>

              <div className="space-y-3">
                {activities.map((activity, index) => (
                  <div
                    key={index}
                    className="rounded-xl bg-gray-50 p-4 text-sm text-gray-700"
                  >
                    {activity}
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
              <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-gray-800">
                <ShieldCheck className="h-5 w-5" />
                Contrôle & conformité
              </h2>

              <div className="space-y-4">
                <div className="rounded-xl bg-green-50 p-4">
                  <p className="text-sm text-gray-500">Opérateurs conformes</p>
                  <p className="mt-1 text-2xl font-bold text-green-700">22</p>
                </div>

                <div className="rounded-xl bg-yellow-50 p-4">
                  <p className="text-sm text-gray-500">Dossiers en revue</p>
                  <p className="mt-1 text-2xl font-bold text-yellow-700">7</p>
                </div>

                <div className="rounded-xl bg-red-50 p-4">
                  <p className="text-sm text-gray-500">Cas critiques</p>
                  <p className="mt-1 text-2xl font-bold text-red-700">3</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default RegulatorDashboard;
