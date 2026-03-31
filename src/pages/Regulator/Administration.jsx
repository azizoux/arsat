import React from "react";
import DashboardLayout from "../../components/Layout/DashboradLayout";

import {
  Users,
  Shield,
  Settings,
  Activity,
  UserCog,
  Database,
  Bell,
  Lock,
} from "lucide-react";

const stats = [
  { title: "Utilisateurs", value: 42, icon: Users },
  { title: "Administrateurs", value: 6, icon: UserCog },
  { title: "Rôles actifs", value: 5, icon: Shield },
  { title: "Actions système", value: 128, icon: Activity },
];

const users = [
  {
    id: 1,
    nom: "Mahamat Ali",
    email: "mahamat@arsat.td",
    role: "Super Admin",
    statut: "Actif",
  },
  {
    id: 2,
    nom: "Amina Saleh",
    email: "amina@arsat.td",
    role: "Administrateur",
    statut: "Actif",
  },
  {
    id: 3,
    nom: "Issa Haroun",
    email: "issa@arsat.td",
    role: "Contrôleur",
    statut: "Inactif",
  },
  {
    id: 4,
    nom: "Fatimé Oumar",
    email: "fatime@arsat.td",
    role: "Agent",
    statut: "Actif",
  },
];

const logs = [
  "Connexion réussie de Mahamat Ali",
  "Nouvel utilisateur créé : Hassan Djibrine",
  "Mise à jour des permissions du rôle Contrôleur",
  "Sauvegarde automatique effectuée avec succès",
  "Tentative d’accès refusée sur le module Administration",
];

const getStatusClass = (statut) => {
  return statut === "Actif"
    ? "bg-green-100 text-green-700"
    : "bg-red-100 text-red-700";
};

// eslint-disable-next-line no-unused-vars
function StatCard({ title, value, Icon }) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-500">{title}</p>
          <h3 className="mt-2 text-3xl font-bold text-gray-800">{value}</h3>
        </div>
        <div className="rounded-xl bg-gray-100 p-3">
          <Icon className="h-6 w-6 text-gray-700" />
        </div>
      </div>
    </div>
  );
}

const Administration = () => {
  return (
    <DashboardLayout activeMenu="administration">
      <div className="min-h-screen bg-gray-100 p-6">
        <div className="mx-auto max-w-7xl space-y-6">
          {/* Header */}
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-800">
                Administration
              </h1>
              <p className="mt-1 text-sm text-gray-500">
                Gérez les utilisateurs, les rôles, les paramètres et la sécurité
                de la plateforme.
              </p>
            </div>

            <div className="flex gap-3">
              <button className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">
                Nouvel utilisateur
              </button>
              <button className="rounded-xl border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50">
                Paramètres
              </button>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
            {stats.map((item) => (
              <StatCard
                key={item.title}
                title={item.title}
                value={item.value}
                Icon={item.icon}
              />
            ))}
          </div>

          {/* Main sections */}
          <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
            {/* Utilisateurs */}
            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm xl:col-span-2">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="flex items-center gap-2 text-lg font-semibold text-gray-800">
                  <Users className="h-5 w-5" />
                  Gestion des utilisateurs
                </h2>
                <button className="text-sm font-medium text-blue-600 hover:underline">
                  Voir tout
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="min-w-full text-sm">
                  <thead className="border-b bg-gray-50 text-left text-gray-500">
                    <tr>
                      <th className="px-3 py-3">Nom</th>
                      <th className="px-3 py-3">Email</th>
                      <th className="px-3 py-3">Rôle</th>
                      <th className="px-3 py-3">Statut</th>
                      <th className="px-3 py-3 text-center">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((user) => (
                      <tr key={user.id} className="border-b last:border-b-0">
                        <td className="px-3 py-3 font-medium text-gray-800">
                          {user.nom}
                        </td>
                        <td className="px-3 py-3 text-gray-700">
                          {user.email}
                        </td>
                        <td className="px-3 py-3 text-gray-700">{user.role}</td>
                        <td className="px-3 py-3">
                          <span
                            className={`rounded-full px-3 py-1 text-xs font-medium ${getStatusClass(
                              user.statut,
                            )}`}
                          >
                            {user.statut}
                          </span>
                        </td>
                        <td className="px-3 py-3 text-center space-x-3">
                          <button className="text-blue-600 hover:underline">
                            Voir
                          </button>
                          <button className="text-green-600 hover:underline">
                            Modifier
                          </button>
                          <button className="text-red-600 hover:underline">
                            Désactiver
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Paramètres rapides */}
            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
              <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-gray-800">
                <Settings className="h-5 w-5" />
                Paramètres rapides
              </h2>

              <div className="space-y-3">
                <button className="flex w-full items-center gap-3 rounded-xl border border-gray-200 p-4 text-left hover:bg-gray-50">
                  <Shield className="h-5 w-5 text-gray-600" />
                  <div>
                    <p className="font-medium text-gray-800">
                      Rôles et permissions
                    </p>
                    <p className="text-sm text-gray-500">
                      Gérer les accès par profil
                    </p>
                  </div>
                </button>

                <button className="flex w-full items-center gap-3 rounded-xl border border-gray-200 p-4 text-left hover:bg-gray-50">
                  <Lock className="h-5 w-5 text-gray-600" />
                  <div>
                    <p className="font-medium text-gray-800">Sécurité</p>
                    <p className="text-sm text-gray-500">
                      Contrôle des accès et authentification
                    </p>
                  </div>
                </button>

                <button className="flex w-full items-center gap-3 rounded-xl border border-gray-200 p-4 text-left hover:bg-gray-50">
                  <Database className="h-5 w-5 text-gray-600" />
                  <div>
                    <p className="font-medium text-gray-800">Sauvegardes</p>
                    <p className="text-sm text-gray-500">
                      Gestion des données et restauration
                    </p>
                  </div>
                </button>

                <button className="flex w-full items-center gap-3 rounded-xl border border-gray-200 p-4 text-left hover:bg-gray-50">
                  <Bell className="h-5 w-5 text-gray-600" />
                  <div>
                    <p className="font-medium text-gray-800">Notifications</p>
                    <p className="text-sm text-gray-500">
                      Alertes et messages système
                    </p>
                  </div>
                </button>
              </div>
            </div>
          </div>

          {/* Bottom sections */}
          <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
            {/* Rôles */}
            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
              <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-gray-800">
                <Shield className="h-5 w-5" />
                Rôles disponibles
              </h2>

              <div className="space-y-3">
                {[
                  "Super Admin",
                  "Administrateur",
                  "Contrôleur",
                  "Agent",
                  "Consultation",
                ].map((role) => (
                  <div
                    key={role}
                    className="flex items-center justify-between rounded-xl border border-gray-200 p-4"
                  >
                    <span className="font-medium text-gray-800">{role}</span>
                    <button className="text-sm text-blue-600 hover:underline">
                      Configurer
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Journaux */}
            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
              <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-gray-800">
                <Activity className="h-5 w-5" />
                Journaux récents
              </h2>

              <div className="space-y-3">
                {logs.map((log, index) => (
                  <div
                    key={index}
                    className="rounded-xl bg-gray-50 p-4 text-sm text-gray-700"
                  >
                    {log}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Administration;
