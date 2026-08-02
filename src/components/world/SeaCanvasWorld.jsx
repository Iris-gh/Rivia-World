'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useWorldStore } from '@/store/useWorldStore';
import { sounds } from '@/utils/audio';
import WelcomeOverlay from './WelcomeOverlay';
import IslandModal from '../modals/IslandModal';
import {
  WORLD_LENGTH,
  GATE_LOCK_START_Z,
  GATE_LOCK_END_Z,
  LANDMARKS,
  ASSET_PATHS,
  SIDE_DECORATIONS,
} from './sea/sceneConfig';
import {
  drawMonument,
  drawWaterline,
  drawAtmosphere,
  drawDistantDecorations,
  drawForegroundWaves,
} from './sea/renderHelpers';

gsap.registerPlugin(ScrollTrigger);

export default function SeaCanvasWorld() {
  const canvasRef = useRef(null);
  const scrollTrackRef = useRef(null);
  const scrollZRef = useRef(0);
  const travelTweenRef = useRef(null);
  const gateUnlockedRef = useRef(false);
  const journeyLockedRef = useRef(false);
  const portalTargetRef = useRef(null);
  const visitedIslandsRef = useRef(new Set());
  const activeIslandModal = useWorldStore((state) => state.activeIslandModal);
  const resumeJourneySignal = useWorldStore((state) => state.resumeJourneySignal);
  const setActiveIslandModal = useWorldStore((state) => state.setActiveIslandModal);
  const [showWelcomeOverlay, setShowWelcomeOverlay] = useState(true);
  const [journeyLocked, setJourneyLocked] = useState(false);
  const [musicEnabled, setMusicEnabled] = useState(true);
  const [navPanel, setNavPanel] = useState(null);

  useEffect(() => {
    sounds.setMusicEnabled(musicEnabled);
  }, [musicEnabled]);

  const setJourneyLock = (nextValue) => {
    journeyLockedRef.current = nextValue;
    setJourneyLocked(nextValue);
  };

  const resumeTravel = () => {
    if (!travelTweenRef.current) return;
    const tween = travelTweenRef.current;
    gateUnlockedRef.current = true;
    setJourneyLock(false);

    if (tween.scrollTrigger) {
      tween.scrollTrigger.enabled(true);
    }

    tween.resume();
  };

  const openIslandPrompt = (islandId) => {
    if (visitedIslandsRef.current.has(islandId) || journeyLockedRef.current || activeIslandModal) {
      return;
    }

    visitedIslandsRef.current.add(islandId);
    setJourneyLock(true);
    setActiveIslandModal(islandId);

    if (travelTweenRef.current) {
      travelTweenRef.current.pause();
      if (travelTweenRef.current.scrollTrigger) {
        travelTweenRef.current.scrollTrigger.enabled(false);
      }
    }
  };

  const continueFromGate = () => {
    if (!travelTweenRef.current) return;
    resumeTravel();
  };

  useEffect(() => {
    if (resumeJourneySignal > 0) {
      resumeTravel();
    }
  }, [resumeJourneySignal]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      const key = event.key.toLowerCase();

      if (journeyLockedRef.current && (key === 'enter' || key === 'e')) {
        event.preventDefault();
        continueFromGate();
        return;
      }

      if (!journeyLockedRef.current && portalTargetRef.current && (key === 'enter' || key === 'e')) {
        event.preventDefault();
        setActiveIslandModal(portalTargetRef.current.id);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [setActiveIslandModal]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const images = {};
    Object.entries(ASSET_PATHS).forEach(([name, src]) => {
      const image = new Image();
      image.src = src;
      images[name] = image;
    });

    const stars = Array.from({ length: 150 }, () => ({
      x: Math.random(),
      y: Math.random() * 0.45,
      size: Math.random() * 1.8 + 0.5,
      twinkleSpeed: Math.random() * 0.03 + 0.01,
      phase: Math.random() * Math.PI * 2,
    }));

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const travel = { z: 0 };
    const travelTween = gsap.to(travel, {
      z: WORLD_LENGTH,
      ease: 'none',
      scrollTrigger: {
        trigger: scrollTrackRef.current,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 3.8,
        onUpdate: () => {
          scrollZRef.current = travel.z;

          if (!gateUnlockedRef.current && travel.z > GATE_LOCK_START_Z && travel.z < GATE_LOCK_END_Z && !journeyLockedRef.current) {
            setJourneyLock(true);
            if (travelTween.scrollTrigger) {
              travelTween.scrollTrigger.enabled(false);
            }
            travelTween.pause();
          }
        },
      },
    });
    travelTweenRef.current = travelTween;

    let animationFrameId;
    let time = 0;

    const render = () => {
      time += 0.02;
      const width = canvas.width;
      const height = canvas.height;
      const centerX = width / 2;
      const horizonY = height * 0.35;
      const focalLength = 450;
      const cameraZ = scrollZRef.current;

      ctx.fillStyle = '#020617';
      ctx.fillRect(0, 0, width, height);
      if (images.sea?.complete && images.sea.naturalWidth) {
        ctx.drawImage(images.sea, 0, 0, width, height);
      }

      const skyGradient = ctx.createLinearGradient(0, 0, 0, horizonY);
      skyGradient.addColorStop(0, 'rgba(2, 6, 23, 0.88)');
      skyGradient.addColorStop(0.7, 'rgba(15, 23, 42, 0.74)');
      skyGradient.addColorStop(1, 'rgba(30, 27, 75, 0.46)');
      ctx.fillStyle = skyGradient;
      ctx.fillRect(0, 0, width, horizonY);

      stars.forEach((star) => {
        const starX = star.x * width;
        const starY = star.y * height;
        const alpha = 0.3 + 0.7 * Math.abs(Math.sin(time * star.twinkleSpeed * 10 + star.phase));

        ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
        ctx.beginPath();
        ctx.arc(starX, starY, star.size, 0, Math.PI * 2);
        ctx.fill();
      });

      ctx.fillStyle = '#fef08a';
      ctx.shadowColor = '#fef08a';
      ctx.shadowBlur = 20;
      ctx.beginPath();
      ctx.arc(width * 0.82, height * 0.15, 28, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;

      const seaGradient = ctx.createLinearGradient(0, horizonY, 0, height);
      seaGradient.addColorStop(0, 'rgba(9, 30, 58, 0.3)');
      seaGradient.addColorStop(0.4, 'rgba(15, 43, 72, 0.42)');
      seaGradient.addColorStop(1, 'rgba(2, 6, 23, 0.6)');
      ctx.fillStyle = seaGradient;
      ctx.fillRect(0, horizonY, width, height - horizonY);

      drawAtmosphere(ctx, width, height, horizonY, time, images);
      drawDistantDecorations(ctx, width, height, centerX, horizonY, focalLength, cameraZ, images, time);

      ctx.strokeStyle = 'rgba(56, 189, 248, 0.12)';
      ctx.lineWidth = 1.5;

      const waveSpacing = 250;
      const waveOffset = (cameraZ + time * 120) % waveSpacing;

      for (let z = waveSpacing - waveOffset; z < 5000; z += waveSpacing) {
        if (z < 100) continue;
        const scale = focalLength / z;
        const y = horizonY + 120 * scale;
        if (y > horizonY && y < height) {
          const waveAlpha = Math.min(1, scale * 1.5);
          ctx.strokeStyle = `rgba(56, 189, 248, ${waveAlpha * 0.24})`;
          ctx.beginPath();
          for (let x = -200; x <= width + 200; x += 28) {
            const waveY = y + Math.sin((x + z) * 0.04 + time * 1.5) * 12;
            if (x === -200) ctx.moveTo(x, waveY);
            else ctx.lineTo(x, waveY);
          }
          ctx.stroke();
        }
      }

      portalTargetRef.current = null;

      [...LANDMARKS].sort((a, b) => b.z - a.z).forEach((item) => {
        const relativeZ = item.z - cameraZ;

        if (relativeZ > 50 && relativeZ < 5500) {
          const normalScale = focalLength / relativeZ;
          const castleProgress = Math.max(0, Math.min(1, 1 - relativeZ / 5500));
          const castleMaxScale = (width * 0.7) / item.width;
          const scale = item.id === 'castle'
            ? 0.08 + (castleMaxScale - 0.08) * (castleProgress * castleProgress)
            : normalScale;
          const screenX = centerX + item.x * scale;
          const screenY = horizonY + 120 * scale;

          ctx.save();
          ctx.translate(screenX, screenY);
          ctx.scale(scale, scale);

          if (item.id !== 'gateway') {
            ctx.fillStyle = '#1e293b';
            ctx.strokeStyle = '#334155';
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.ellipse(0, 10, 180, 45, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
          }

          const landmarkImage = images[item.asset];
          if (landmarkImage?.complete && landmarkImage.naturalWidth) {
            ctx.drawImage(landmarkImage, -item.width / 2, -item.height + 28, item.width, item.height);
          } else if (!item.isMonument) {
            drawMonument(ctx, item.type, item.color, time);
          }

          if (item.isMonument) {
            const imageSide = item.monumentSide;
            const imageX = imageSide === -1 ? -390 : 30;
            const platformX = imageSide === -1 ? 100 : -320;
            const monumentImage = images[item.monumentAsset];

            if (monumentImage?.complete && monumentImage.naturalWidth) {
              ctx.drawImage(monumentImage, imageX, -310, 360, 300);
            } else {
              ctx.save();
              ctx.translate(imageX + 180, -20);
              drawMonument(ctx, item.type, item.color, time);
              ctx.restore();
            }

            ctx.save();
            ctx.translate(platformX + 110, -24);
            drawMonument(ctx, item.type, item.color, time);
            ctx.restore();
          }

          drawWaterline(ctx, item.width, item.color, time);

          ctx.save();
          ctx.font = '700 24px system-ui, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillStyle = '#f8fafc';
          ctx.strokeStyle = 'rgba(15, 23, 42, 0.85)';
          ctx.lineWidth = 6;
          ctx.lineJoin = 'round';
          ctx.strokeText(item.label, 0, -180);
          ctx.fillText(item.label, 0, -180);
          ctx.restore();

          if (item.notice) {
            ctx.save();
            ctx.fillStyle = item.color;
            ctx.font = '700 14px monospace';
            ctx.textAlign = 'center';
            ctx.shadowColor = 'rgba(15, 23, 42, 0.9)';
            ctx.shadowBlur = 10;
            ctx.fillText(item.notice, 0, -212);
            ctx.restore();
          }

          if (relativeZ < 900 && relativeZ > 150 && item.id !== 'gateway' && item.id !== 'castle') {
            portalTargetRef.current = item;
            if (!visitedIslandsRef.current.has(item.id) && !activeIslandModal && !journeyLockedRef.current) {
              openIslandPrompt(item.id);
            }
          }

          if (relativeZ < 900 && relativeZ > 150 && item.id !== 'gateway' && item.id !== 'castle' && portalTargetRef.current?.id === item.id && !activeIslandModal) {
            ctx.save();
            ctx.fillStyle = item.color;
            ctx.font = '700 15px monospace';
            ctx.textAlign = 'center';
            ctx.fillText('[ PRESS E TO ENTER ISLAND OR CONTINUE SAILING ]', 0, -242);
            ctx.restore();
          }

          ctx.restore();
        }
      });

      drawForegroundWaves(ctx, width, height, horizonY, time);

      const boatY = height - 110 + Math.sin(time * 2) * 4;
      ctx.save();
      ctx.translate(centerX, boatY);

      ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(0, 15, 45, 12, 0, 0, Math.PI * 2);
      ctx.stroke();

      if (images.boat?.complete && images.boat.naturalWidth) {
        ctx.drawImage(images.boat, -145, -150, 290, 180);
      } else {
        ctx.fillStyle = '#78350f';
        ctx.beginPath();
        ctx.moveTo(-35, 0);
        ctx.lineTo(35, 0);
        ctx.lineTo(22, 18);
        ctx.lineTo(-22, 18);
        ctx.closePath();
        ctx.fill();
      }

      ctx.fillStyle = '#fbbf24';
      ctx.font = 'bold 11px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('⛵ IRIS & GUEST', 0, 34);

      ctx.restore();

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', resize);
      travelTween.scrollTrigger?.kill();
      travelTween.kill();
      cancelAnimationFrame(animationFrameId);
    };
  }, [setActiveIslandModal]);

  return (
    <div className="relative w-full">
      <div className="fixed left-4 top-4 z-[70] flex items-center gap-2 rounded-full border border-white/15 bg-slate-950/20 px-2 py-1.5 backdrop-blur-md shadow-[0_0_18px_rgba(14,116,144,0.2)]">
        {[
          { key: 'settings', label: 'Settings', icon: '⚙️' },
          { key: 'info', label: 'Info', icon: 'ℹ️' },
          { key: 'world', label: 'World', icon: '◌' },
        ].map((item) => (
          <button
            key={item.key}
            type="button"
            aria-label={item.label}
            onClick={() => setNavPanel((current) => (current === item.key ? null : item.key))}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/5 text-sm text-slate-100 transition hover:bg-white/10"
          >
            {item.icon}
          </button>
        ))}
      </div>

      {navPanel && (
        <div className="fixed left-4 top-16 z-[70] w-[280px] rounded-2xl border border-cyan-400/20 bg-slate-950/70 p-4 text-sm text-slate-100 shadow-[0_20px_45px_rgba(15,23,42,0.6)] backdrop-blur-md">
          {navPanel === 'settings' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-3">
                <span className="font-medium text-cyan-100">Music</span>
                <button
                  type="button"
                  onClick={() => setMusicEnabled((current) => !current)}
                  className={`relative h-7 w-12 rounded-full border transition ${musicEnabled ? 'border-cyan-300 bg-cyan-500/30' : 'border-slate-600 bg-slate-700'}`}
                >
                  <span className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition ${musicEnabled ? 'left-6' : 'left-1'}`} />
                </button>
              </div>
              <p className="text-xs leading-relaxed text-slate-300">
                Toggle the ambient sea music and voyage sounds on or off.
              </p>
            </div>
          )}

          {navPanel === 'info' && (
            <div className="space-y-3">
              <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-200">Journey</h3>
              <p className="text-xs leading-relaxed text-slate-200">
                The voyage is a passage through memory, myth, and sea-travel destiny. Each island carries a chapter of the Rivia lore, and the path to the castle reveals the final truth.
              </p>
              <p className="text-xs leading-relaxed text-slate-300">
                If you want to know more, continue toward the castle at the end of the journey.
              </p>
            </div>
          )}

          {navPanel === 'world' && (
            <div className="space-y-3">
              <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-200">The World</h3>
              <p className="text-xs leading-relaxed text-slate-200">
                Join the Rivia world to access the community, future quests, and possible gaming experiences beyond the voyage.
              </p>
              <button
                type="button"
                onClick={() => setNavPanel(null)}
                className="w-full rounded-md border border-cyan-400/30 bg-cyan-500/10 px-3 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-cyan-100 transition hover:bg-cyan-500/20"
              >
                Sign Up
              </button>
            </div>
          )}
        </div>
      )}

      <IslandModal />

      {showWelcomeOverlay && <WelcomeOverlay onComplete={() => setShowWelcomeOverlay(false)} />}

      {journeyLocked && (
        <div className="fixed bottom-6 left-1/2 z-40 -translate-x-1/2 rounded-full border border-cyan-400/50 bg-slate-950/80 px-5 py-2 text-xs font-bold tracking-[0.24em] text-cyan-200 uppercase shadow-[0_0_24px_rgba(34,211,238,0.25)]">
          Press E or Enter to continue
        </div>
      )}

      <div
        ref={scrollTrackRef}
        className="w-full pointer-events-none"
        style={{ height: `${Math.max(1800, WORLD_LENGTH / 15)}vh` }}
      />

      <canvas
        ref={canvasRef}
        className="fixed inset-0 w-full h-full pointer-events-none z-10"
      />
    </div>
  );
}

