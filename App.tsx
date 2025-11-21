import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { EMOTIONS_DATA } from './constants';
import { Emotion } from './types';
import { EmotionCard } from './components/EmotionCard';
import { ResultScreen } from './components/ResultScreen';
import { ArrowLeft, Home, RotateCcw } from 'lucide-react';

const App: React.FC = () => {
  const [history, setHistory] = useState<Emotion[]>([]);
  const [selectedEmotion, setSelectedEmotion] = useState<Emotion | null>(null);

  // Current level emotions are derived from the last item in history, or root data
  const currentEmotions = history.length > 0 
    ? history[history.length - 1].children || [] 
    : EMOTIONS_DATA;

  const handleEmotionClick = (emotion: Emotion) => {
    if (emotion.children && emotion.children.length > 0) {
      // Go deeper
      setHistory([...history, emotion]);
    } else {
      // Final selection
      setSelectedEmotion(emotion);
    }
  };

  const handleBack = () => {
    if (selectedEmotion) {
      setSelectedEmotion(null);
    } else if (history.length > 0) {
      setHistory(history.slice(0, -1));
    }
  };

  const handleReset = () => {
    setHistory([]);
    setSelectedEmotion(null);
  };

  const getBreadcrumbColor = (index: number) => {
    // Simple cycling colors for breadcrumbs
    const colors = ['text-blue-500', 'text-purple-500', 'text-pink-500'];
    return colors[index % colors.length];
  };

  return (
    <div className="min-h-screen flex flex-col font-sans">
      {/* Header */}
      <header className="w-full p-4 md:p-6 flex justify-between items-center max-w-6xl mx-auto w-full">
        <div className="flex items-center gap-3">
           <div className="w-10 h-10 md:w-12 md:h-12 bg-gradient-to-br from-pastel-red to-pastel-purple rounded-full flex items-center justify-center shadow-inner">
             <span className="text-2xl">🎡</span>
           </div>
           <h1 className="text-xl md:text-3xl font-bold text-gray-700 tracking-tight">
             Rueda de Emociones
           </h1>
        </div>
        
        {/* Nav Controls */}
        <div className="flex gap-2">
            {(history.length > 0 || selectedEmotion) && (
                <button 
                    onClick={handleReset}
                    className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-600 rounded-full transition-colors font-bold text-sm"
                >
                    <Home size={18} />
                    <span className="hidden md:inline">Inicio</span>
                </button>
            )}
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 w-full max-w-5xl mx-auto px-4 pb-12 flex flex-col">
        
        {/* Breadcrumbs / Progress - Only show when selecting, hide on result screen (since result shows full path) */}
        {!selectedEmotion && (
            <div className="mb-8 flex flex-col md:flex-row items-start md:items-center gap-4 min-h-[3rem]">
                {history.length > 0 ? (
                    <div className="flex items-center gap-2 flex-wrap text-lg md:text-xl font-medium animate-fadeIn bg-white/50 p-2 rounded-xl backdrop-blur-sm w-full">
                        <button 
                            onClick={handleBack} 
                            className="mr-2 p-2 bg-white hover:bg-gray-100 rounded-full shadow-sm transition-colors text-gray-600"
                            aria-label="Volver atrás"
                        >
                            <ArrowLeft size={20} />
                        </button>
                        
                        <div className="flex flex-wrap items-center gap-2">
                          {history.map((item, idx) => (
                              <React.Fragment key={item.id}>
                                  <span className={`${getBreadcrumbColor(idx)} font-bold`}>{item.name}</span>
                                  <span className="text-gray-400">›</span>
                              </React.Fragment>
                          ))}
                          <span className="text-gray-600 font-bold">¿Qué sientes ahora?</span>
                        </div>
                    </div>
                ) : (
                   <div className="w-full text-center py-4">
                     <p className="text-xl md:text-3xl text-gray-600 font-body font-bold">
                         ¿Cómo te sientes hoy?
                     </p>
                     <p className="text-gray-400 text-sm mt-1">Elige una emoción para empezar</p>
                   </div>
                )}
            </div>
        )}

        {/* Dynamic View */}
        <AnimatePresence mode="wait">
            {selectedEmotion ? (
                <ResultScreen 
                    key="result" 
                    emotion={selectedEmotion}
                    history={history} 
                    onReset={handleReset} 
                    onBack={handleBack}
                />
            ) : (
                <motion.div
                    key={history.length} // Re-render grid on level change for stagger effect
                    className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-8 auto-rows-fr"
                >
                    {currentEmotions.map((emotion, index) => (
                        <EmotionCard 
                            key={emotion.id}
                            emotion={emotion}
                            onClick={handleEmotionClick}
                            delay={index}
                        />
                    ))}
                </motion.div>
            )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="py-6 text-center text-gray-400 text-sm font-body px-4">
        <p>Una herramienta para aprender a escuchar tu corazón ❤️</p>
      </footer>
    </div>
  );
};

export default App;