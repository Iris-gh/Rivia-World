'use client';

export default function GatewayEntrance() {
  return (
    <div className="relative flex flex-col items-center my-12">
      <img
        src="/gate.png"
        alt="Welcome to Rivia Gate"
        style={{
          WebkitMaskImage: 'linear-gradient(to bottom, black 85%, transparent 100%)',
          maskImage: 'linear-gradient(to bottom, black 85%, transparent 100%)'
        }}
        className="w-[800px] md:w-[1000px] h-auto drop-shadow-[0_0_50px_rgba(15,23,42,0.8)] object-contain"
      />

      {/* Entrance Title Text overlay directly underneath */}
      <div className="text-center -mt-16 z-10">
        <span className="text-xs font-mono tracking-widest text-amber-400 uppercase bg-slate-900/90 px-3 py-1 rounded-full border border-amber-500/30">
          Gateway Entrance
        </span>
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-wider mt-3 text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-amber-100">
          WELCOME TO RIVIA
        </h1>
      </div>
    </div>
  );
}