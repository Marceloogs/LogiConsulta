import React, { useState } from 'react';
import { ZoomIn, ZoomOut, RotateCcw, XCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ImageViewerProps {
  url: string | null;
  onClose: () => void;
}

export const ImageViewer: React.FC<ImageViewerProps> = ({ url, onClose }) => {
  const [zoom, setZoom] = useState(1);

  if (!url) return null;

  const handleClose = () => {
    setZoom(1);
    onClose();
  };

  return (
    <AnimatePresence>
      {url && (
        <div 
          className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/95 backdrop-blur-md"
        >
          <div className="absolute top-4 right-4 flex gap-4 z-[70]">
            <div className="flex bg-white/10 backdrop-blur-md rounded-xl border border-white/20 p-1">
              <button 
                onClick={(e) => { e.stopPropagation(); setZoom(prev => Math.min(prev + 0.5, 4)) }}
                className="p-2 text-white hover:bg-white/10 rounded-lg transition-colors"
                title="Aumentar Zoom"
              >
                <ZoomIn className="w-6 h-6" />
              </button>
              <button 
                onClick={(e) => { e.stopPropagation(); setZoom(prev => Math.max(prev - 0.5, 0.5)) }}
                className="p-2 text-white hover:bg-white/10 rounded-lg transition-colors"
                title="Diminuir Zoom"
              >
                <ZoomOut className="w-6 h-6" />
              </button>
              <button 
                onClick={(e) => { e.stopPropagation(); setZoom(1) }}
                className="p-2 text-white hover:bg-white/10 rounded-lg transition-colors"
                title="Resetar Zoom"
              >
                <RotateCcw className="w-6 h-6" />
              </button>
            </div>
            <button 
              className="p-2 bg-white/10 backdrop-blur-md rounded-xl border border-white/20 text-white hover:bg-rose-500 transition-colors"
              onClick={handleClose}
            >
              <XCircle className="w-6 h-6" />
            </button>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="w-full h-full flex items-center justify-center overflow-auto cursor-grab active:cursor-grabbing"
            onClick={handleClose}
          >
            <motion.img 
              src={url} 
              animate={{ scale: zoom }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="max-w-full max-h-full object-contain rounded-lg shadow-2xl origin-center" 
              alt="Full view"
              referrerPolicy="no-referrer"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
