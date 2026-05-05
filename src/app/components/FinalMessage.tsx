import { Sparkles } from 'lucide-react';

export default function FinalMessage() {
  return (
    <div className="bg-white/95 backdrop-blur-md rounded-3xl shadow-2xl p-10 max-w-lg w-full text-center relative overflow-hidden animate-fade-in-slow">
      {/* Decorative sparkles */}
      <div className="absolute top-4 left-4">
        <Sparkles className="text-yellow-400 fill-yellow-300" size={32} />
      </div>

      <div className="absolute top-4 right-4">
        <Sparkles className="text-pink-400 fill-pink-300" size={32} />
      </div>

      <div className="absolute bottom-4 left-1/2 -translate-x-1/2">
        <Sparkles className="text-blue-400 fill-blue-300" size={28} />
      </div>

      {/* Main content */}
      <div>
        <div className="mb-6">
          <span className="text-6xl mb-4 block">💙</span>
          <h2 className="text-[#457b9d] mb-2">For My Dearest Adeola</h2>
        </div>

        <p className="text-gray-700 leading-relaxed mb-6">
          Hey Adeola, I can't be there right now, but I made this for you.
          Rest, hydrate, take your medications and know I have you in mind every moment.
          Get well soon my wife.
        </p>

        <div className="space-y-2">
          <p className="text-[#457b9d] italic">With all my love,</p>
          <p className="text-[#457b9d]">Ohmatt ♡</p>
        </div>
      </div>

      {/* Floating hearts animation */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 pointer-events-none text-2xl animate-float-heart">
        💕
      </div>
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 pointer-events-none text-2xl animate-float-heart-delayed">
        💕
      </div>

      <style>{`
        .animate-fade-in-slow {
          animation: fade-in 0.8s ease-out forwards;
        }
        .animate-float-heart {
          animation: float-heart 3s ease-in-out infinite;
        }
        .animate-float-heart-delayed {
          animation: float-heart 3s ease-in-out 1.5s infinite;
        }
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(30px) scale(0.95);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        @keyframes float-heart {
          0%, 100% {
            opacity: 0;
            transform: translate(-50%, 0);
          }
          10% {
            opacity: 1;
          }
          90% {
            opacity: 1;
          }
          100% {
            opacity: 0;
            transform: translate(calc(-50% + 20px), -100px);
          }
        }
      `}</style>
    </div>
  );
}
