'use client';
import { useMemo, useEffect, useState } from 'react';
import { useWorldStore } from '@/store/useWorldStore';

export default function OceanBackground() {
  const scrollProgress = useWorldStore((state) => state.scrollProgress);
  const waveOffset = useMemo(() => scrollProgress * 1.5, [scrollProgress]);

  const [sparkles, setSparkles] = useState([]);

  useEffect(() => {
    let mounted = true;
    Promise.resolve().then(() => {
      if (mounted) {
        const newSparkles = Array.from({ length: 50 }).map((_, i) => ({
          id: i,
          x: Math.random() * 100,
          y: Math.random() * 100,
          size: Math.random() * 3 + 1,
          delay: Math.random() * 3,
          duration: Math.random() * 2 + 2,
        }));
        setSparkles(newSparkles);
      }
    });
    return () => { mounted = false; };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-gradient-to-b from-blue-950 via-cyan-950 to-sky-950">

      <style>{`
        @keyframes waveMove {
          0% { transform: translateX(0) translateZ(0); }
          100% { transform: translateX(-50%) translateZ(0); }
        }
        .wave-layer {
          width: 200vw;
          animation: waveMove linear infinite;
          will-change: transform;
        }
        @keyframes sparkleTwinkle {
          0%, 100% { opacity: 0; transform: scale(0.5); }
          50% { opacity: 1; transform: scale(1); }
        }
        .sparkle-dot {
          animation: sparkleTwinkle ease-in-out infinite;
        }
      `}</style>

      {/* Realistic Sea Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-80"
        style={{
          backgroundImage: 'url(/empty-sea.png)',
          transform: `translateY(${-waveOffset * 0.05}px) scale(1.1)`
        }}
      />

      {/* Ambient gradient overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(6,182,212,0.15),transparent_70%)]" />

      {/* Sparkles Layer */}
      <div
        className="absolute inset-0"
        style={{ transform: `translateY(${-waveOffset * 0.15}px)` }}
      >
        {sparkles.map((sparkle) => (
          <div
            key={sparkle.id}
            className="absolute bg-white rounded-full sparkle-dot z-0"
            style={{
              left: `${sparkle.x}%`,
              top: `${sparkle.y}%`,
              width: `${sparkle.size}px`,
              height: `${sparkle.size}px`,
              boxShadow: `0 0 ${sparkle.size * 2}px rgba(255,255,255,0.8)`,
              animationDelay: `${sparkle.delay}s`,
              animationDuration: `${sparkle.duration}s`,
            }}
          />
        ))}
      </div>

      {/* Deepest/Slowest Wave Layer */}
      <div
        className="absolute inset-x-0 bottom-0 top-[20%] flex items-center wave-layer opacity-15"
        style={{ animationDuration: '40s', transform: `translateY(${-waveOffset * 0.3}px)` }}
      >
        <svg viewBox="0 0 2000 200" preserveAspectRatio="none" className="w-full h-[50vh] fill-cyan-500">
          {/* Two consecutive sine waves */}
          <path d="M0,100 C150,200 350,0 500,100 C650,200 850,0 1000,100 C1150,200 1350,0 1500,100 C1650,200 1850,0 2000,100 L2000,200 L0,200 Z" />
        </svg>
      </div>

      {/* Middle Wave Layer */}
      <div
        className="absolute inset-x-0 bottom-0 top-[35%] flex items-center wave-layer opacity-20"
        style={{ animationDuration: '28s', animationDirection: 'reverse', transform: `translateY(${-waveOffset * 0.5}px)` }}
      >
        <svg viewBox="0 0 2000 200" preserveAspectRatio="none" className="w-full h-[50vh] fill-cyan-400">
          <path d="M0,150 C200,50 300,250 500,150 C700,50 800,250 1000,150 C1200,50 1300,250 1500,150 C1700,50 1800,250 2000,150 L2000,200 L0,200 Z" />
        </svg>
      </div>

      {/* Front/Fastest Wave Layer */}
      <div
        className="absolute inset-x-0 bottom-0 top-[50%] flex items-center wave-layer opacity-30"
        style={{ animationDuration: '18s', transform: `translateY(${-waveOffset * 0.7}px)` }}
      >
        <svg viewBox="0 0 2000 200" preserveAspectRatio="none" className="w-full h-[40vh] fill-cyan-300">
          <path d="M0,100 C100,150 400,50 500,100 C600,150 900,50 1000,100 C1100,150 1400,50 1500,100 C1600,150 1900,50 2000,100 L2000,200 L0,200 Z" />
        </svg>
      </div>

    </div>
  );
}