import { useState, useRef, DragEvent } from 'react';
import { motion } from 'framer-motion';
import Button from '../ui/Button';

interface DragDropProps {
  onComplete: () => void;
}

const DragDrop = ({ onComplete }: DragDropProps) => {
  const [isDragging, setIsDragging] = useState(false);
  const [, setIsDropped] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const dragItem = useRef<HTMLDivElement>(null);

  const handleDragStart = (e: DragEvent<HTMLDivElement>) => {
    setIsDragging(true);
    if (dragItem.current) {
      const rect = dragItem.current.getBoundingClientRect();
      e.dataTransfer.setDragImage(dragItem.current, rect.width / 2, rect.height / 2);
    }
    e.dataTransfer.setData('text/plain', 'math');
  };

  const handleDragEnd = () => {
    setIsDragging(false);
  };

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const data = e.dataTransfer.getData('text/plain');

    if (data === 'math') {
      setIsDropped(true);
      setIsCorrect(true);
      setTimeout(() => {
        onComplete();
      }, 1000);
    }
  };

  const skipInteraction = () => {
    onComplete();
  };

  return (
    <div className="max-w-md mx-auto">
      <p className="text-surface-400 text-sm mb-6">
        Drag <span className="text-brand-400 font-semibold">"Math"</span> into{' '}
        <span className="text-accent-cyan font-semibold">"AI/ML"</span> to unlock the form
      </p>

      <div className="flex justify-center items-center gap-8 md:gap-16 my-6">
        {/* Math Draggable */}
        {!isCorrect && (
          <motion.div
            ref={dragItem}
            draggable
            onDragStart={handleDragStart}
            onDragEnd={handleDragEnd}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`w-24 h-24 rounded-2xl flex items-center justify-center
              bg-surface-800/60 backdrop-blur-sm text-surface-100 text-lg font-bold
              border border-brand-500/30 cursor-grab select-none
              hover:border-brand-500/60 hover:shadow-glow transition-all duration-300
              ${isDragging ? 'opacity-40' : 'opacity-100'}`}
          >
            Math
          </motion.div>
        )}

        {/* Drop Zone */}
        <motion.div
          onDragOver={handleDragOver}
          onDrop={handleDrop}
          animate={isCorrect ? { scale: [1, 1.05, 1] } : {}}
          transition={{ duration: 0.5 }}
          className={`w-32 h-32 rounded-2xl flex items-center justify-center
            text-lg font-bold border-2 border-dashed transition-all duration-500
            ${isCorrect
              ? 'border-accent-cyan/60 bg-accent-cyan/10 text-accent-cyan shadow-glow-cyan'
              : 'border-surface-600/40 bg-surface-800/30 text-surface-400 hover:border-brand-500/40'
            }`}
        >
          {isCorrect ? (
            <div className="flex flex-col items-center gap-1">
              <span className="text-2xl">✓</span>
              <span className="text-sm">Math + AI/ML</span>
            </div>
          ) : (
            'AI/ML'
          )}
        </motion.div>
      </div>

      <div className="mt-6">
        <Button
          variant="ghost"
          onClick={skipInteraction}
          size="sm"
        >
          Skip → Show Form Directly
        </Button>
      </div>
    </div>
  );
};

export default DragDrop;