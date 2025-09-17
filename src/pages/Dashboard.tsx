import React, { useState } from "react";
import { motion } from "framer-motion";
import Sidebar from "../components/dashboard/Sidebar";
import Header from "../components/dashboard/Header";
import StatCard from "../components/dashboard/StatCard";
import TicketsList from "../components/dashboard/TicketsList";
import ChatInterface from "../components/dashboard/ChatInterface";
import FAQSection from "../components/dashboard/FAQSection";
import Chart from "../components/ui/Chart";
import { mockTickets, mockKPIs, mockFAQs, chartData } from "../data/mockData";

const Dashboard: React.FC = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Overlay pour mobile lorsque sidebar est ouverte */}
      {isSidebarOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black z-20 md:hidden"
          onClick={toggleSidebar}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed inset-y-0 left-0 z-30 w-64 transform ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        } md:translate-x-0 transition-transform duration-300 md:relative md:z-0`}
      >
        <Sidebar isMobile={true} onToggle={toggleSidebar} />
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header toggleSidebar={toggleSidebar} />

        <main className="flex-1 overflow-y-auto bg-gray-50 p-4 md:p-6">
          <div className="max-w-7xl mx-auto">
            {/* Section titre */}
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-gray-900">Vue d'ensemble de l'agent IA ERP</h1>
              <p className="text-gray-500 mt-1">
                Surveillez les performances de votre assistant virtuel et les tickets en cours
              </p>
            </div>

            {/* KPIs */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              {mockKPIs.map((kpi) => (
                <StatCard
                  key={kpi.id}
                  title={kpi.title}
                  value={kpi.value}
                  change={kpi.change}
                  unit={kpi.unit}
                  icon={kpi.icon}
                />
              ))}
            </div>

            {/* Main grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Colonne principale - Tickets et Charts */}
              <div className="lg:col-span-2 space-y-6">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <TicketsList tickets={mockTickets} />
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 }}
                    className="bg-white rounded-lg shadow-lg"
                  >
                    <Chart
                      title="Tickets par jour"
                      data={chartData.ticketsPerDay}
                      type="bar"
                      height={250}
                    />
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 }}
                    className="bg-white rounded-lg shadow-lg"
                  >
                    <Chart
                      title="Satisfaction utilisateurs"
                      data={chartData.userSatisfaction}
                      type="line"
                      height={250}
                    />
                  </motion.div>
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                >
                  <FAQSection faqs={mockFAQs} />
                </motion.div>
              </div>

              {/* Colonne latérale - Chat et Catégories */}
              <div className="space-y-6">
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.3 }}
                  className="h-[500px]"
                >
                  <ChatInterface />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="bg-white rounded-lg shadow-lg"
                >
                  <Chart
                    title="Tickets par catégorie"
                    data={chartData.ticketsByCategory}
                    type="doughnut"
                    height={250}
                  />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 }}
                  className="bg-white rounded-lg shadow-lg p-4"
                >
                  <h3 className="text-lg font-semibold text-gray-800 mb-3">Accès rapides</h3>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { icon: "📝", label: "Nouveau Ticket" },
                      { icon: "📊", label: "Rapports" },
                      { icon: "👥", label: "Utilisateurs" },
                      { icon: "⚙️", label: "Paramètres" }
                    ].map((item, index) => (
                      <motion.button
                        key={index}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex flex-col items-center justify-center p-4 bg-gray-50 rounded-lg hover:bg-blue-50 transition-colors"
                      >
                        <span className="text-2xl mb-1">{item.icon}</span>
                        <span className="text-sm font-medium text-gray-700">{item.label}</span>
                      </motion.button>
                    ))}
                  </div>
                </motion.div>
              </div>
            </div>

            {/* Footer */}
            <footer className="mt-8 py-6 border-t border-gray-200">
              <div className="flex flex-col md:flex-row justify-between items-center">
                <div className="mb-4 md:mb-0">
                  <p className="text-gray-500 text-sm">
                    © 2025 Agent IA ERP - Assistance métier
                  </p>
                </div>
                <div className="flex space-x-6">
                  <a href="#" className="text-gray-500 hover:text-blue-600">
                    Confidentialité
                  </a>
                  <a href="#" className="text-gray-500 hover:text-blue-600">
                    Conditions
                  </a>
                  <a href="#" className="text-gray-500 hover:text-blue-600">
                    Contact
                  </a>
                </div>
              </div>
            </footer>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
