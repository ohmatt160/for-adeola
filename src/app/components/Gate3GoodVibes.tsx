import { useState } from 'react';

interface Gate3Props {
  onComplete: () => void;
}

interface Ripple {
  id: number;
  x: number;
  y: number;
}

export default function Gate3GoodVibes({ onComplete }: Gate3Props) {
  const [ripples, setRipples] = useState<Ripple[]>([]);
  const [tapCount, setTapCount] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  const createRipple = (e: React.MouseEvent | React.TouchEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    let x: number, y: number;

    if ('touches' in e) {
      x = e.touches[0].clientX - rect.left;
      y = e.touches[0].clientY - rect.top;
    } else {
      x = e.clientX - rect.left;
      y = e.clientY - rect.top;
    }

    const newRipple: Ripple = {
      id: Date.now(),
      x,
      y
    };

    setRipples(prev => [...prev, newRipple]);

    setTimeout(() => {
      setRipples(prev => prev.filter(r => r.id !== newRipple.id));
    }, 1500);

    const newCount = tapCount + 1;
    setTapCount(newCount);

    if (newCount >= 5 && !isComplete) {
      setIsComplete(true);
      setTimeout(() => {
        onComplete();
      }, 1500);
    }
  };

  return (
    <div className="bg-white/90 backdrop-blur-md rounded-3xl shadow-2xl p-8 max-w-sm w-full text-center animate-fade-in">
      <h2 className="mb-4 text-[#457b9d]">Gate 3</h2>
      <p className="mb-6 text-gray-700">
        {isComplete ? 'Good vibes sent! 💫' : 'Tap to send good vibes!'}
      </p>

      <div
        className="relative h-64 bg-gradient-to-br from-blue-100 to-teal-100 rounded-2xl overflow-hidden cursor-pointer select-none mb-4"
        onClick={createRipple}
        onTouchStart={createRipple}
      >
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <span className="text-6xl opacity-30">
            {isComplete ? '✨' : '💙'}
          </span>
        </div>

        {ripples.map((ripple) => (
          <div
            key={ripple.id}
            className="absolute rounded-full border-4 border-teal-400 pointer-events-none animate-ripple"
            style={{
              left: ripple.x,
              top: ripple.y,
              width: 40,
              height: 40,
              marginLeft: -20,
              marginTop: -20
            }}
          />
        ))}
      </div>

      <p className="text-sm text-gray-600">
        {isComplete ? 'Beautiful! ✨' : `${Math.max(0, 5 - tapCount)} more tap${5 - tapCount !== 1 ? 's' : ''} to go...`}
      </p>

      <style>{`
        .animate-fade-in {
          animation: fade-in 0.5s ease-out forwards;
        }
        .animate-ripple {
          animation: ripple-expand 1.5s ease-out forwards;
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
        @keyframes ripple-expand {
          from {
            transform: scale(0);
            opacity: 1;
          }
          to {
            transform: scale(4);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
}
