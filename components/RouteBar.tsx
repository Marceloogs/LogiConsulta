import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FileText, Navigation } from 'lucide-react';

interface RouteBarProps {
  selectedCount: number;
  onClear: () => void;
  onGeneratePDF: () => void;
  onGenerateRoute: () => void;
}

export const RouteBar: React.FC<RouteBarProps> = ({
  selectedCount,
  onClear,
  onGeneratePDF,
  onGenerateRoute
}) => {
  return (
    <AnimatePresence>
      {selectedCount > 0 && (
        <motion.div 
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          className="bg-indigo-50 border-b border-indigo-100 overflow-hidden"
        >
          <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-indigo-600 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center">
                {selectedCount}
              </div>
              <span className="text-sm font-medium text-indigo-900">Clientes selecionados para a rota</span>
            </div>
            <div className="flex gap-2">
              <button
                onClick={onClear}
                className="text-sm font-bold text-indigo-600 hover:text-indigo-800 px-3 py-1"
              >
                Limpar
              </button>
              <button
                onClick={onGeneratePDF}
                className="bg-white border border-indigo-200 text-indigo-600 hover:bg-indigo-50 text-sm font-bold px-4 py-1.5 rounded-lg flex items-center gap-2 transition-colors shadow-sm"
              >
                <FileText className="w-4 h-4" />
                Baixar PDF
              </button>
              <button
                onClick={onGenerateRoute}
                className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold px-4 py-1.5 rounded-lg flex items-center gap-2 transition-colors shadow-sm"
              >
                <Navigation className="w-4 h-4" />
                Gerar Rota no Maps
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
