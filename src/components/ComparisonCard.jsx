import { motion } from 'framer-motion';
import { Check, X } from 'lucide-react';

export function ComparisonCard({ title, items, color }) {
  const colors = {
    green: {
      icon: Check,
      text: 'text-green-400',
      bullet: 'bg-green-400',
      border: 'border-green-400/30'
    },
    red: {
      icon: X,
      text: 'text-red-400',
      bullet: 'bg-red-400',
      border: 'border-red-400/30'
    }
  }

  const selectedColor = colors[color] || colors.green;

  return (
    <motion.div
      className={`glass-card p-6 rounded-2xl micro-hover h-full border ${selectedColor.border}`}
      whileHover={{ y: -5, scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      <h3 className={`text-lg font-bold mb-4 flex items-center gap-2 ${selectedColor.text}`}>
        <selectedColor.icon className="w-5 h-5" />
        {title}
      </h3>
      
      <ul className="space-y-2">
        {items.map((item, index) => (
          <li key={index} className="text-sm text-slate-300 flex items-start gap-3">
            <div className={`w-1.5 h-1.5 ${selectedColor.bullet} rounded-full mt-1.5 flex-shrink-0`} />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}