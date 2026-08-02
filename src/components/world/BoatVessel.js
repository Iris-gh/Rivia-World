'use client';

export default function BoatVessel({ rippleStrength = 0 }) {
  // Keeping rippleScale/Opacity logic for any dynamic external bindings if needed
  const rippleScale = 1 + rippleStrength * 0.0025;
  const rippleOpacity = Math.min(0.55, 0.28 + rippleStrength * 0.0035);

  return (
    <div className="relative flex flex-col items-center">
      <style>{`
        @keyframes wakeOutward {
          0% { transform: scale(0.6) translateY(-5px); opacity: 0.8; }
          100% { transform: scale(1.6) translateY(24px); opacity: 0; }
        }
        .animate-wake {
          animation: wakeOutward 2.5s infinite linear;
          transform-origin: top center;
        }
        .anim-delay-800 { animation-delay: 800ms; }
        .anim-delay-1600 { animation-delay: 1600ms; }
      `}</style>

      {/* V-Shaped Wake Ripple Effects Behind the Boat */}
      <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-48 h-40 pointer-events-none z-0 overflow-visible opacity-80">
        <svg viewBox="0 0 100 100" className="absolute top-0 left-[10%] w-[80%] h-full animate-wake" preserveAspectRatio="none">
          <path d="M50,0 Q65,40 95,90" fill="none" stroke="rgba(255,255,255,0.7)" strokeWidth="3" strokeLinecap="round" className="blur-[1px]" />
          <path d="M50,0 Q35,40 5,90" fill="none" stroke="rgba(255,255,255,0.7)" strokeWidth="3" strokeLinecap="round" className="blur-[1px]" />
        </svg>

        <svg viewBox="0 0 100 100" className="absolute top-0 left-[10%] w-[80%] h-full opacity-0 animate-wake anim-delay-800" preserveAspectRatio="none">
          <path d="M50,0 Q65,40 95,90" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="4" strokeLinecap="round" className="blur-sm" />
          <path d="M50,0 Q35,40 5,90" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="4" strokeLinecap="round" className="blur-sm" />
        </svg>

        <svg viewBox="0 0 100 100" className="absolute top-0 left-[10%] w-[80%] h-full opacity-0 animate-wake anim-delay-1600" preserveAspectRatio="none">
          <path d="M50,0 Q65,40 95,90" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="5" strokeLinecap="round" className="blur-sm" />
          <path d="M50,0 Q35,40 5,90" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="5" strokeLinecap="round" className="blur-sm" />
        </svg>
      </div>

      {/* The Vessel Sprite Layer */}
      <img
        src="/boat.png"
        alt="Iris and Guest Boat"
        className="relative w-[280px] md:w-[25vw] h-auto object-contain drop-shadow-[0_15px_25px_rgba(0,0,0,0.8)] z-10"
        style={{ animation: 'boatRock 4s ease-in-out infinite' }}
      />
      <style>{`
        @keyframes boatRock {
          0%, 100% { transform: rotate(-3deg) translateY(0); }
          50% { transform: rotate(3deg) translateY(-10px); }
        }
      `}</style>
    </div>
  );
}