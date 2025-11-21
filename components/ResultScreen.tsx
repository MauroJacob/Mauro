import React from 'react';
import { motion } from 'framer-motion';
import { Emotion, EmotionColor } from '../types';
import { RefreshCcw, ArrowLeft, Heart } from 'lucide-react';

interface ResultScreenProps {
  emotion: Emotion;
  history: Emotion[];
  onReset: () => void;
  onBack: () => void;
}

const getBgColor = (color: EmotionColor) => {
     switch (color) {
    case EmotionColor.RED: return 'bg-pastel-red';
    case EmotionColor.ORANGE: return 'bg-pastel-orange';
    case EmotionColor.YELLOW: return 'bg-pastel-yellow';
    case EmotionColor.GREEN: return 'bg-pastel-green';
    case EmotionColor.PURPLE: return 'bg-pastel-purple';
    case EmotionColor.GRAY: return 'bg-pastel-gray';
    default: return 'bg-white';
  }
}

const getAdvice = (rootEmotion?: Emotion) => {
  const color = rootEmotion?.color;
  switch (color) {
    case EmotionColor.RED: // Ira
      return "Cuando sientas fuego dentro, cierra los ojos y respira profundo tres veces. Imagina que soplas una vela lentamente. ¡Tú tienes el control!";
    case EmotionColor.GRAY: // Miedo
      return "Eres muy valiente por reconocer tu miedo. Recuerda que estás a salvo. Hablar con alguien en quien confías te hará sentir protegido.";
    case EmotionColor.YELLOW: // Sorpresa
      return "¡El mundo está lleno de sorpresas! Tómate un momento para entender lo que pasó. Respirar hondo te ayudará a pensar con claridad.";
    case EmotionColor.ORANGE: // Felicidad
      return "¡Qué maravilla sentirse así! Guarda este momento en tu corazón y comparte tu luz con los demás. ¡Tu sonrisa es mágica!";
    case EmotionColor.PURPLE: // Tristeza
      return "Está bien estar triste, es como la lluvia que limpia las flores. Llorar si lo necesitas te hará sentir más ligero. Te mando un abrazo gigante.";
    case EmotionColor.GREEN: // Asco
      return "Es muy inteligente saber lo que no te gusta. Eso te ayuda a cuidarte. Confía en tu instinto y di 'no' si lo necesitas.";
    default:
      return "Escuchar tus emociones es el superpoder más grande que tienes. ¡Lo estás haciendo genial!";
  }
};

export const ResultScreen: React.FC<ResultScreenProps> = ({ emotion, history, onReset, onBack }) => {
  const bgClass = getBgColor(emotion.color);
  const rootEmotion = history.length > 0 ? history[0] : emotion;
  const advice = getAdvice(rootEmotion);
  const fullPath = [...history, emotion];

  return (
    <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center justify-center w-full h-full min-h-[60vh] py-8 px-4 text-center"
    >
      <h2 className="text-3xl md:text-4xl font-body font-semibold text-gray-600 mb-6">
        Hoy te sientes...
      </h2>

      {/* Main Emoji Circle */}
      <motion.div 
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", bounce: 0.5, delay: 0.2 }}
        className={`w-56 h-56 md:w-72 md:h-72 rounded-full ${bgClass} shadow-2xl flex flex-col items-center justify-center border-8 border-white relative z-10`}
      >
        <span className="text-8xl md:text-9xl mb-2 filter drop-shadow-md transform hover:scale-110 transition-transform duration-300 cursor-default">{emotion.emoji}</span>
        <span className="text-2xl md:text-4xl font-bold font-sans text-gray-800 px-2 break-words w-full leading-none mt-2">{emotion.name}</span>
      </motion.div>

      {/* Path Visualization */}
      <div className="flex flex-wrap items-center justify-center gap-2 mt-8 mb-2 opacity-80">
        {fullPath.map((item, index) => (
            <motion.div 
              key={item.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + (index * 0.1) }}
              className="flex items-center"
            >
                <span className={`flex items-center gap-1 px-3 py-1.5 rounded-full bg-white border border-gray-200 text-sm md:text-base text-gray-600 font-medium shadow-sm`}>
                  <span className="text-lg">{item.emoji}</span>
                  {item.name}
                </span>
                {index < fullPath.length - 1 && (
                    <span className="mx-1 text-gray-300">➜</span>
                )}
            </motion.div>
        ))}
      </div>

      {/* Emotive Advice Banner */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="mt-6 max-w-lg w-full relative group"
      >
          {/* Decorative background blob */}
          <div className={`absolute inset-0 ${bgClass} opacity-30 rounded-3xl blur-md transform rotate-1 scale-105 transition-transform group-hover:rotate-0`}></div>
          
          <div className="relative bg-white/95 backdrop-blur-md p-6 md:p-8 rounded-3xl shadow-lg border border-white ring-1 ring-gray-50">
             <div className="absolute -top-5 left-1/2 transform -translate-x-1/2 bg-white p-2.5 rounded-full shadow-md border border-gray-100 text-pastel-red-dark">
               <Heart fill="#FF9E99" size={28} className="animate-pulse" />
             </div>
             
             <div className="mt-3">
                <h3 className="text-lg font-bold text-gray-400 uppercase tracking-wider font-sans text-xs mb-1">Significado</h3>
                <p className="text-xl md:text-2xl text-gray-700 font-body font-semibold leading-tight mb-4">
                "{emotion.description}"
                </p>
             </div>
             
             <div className="w-full h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent my-4"></div>
             
             <div>
                <h3 className="text-lg font-bold text-gray-400 uppercase tracking-wider font-sans text-xs mb-2">Un consejo para ti</h3>
                <p className="text-base md:text-lg text-gray-600 italic font-medium bg-gray-50 p-4 rounded-xl border border-gray-100">
                ✨ {advice}
                </p>
             </div>
          </div>
      </motion.div>

      <div className="mt-10 flex flex-wrap justify-center gap-4 w-full max-w-md">
        <button 
            onClick={onBack}
            className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-white text-gray-600 rounded-2xl shadow-md hover:bg-gray-50 hover:shadow-lg transition-all font-bold border border-gray-100"
        >
            <ArrowLeft size={20} />
            Atrás
        </button>
        <button 
            onClick={onReset}
            className="flex-[2] flex items-center justify-center gap-2 px-8 py-3 bg-gradient-to-r from-blue-400 to-blue-500 text-white rounded-2xl shadow-md hover:shadow-lg hover:scale-[1.02] active:scale-95 transition-all font-bold text-lg"
        >
            <RefreshCcw size={20} />
            Empezar de nuevo
        </button>
      </div>
    </motion.div>
  );
};