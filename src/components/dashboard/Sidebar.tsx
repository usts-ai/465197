import React, { useState } from "react";
import { motion } from "framer-motion";

interface SidebarProps {
  isMobile?: boolean;
  onToggle?: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isMobile = false, onToggle }) => {
  const [activeItem, setActiveItem] = useState("dashboard");

  const menuItems = [
    { id: "dashboard", icon: "📊", label: "Tableau de bord" },
    { id: "tickets", icon: "🎫", label: "Tickets" },
    { id: "chat", icon: "💬", label: "Conversations" },
    { id: "faq", icon: "❓", label: "FAQ" },
    { id: "users", icon: "👥", label: "Utilisateurs" },
    { id: "stats", icon: "📈", label: "Statistiques" },
    { id: "settings", icon: "⚙️", label: "Paramètres" },
  ];

  const handleItemClick = (id: string) => {
    setActiveItem(id);
    if (isMobile && onToggle) {
      onToggle();
    }
  };

  const sidebarVariants = {
    open: { x: 0, opacity: 1 },
    closed: { x: isMobile ? -320 : 0, opacity: isMobile ? 0 : 1 },
  };

  return (
    <motion.aside
      initial={isMobile ? "closed" : "open"}
      animate="open"
      variants={sidebarVariants}
      transition={{ duration: 0.3 }}
      className={`bg-gradient-to-b from-blue-700 to-blue-900 text-white flex flex-col h-full`}
    >
      <div className="p-6">
        <motion.div 
          className="flex items-center space-x-3"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          <div className="bg-white p-2 rounded-lg">
            <span className="text-blue-700 text-2xl">🤖</span>
          </div>
          <div>
            <h2 className="font-bold text-xl">Agent IA ERP</h2>
            <p className="text-blue-200 text-sm">Assistant intelligent</p>
          </div>
        </motion.div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-2">
        <nav>
          <ul className="space-y-1">
            {menuItems.map((item, index) => (
              <motion.li
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 * index, duration: 0.5 }}
              >
                <button
                  onClick={() => handleItemClick(item.id)}
                  className={`flex items-center w-full px-4 py-3 rounded-lg transition-all duration-200 ${
                    activeItem === item.id
                      ? "bg-blue-800 text-white"
                      : "text-blue-100 hover:bg-blue-800/50"
                  }`}
                >
                  <span className="mr-3 text-xl">{item.icon}</span>
                  <span className="font-medium">{item.label}</span>
                  {activeItem === item.id && (
                    <motion.span
                      className="ml-auto bg-blue-500 h-2 w-2 rounded-full"
                      layoutId="activeIndicator"
                    />
                  )}
                </button>
              </motion.li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="p-4 border-t border-blue-800">
        <div className="flex items-center p-2 rounded-lg hover:bg-blue-800/50 transition-colors cursor-pointer">
          <img
            src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80"
            alt="Avatar utilisateur"
            className="w-10 h-10 rounded-full"
          />
          <div className="ml-3">
            <p className="font-medium">Thomas Dubois</p>
            <p className="text-sm text-blue-200">Administrateur</p>
          </div>
        </div>
      </div>
    </motion.aside>
  );
};

export default Sidebar;
