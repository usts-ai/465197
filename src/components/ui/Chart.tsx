import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";

interface ChartProps {
  data: any[];
  type: "bar" | "line" | "pie" | "doughnut";
  title?: string;
  className?: string;
  height?: number;
}

// Cette fonction simule la création de graphiques sans bibliothèque externe
// Dans un projet réel, on utiliserait des bibliothèques comme Chart.js, Recharts, etc.
const Chart: React.FC<ChartProps> = ({ 
  data, 
  type, 
  title, 
  className = "",
  height = 200
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!canvasRef.current) return;
    
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    // Effacer le canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Configuration de base
    const width = canvas.width;
    const chartHeight = canvas.height - 40; // Réserver de l'espace pour les légendes
    const barWidth = Math.max(15, (width / data.length) - 10);
    
    if (type === 'bar') {
      // Trouver la valeur maximale pour l'échelle
      const maxValue = Math.max(...data.map(item => {
        if (typeof item === 'object') {
          const values = Object.values(item).filter(v => typeof v === 'number') as number[];
          return Math.max(...values);
        }
        return typeof item === 'number' ? item : 0;
      }));
      
      // Dessiner les barres
      data.forEach((item, index) => {
        const x = (width / data.length) * index + (width / data.length) / 2 - barWidth / 2;
        
        if (typeof item === 'object') {
          // Pour les données de type {jour: "Lun", ouverts: 12, résolus: 8}
          const keys = Object.keys(item).filter(key => typeof item[key] === 'number');
          
          keys.forEach((key, keyIndex) => {
            const value = item[key];
            if (typeof value === 'number') {
              const barHeight = (value / maxValue) * chartHeight;
              
              // Couleurs différentes pour les séries
              const colors = ['#4299e1', '#48bb78', '#ed8936', '#9f7aea'];
              ctx.fillStyle = colors[keyIndex % colors.length];
              
              // Position décalée pour les barres multiples
              const barX = x + (keyIndex * (barWidth / keys.length));
              const barW = barWidth / keys.length;
              
              ctx.fillRect(barX, chartHeight - barHeight + 20, barW, barHeight);
            }
          });
          
          // Légende pour l'axe X
          const label = item[Object.keys(item)[0]];
          if (typeof label === 'string') {
            ctx.fillStyle = '#4a5568';
            ctx.font = '10px sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(label, x + barWidth / 2, canvas.height - 10);
          }
        } else if (typeof item === 'number') {
          // Pour les données simples de type [10, 20, 30]
          const barHeight = (item / maxValue) * chartHeight;
          ctx.fillStyle = '#4299e1';
          ctx.fillRect(x, chartHeight - barHeight + 20, barWidth, barHeight);
        }
      });
    } else if (type === 'line') {
      // Simulation de graphique en ligne
      ctx.strokeStyle = '#3182ce';
      ctx.lineWidth = 2;
      ctx.beginPath();
      
      data.forEach((item, index) => {
        const x = (width / (data.length - 1)) * index;
        let y;
        
        if (typeof item === 'object') {
          // Trouver la propriété numérique (supposons que c'est la 2ème propriété)
          const values = Object.values(item).filter(v => typeof v === 'number');
          const value = values[0] as number;
          const maxValue = Math.max(...data.map(d => {
            if (typeof d === 'object') {
              return values[0] as number;
            }
            return typeof d === 'number' ? d : 0;
          }));
          
          y = chartHeight - ((value / maxValue) * chartHeight) + 20;
          
          // Légende pour l'axe X
          const label = item[Object.keys(item)[0]];
          if (typeof label === 'string') {
            ctx.fillStyle = '#4a5568';
            ctx.font = '10px sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(label, x, canvas.height - 10);
          }
        } else if (typeof item === 'number') {
          const maxValue = Math.max(...data.filter(d => typeof d === 'number') as number[]);
          y = chartHeight - ((item / maxValue) * chartHeight) + 20;
        } else {
          return; // Skip if not a number or object
        }
        
        if (index === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
        
        // Points
        ctx.fillStyle = '#3182ce';
        ctx.beginPath();
        ctx.arc(x, y, 4, 0, Math.PI * 2);
        ctx.fill();
      });
      
      ctx.stroke();
    } else if (type === 'pie' || type === 'doughnut') {
      // Simulation de graphique en camembert
      const centerX = width / 2;
      const centerY = chartHeight / 2 + 20;
      const radius = Math.min(centerX, centerY) - 10;
      
      let total = 0;
      data.forEach(item => {
        if (typeof item === 'object') {
          const value = Object.values(item).find(v => typeof v === 'number');
          if (value) total += value as number;
        } else if (typeof item === 'number') {
          total += item;
        }
      });
      
      let startAngle = 0;
      const colors = ['#4299e1', '#48bb78', '#ed8936', '#9f7aea', '#f56565', '#ecc94b', '#9ae6b4'];
      
      data.forEach((item, index) => {
        let value;
        let label;
        
        if (typeof item === 'object') {
          const keys = Object.keys(item);
          value = Object.values(item).find(v => typeof v === 'number') as number;
          label = item[keys[0]];
        } else if (typeof item === 'number') {
          value = item;
          label = `Item ${index + 1}`;
        } else {
          return; // Skip if not a number or object
        }
        
        const sliceAngle = (value / total) * 2 * Math.PI;
        
        ctx.fillStyle = colors[index % colors.length];
        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.arc(centerX, centerY, radius, startAngle, startAngle + sliceAngle);
        ctx.closePath();
        ctx.fill();
        
        if (type === 'doughnut') {
          // Créer le trou pour le donut
          ctx.fillStyle = 'white';
          ctx.beginPath();
          ctx.moveTo(centerX, centerY);
          ctx.arc(centerX, centerY, radius * 0.6, 0, 2 * Math.PI);
          ctx.closePath();
          ctx.fill();
        }
        
        startAngle += sliceAngle;
        
        // Légende
        if (typeof label === 'string' && index < 5) {
          ctx.fillStyle = '#4a5568';
          ctx.font = '10px sans-serif';
          ctx.textAlign = 'left';
          ctx.fillText(`${label}: ${value}`, 10, canvas.height - 50 + (index * 12));
          
          ctx.fillStyle = colors[index % colors.length];
          ctx.fillRect(5, canvas.height - 55 + (index * 12), 3, 10);
        }
      });
    }
  }, [data, type, height]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className={`p-4 ${className}`}
    >
      {title && (
        <h3 className="text-lg font-semibold text-gray-700 mb-3">{title}</h3>
      )}
      <div className="relative">
        <canvas
          ref={canvasRef}
          height={height}
          className="w-full"
          style={{ height: `${height}px` }}
        />
      </div>
    </motion.div>
  );
};

export default Chart;
