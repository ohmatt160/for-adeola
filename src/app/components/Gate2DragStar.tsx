import { useState } from 'react';
import { Star, Moon } from 'lucide-react';

interface Gate2Props {
  onComplete: () => void;
}

export default function Gate2DragStar({ onComplete }: Gate2Props) {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  const handleMouseDown = () => setIsDragging(true);
  const handleMouseUp = () => setIsDragging(false);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || isComplete) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.min(Math.max(e.clientX - rect.left - 150, -120), 120);
    const y = Math.min(Math.max(e.clientY - rect.top - 150, -100), 100);

    setPosition({ x, y });

    // Check if close to moon (top right area)
    if (x > 80 && y < -50) {
      setIsComplete(true);
      setTimeout(() => onComplete(), 1500);
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging || isComplete) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const touch = e.touches[0];
    const x = Math.min(Math.max(touch.clientX - rect.left - 150, -120), 120);
    const y = Math.min(Math.max(touch.clientY - rect.top - 150, -100), 100);

    setPosition({ x, y });

    if (x > 80 && y < -50) {
      setIsComplete(true);
      setTimeout(() => onComplete(), 1500);
    }
  };

  return (
    <div className="bg-white/90 backdrop-blur-md rounded-3xl shadow-2xl p-8 max-w-sm w-full text-center animate-fade-in">
      <h2 className="mb-4 text-[#457b9d]">Gate 2</h2>
      <p className="mb-8 text-gray-700">Drag the star to the moon!</p>

      <div
        className="relative h-64 mb-6 touch-none"
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleMouseUp}
      >
        {/* Moon */}
        <div className="absolute top-4 right-8">
          <Moon className="text-yellow-400 fill-yellow-200" size={64} />
        </div>

        {/* Star */}
        <div
          className="absolute bottom-8 left-8 cursor-grab active:cursor-grabbing select-none transition-transform"
          style={{
            transform: `translate(${position.x}px, ${position.y}px) ${isComplete ? 'rotate(360deg) scale(0.8)' : isDragging ? 'scale(1.2)' : 'scale(1)'}`
          }}
          onMouseDown={handleMouseDown}
          onTouchStart={() => setIsDragging(true)}
        >
          <Star
            className={isComplete ? "text-yellow-400 fill-yellow-400" : "text-yellow-500 fill-yellow-300"}
            size={56}
          />
        </div>

        {isComplete && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <span className="text-4xl animate-pulse">✨</span>
          </div>
        )}
      </div>

      {isComplete && (
        <p className="text-green-600">Perfect! ⭐</p>
      )}

      <style>{`
        .animate-fade-in {
          animation: fade-in 0.5s ease-out forwards;
        }
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
      `}</style>
    </div>
  );
}
