import React from "react";
import { motion } from "framer-motion";

interface BadgeProps {
  text: string;
  variant?: "primary" | "success" | "warning" | "danger" | "info";
  size?: "sm" | "md";
  pulsate?: boolean;
}

const Badge: React.FC<BadgeProps> = ({
  text,
  variant = "primary",
  size = "md",
  pulsate = false,
}) => {
  const variantClasses = {
    primary: "bg-blue-100 text-blue-800",
    success: "bg-green-100 text-green-800",
    warning: "bg-yellow-100 text-yellow-800",
    danger: "bg-red-100 text-red-800",
    info: "bg-indigo-100 text-indigo-800",
  };

  const sizeClasses = {
    sm: "text-xs px-2 py-0.5",
    md: "text-sm px-2.5 py-0.5",
  };

  const badgeClasses = `inline-flex items-center rounded-full font-medium ${variantClasses[variant]} ${sizeClasses[size]}`;

  return pulsate ? (
    <motion.span
      className={badgeClasses}
      initial={{ scale: 1 }}
      animate={{ 
        scale: [1, 1.05, 1],
      }}
      transition={{ 
        repeat: Infinity, 
        duration: 2,
        ease: "easeInOut" 
      }}
    >
      {text}
    </motion.span>
  ) : (
    <span className={badgeClasses}>{text}</span>
  );
};

export default Badge;
