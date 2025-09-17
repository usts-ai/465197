import React from "react";
import { motion } from "framer-motion";
import Card from "../ui/Card";

interface StatCardProps {
  title: string;
  value: number;
  change: number;
  unit: string;
  icon: string;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, change, unit, icon }) => {
  const isPositive = change >= 0;

  return (
    <Card className="relative overflow-hidden">
      <div className="p-5 flex justify-between items-center">
        <div>
          <h3 className="text-sm font-medium text-gray-500">{title}</h3>
          <div className="mt-1 flex items-baseline">
            <p className="text-2xl font-semibold text-gray-900">{value}</p>
            <p className="ml-1 text-sm text-gray-600">{unit}</p>
          </div>
          <div className={`mt-1 flex items-center text-sm ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
            <span className="mr-1">
              {isPositive ? (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 11l5-5m0 0l5 5m-5-5v12" />
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 13l-5 5m0 0l-5-5m5 5V6" />
                </svg>
              )}
            </span>
            <span>{Math.abs(change)}%</span>
          </div>
        </div>
        <motion.div
          className={`text-3xl bg-blue-100 h-12 w-12 rounded-full flex items-center justify-center`}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <span>{icon}</span>
        </motion.div>
      </div>

      {/* Indicateur d'évolution graphique */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gray-200">
        <motion.div 
          className={`h-full ${isPositive ? 'bg-green-500' : 'bg-red-500'}`}
          initial={{ width: 0 }}
          animate={{ width: `${Math.min(Math.abs(change) * 3, 100)}%` }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
        />
      </div>
    </Card>
  );
};

export default StatCard;
