import { useState, useRef, DragEvent } from 'react';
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
    // Set the ghost drag image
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
      
      // Delay before calling the callback to show the animation
      setTimeout(() => {
        onComplete();
      }, 1000);
    }
  };

  const skipInteraction = () => {
    onComplete();
  };

  return (
    <div className="mb-12 mx-auto max-w-2xl">
      <div className="mb-8 text-center">
        <h3 className="text-2xl font-bold mb-2">
          Drag 'Math' to 'AI/ML' to unlock the RSVP form
        </h3>
        <p className="text-lg text-gray-700 mb-4">
          This workshop combines mathematical foundations with practical AI/ML applications.
        </p>
      </div>

      <div className="flex justify-center items-center flex-col md:flex-row gap-8 md:gap-16 my-8">
        {/* Math Draggable Element */}
        {!isCorrect && (
          <div
            ref={dragItem}
            draggable
            onDragStart={handleDragStart}
            onDragEnd={handleDragEnd}
            className={`
              w-32 h-32 flex items-center justify-center
              bg-white text-black text-2xl font-bold
              border-3 border-black cursor-grab shadow-brutal
              ${isDragging ? 'opacity-50' : 'opacity-100'}
              select-none transform transition hover:scale-105
            `}
          >
            Math
          </div>
        )}

        {/* Target Drop Zone */}
        <div
          onDragOver={handleDragOver}
          onDrop={handleDrop}
          className={`
            w-48 h-48 flex items-center justify-center
            bg-primary text-white text-2xl font-bold
            border-3 border-black 
            ${isCorrect ? 'animate-pulse' : 'shadow-brutal'}
            transition-all
          `}
        >
          {isCorrect ? (
            <div className="flex flex-col items-center">
              <span className="text-4xl mb-2">✓</span>
              <span>Math + AI/ML</span>
            </div>
          ) : (
            'AI/ML'
          )}
        </div>
      </div>

      <div className="text-center mt-8">
        <Button 
          variant="secondary" 
          onClick={skipInteraction}
          className="inline-block"
        >
          Skip Interaction & Show Form
        </Button>
      </div>
    </div>
  );
};

export default DragDrop; 