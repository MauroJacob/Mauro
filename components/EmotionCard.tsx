import React from 'react';
import { motion } from 'framer-motion';
import { Emotion, EmotionColor } from '../types';
import { Info } from 'lucide-react';

interface EmotionCardProps {
  emotion: Emotion;
  onClick: (emotion: Emotion) => void;
  delay?: number;
}

const getColorClasses = (color: EmotionColor): string => {
  switch (color) {
    case EmotionColor.RED:
      return 'bg-pastel-red hover:bg-pastel-red-dark border-pastel-red-dark text-red-900';
    case EmotionColor.ORANGE:
      return 'bg-pastel-orange hover:bg-pastel-orange-dark border-pastel-orange-dark text-orange-900';
    case EmotionColor.YELLOW:
      return 'bg-pastel-yellow hover:bg-pastel-yellow-dark border-pastel-yellow-dark text-yellow-900';
    case EmotionColor.GREEN:
      return 'bg-pastel-green hover:bg-pastel-green-dark border-pastel-green-dark text-green-900';
    case EmotionColor.PURPLE:
      return 'bg-pastel-purple hover:bg-pastel-purple-dark border-pastel-purple-dark text-purple-900';
    case EmotionColor.GRAY:
      return 'bg-pastel-gray hover:bg-pastel-gray-dark border-pastel-gray-dark text-gray-800';
    default:
      return 'bg-white text-gray-800';
  }
};

export const EmotionCard: React.FC<EmotionCardProps> = ({ emotion, onClick, delay = 0 }) => {
  const colorClass = getColorClasses(emotion.color);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.8 }}
      transition={{ duration: 0.4, delay: delay * 0.05, type: "spring", stiffness: 200 }}
      className="group relative w-full aspect-square md:aspect-[4/3] rounded-3xl cursor-pointer shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all flex flex-col items-center justify-center p-1 md:p-4 select-none"
    >
      {/* Main Click Area */}
      <button
        onClick={() => onClick(emotion)}
        className={`absolute inset-0 w-full h-full rounded-3xl border-b-4 active:border-b-0 active:translate-y-1 transition-all ${colorClass} flex flex-col items-center justify-center gap-2 md:gap-3 z-10`}
      >
        <span className="text-4xl md:text-6xl filter drop-shadow-sm transform group-hover:scale-110 transition-transform duration-300">
          {emotion.emoji}
        </span>
        <span className="text-lg md:text-2xl font-bold font-sans tracking-wide text-center leading-tight px-2 break-words w-full">
          {emotion.name}
        </span>
      </button>

      {/* Tooltip / Definition - Visible on Hover (Desktop) */}
      <div className="hidden md:block absolute -top-8 left-1/2 transform -translate-x-1/2 w-56 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-30 pointer-events-none">
         <div className="bg-gray-800 text-white text-sm font-body p-3 rounded-xl shadow-xl text-center leading-snug relative">
            {emotion.description}
            <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-3 h-3 bg-gray-800 rotate-45"></div>
         </div>
      </div>
      
      {/* Mobile Info hint (Visual only, since tap navigates) */}
      <div className="md:hidden absolute top-3 right-3 text-black/10 z-20 pointer-events-none">
        <Info size={18} />
      </div>
    </motion.div>
  );
};