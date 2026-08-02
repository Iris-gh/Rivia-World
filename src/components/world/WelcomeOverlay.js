'use client';
import { useState, useEffect } from 'react';
import { sounds } from '@/utils/audio';

const dialogueSteps = [
  'Welcome to Rivia, The home of the legend',
  'Dear esteemed guest, allow me to guide your path on this tremendous journey',
];

export default function WelcomeOverlay({ onComplete }) {
  const [step, setStep] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    const currentText = dialogueSteps[step];
    let index = 0;
    setDisplayedText('');
    setIsTyping(true);

    const timer = setInterval(() => {
      if (index < currentText.length) {
        setDisplayedText((prev) => prev + currentText.charAt(index));
        sounds.typewriter.play();
        index += 1;
      } else {
        setIsTyping(false);
        clearInterval(timer);
      }
    }, 42);

    return () => clearInterval(timer);
  }, [step]);

  const handleNext = () => {
    sounds.click.play();

    if (sounds.musicEnabled()) {
      sounds.waves.play();
      sounds.journey.play();
    }

    if (step < dialogueSteps.length - 1) {
      setStep((currentStep) => currentStep + 1);
    } else {
      onComplete();
    }
  };

  return (
    <div className="fixed inset-0 z-[60] select-none overflow-hidden bg-[#020817]">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-95"
        style={{ backgroundImage: "url('/empty-sea.png')" }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(60,130,246,0.2),transparent_38%),linear-gradient(to_bottom,rgba(2,6,23,0.55),rgba(2,6,23,0.9))]" />

      <div className="relative z-10 flex h-full items-center justify-center px-4">
        <div className="relative flex w-full max-w-6xl flex-col items-center">
          <img
            src="/welcome-boat.png"
            alt="Boatman and guest in conversation"
            className="mx-auto w-[420px] md:w-[560px] h-auto object-contain drop-shadow-[0_0_45px_rgba(59,130,246,0.35)]"
          />

          <div className="relative mt-[-1.5rem] w-full max-w-3xl rounded-2xl border-4 border-[#8b5a2b] bg-[#ead5ad]/90 p-5 md:p-6 shadow-[0_25px_80px_rgba(0,0,0,0.7)]">
            <div className="absolute inset-1 rounded-xl border border-[#6b4320]/40" />

            <p className="relative min-h-[4rem] text-base md:text-xl lg:text-2xl font-serif leading-relaxed tracking-wide text-[#2d1d11]">
              {displayedText}
              {isTyping && <span className="ml-1 inline-block animate-pulse">|</span>}
            </p>

            <div className="relative mt-4 flex justify-end">
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-2 rounded-md border border-[#6b4320] bg-[#2d1e12] px-5 py-2 text-sm md:text-base font-semibold text-[#f4e7d1] shadow-lg transition hover:bg-[#3d2a1d]"
              >
                <span>{step === 0 ? 'Next' : 'Accept Offer'}</span>
                <span aria-hidden="true">➔</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}