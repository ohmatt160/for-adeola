import { useState } from 'react';
import { Heart } from 'lucide-react';

interface Gate1Props {
  onComplete: () => void;
}

export default function Gate1VirtualHug({ onComplete }: Gate1Props) {
  const [hearts, setHearts] = useState<number[]>([]);
  const [hasCompleted, setHasCompleted] = useState(false);

  const sendHug = () => {
    const newHeart = Date.now();
    setHearts(prev => [...prev, newHeart]);

    setTimeout(() => {
      setHearts(prev => prev.filter(h => h !== newHeart));
    }, 2000);

    if (!hasCompleted) {
      setHasCompleted(true);
      setTimeout(() => {
        onComplete();
      }, 1500);
    }
  };

  return (
    <div className="bg-white/90 backdrop-blur-md rounded-3xl shadow-2xl p-8 max-w-sm w-full text-center animate-fade-in">
      <h2 className="mb-4 text-[#457b9d]">Gate 1</h2>
      <p className="mb-6 text-gray-700">Send Adeola a virtual hug!</p>

      <div className="relative h-32 mb-6">
        {hearts.map((id) => (
          <div
            key={id}
            className="absolute left-1/2 bottom-0 -translate-x-1/2 animate-float-up"
            style={{
              left: `calc(50% + ${Math.random() * 60 - 30}px)`
            }}
          >
            <Heart className="text-pink-500 fill-pink-500" size={32} />
          </div>
        ))}
      </div>

      <button
        onClick={sendHug}
        className="bg-gradient-to-r from-pink-400 to-pink-600 text-white px-8 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 active:scale-95"
      >
        {hasCompleted ? '💕 Hug Sent!' : 'Send Virtual Hug 🤗'}
      </button>

      <style>{`
        @keyframes float-up {
          from {
            transform: translateY(0) scale(0.5);
            opacity: 1;
          }
          to {
            transform: translateY(-120px) scale(1.2);
            opacity: 0;
          }
        }
        .animate-float-up {
          animation: float-up 2s ease-out forwards;
        }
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
