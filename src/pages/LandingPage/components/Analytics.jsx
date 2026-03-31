import { Briefcase, Target, TrendingUp, Users } from "lucide-react";
import React from "react";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";

const Analytics = () => {
  const stats = [
    {
      icon: Users,
      title: "Marketeurs",
      value: "24+",
      growth: "+15%",
      color: "blue",
    },
    {
      icon: Briefcase,
      title: "Commandes",
      value: "150M+",
      growth: "+22%",
      color: "purple",
    },
    {
      icon: Target,
      title: "Objectif",
      value: "200M+",
      growth: "+18%",
      color: "green",
    },
    {
      icon: TrendingUp,
      title: "Consommation",
      value: "94%",
      growth: "+8%",
      color: "orange",
    },
  ];
  return (
    <section className="py-20 bg-white relative overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 mt-2">
            Système Intégré de Régulation
            <span className="mb-2 bg-linear-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              {" "}
              Pétrolière
            </span>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mt-4">
              C’est une infrastructure de souveraineté économique permettant à
              l’État de savoir, en temps réel, combien de pétrole est produit,
              importé, consommé et combien il devrait gagner…
            </p>
          </div>
        </motion.div>
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300"
            >
              <div className="flex items-center justify-between mb-4">
                <div
                  className={`w-12 h-12 ${stat.color}-100 rounded-xl flex justify-center items-center`}
                >
                  <stat.icon className={`w-6 h-6 text-${stat.color}-600`} />
                </div>
                <span className="text-green-500 text-sm font-semibold bg-green-50 py-1 px-2 rounded-full">
                  {stat.growth}
                </span>
              </div>
              <h3 className="text-3xl font-bold text-gray-900 mb-2">
                {stat.value}
              </h3>
              <p className="text-gray-600">{stat.title}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Analytics;
