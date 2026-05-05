import { useState, useEffect } from 'react';
import WaterBackground from './components/WaterBackground';
import Gate1VirtualHug from './components/Gate1VirtualHug';
import Gate2DragStar from './components/Gate2DragStar';
import Gate3GoodVibes from './components/Gate3GoodVibes';
import FinalMessage from './components/FinalMessage';

export default function App() {
  const [currentGate, setCurrentGate] = useState(0);

  useEffect(() => {
    document.title = 'For Adeola';
  }, []);

  const completeGate = () => {
    setCurrentGate(prev => prev + 1);
  };

  return (
    <div className="relative size-full overflow-hidden bg-gradient-to-br from-[#d4f1f4] via-[#a8dadc] to-[#457b9d]">
      <WaterBackground />

      <div className="relative z-10 size-full flex flex-col items-center justify-center p-4">
        {/* Header */}
        <div className="text-center mb-8 animate-fade-in">
          <h1 className="text-white drop-shadow-lg mb-2">For Adeola</h1>
          <p className="text-white/80 text-sm">from Ohmatt ♡</p>
        </div>

        {/* Progress indicator */}
        {currentGate < 3 && (
          <div className="flex gap-2 mb-6">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className={`w-8 h-1.5 rounded-full transition-all duration-500 ${
                  i <= currentGate ? 'bg-white' : 'bg-white/30'
                }`}
              />
            ))}
          </div>
        )}

        {/* Gates */}
        {currentGate === 0 && <Gate1VirtualHug onComplete={completeGate} />}
        {currentGate === 1 && <Gate2DragStar onComplete={completeGate} />}
        {currentGate === 2 && <Gate3GoodVibes onComplete={completeGate} />}
        {currentGate === 3 && <FinalMessage />}
      </div>
    </div>
  );
}
