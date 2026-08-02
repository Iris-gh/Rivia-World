'use client';

export default function JornoLandmark() {
  return (
    <div className="relative flex flex-col items-center group cursor-pointer">
      {/* Outer Ambient Glow */}
      <div className="absolute inset-0 bg-amber-500/20 rounded-full blur-xl group-hover:bg-amber-400/40 transition-all duration-500" />

      <img
        src="/island-jurno.png"
        alt="Island Jurno"
        className="relative z-10 w-[95vw] md:w-[75vw] h-auto object-contain drop-shadow-[0_20px_40px_rgba(245,158,11,0.2)] transition-transform duration-700 ease-out"
        style={{
          WebkitMaskImage: 'linear-gradient(to bottom, black 85%, transparent 100%)',
          maskImage: 'linear-gradient(to bottom, black 85%, transparent 100%)'
        }}
      />
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-15px); }
        }
      `}</style>
    </div>
  );
}