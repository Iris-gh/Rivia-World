'use client';

export default function YuppieLandmark() {
  return (
    <div className="relative flex flex-col items-center group cursor-pointer">
      <div className="absolute inset-0 bg-fuchsia-500/20 rounded-full blur-xl group-hover:bg-fuchsia-400/40 transition-all duration-500" />

      <img
        src="/island-yuppie.png"
        alt="Island Yuppie"
        className="relative z-10 w-[95vw] md:w-[75vw] h-auto object-contain drop-shadow-[0_20px_40px_rgba(217,70,239,0.2)] transition-transform duration-700 ease-out"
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