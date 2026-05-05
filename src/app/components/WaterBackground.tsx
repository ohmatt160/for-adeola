export default function WaterBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div className="water-wave wave1" />
      <div className="water-wave wave2" />
      <div className="water-wave wave3" />

      <style>{`
        .water-wave {
          position: absolute;
          width: 200%;
          height: 200%;
          background: radial-gradient(
            circle at center,
            rgba(255, 255, 255, 0.15) 0%,
            transparent 70%
          );
          border-radius: 45% 55% 50% 50%;
          animation: ripple 8s ease-in-out infinite;
        }

        .wave1 {
          top: -50%;
          left: -50%;
          animation-delay: 0s;
          animation-duration: 12s;
        }

        .wave2 {
          top: -60%;
          left: -40%;
          animation-delay: -4s;
          animation-duration: 10s;
          opacity: 0.7;
        }

        .wave3 {
          top: -55%;
          left: -45%;
          animation-delay: -6s;
          animation-duration: 14s;
          opacity: 0.5;
        }

        @keyframes ripple {
          0%, 100% {
            transform: translate(0, 0) rotate(0deg) scale(1);
            border-radius: 45% 55% 50% 50%;
          }
          25% {
            transform: translate(5%, 10%) rotate(90deg) scale(1.1);
            border-radius: 50% 45% 55% 50%;
          }
          50% {
            transform: translate(-5%, 5%) rotate(180deg) scale(0.9);
            border-radius: 55% 50% 45% 55%;
          }
          75% {
            transform: translate(10%, -5%) rotate(270deg) scale(1.05);
            border-radius: 50% 55% 50% 45%;
          }
        }
      `}</style>
    </div>
  );
}
