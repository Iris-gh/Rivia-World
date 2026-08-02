'use client';

import { useWorldStore } from '@/store/useWorldStore';

const ISLAND_DATA = {
  jorno: {
    title: 'Island Jorno',
    tagline: 'The Haven of Quotes & News',
    description: 'Statues of Wisdom guard these shores. Here, thoughts transform into visual cards and dynamic insights.',
    badgeColor: 'border-amber-500 text-amber-400 bg-amber-500/10',
    btnColor: 'bg-amber-500 hover:bg-amber-600 text-slate-950',
    icon: '🗿',
  },
  hazhi: {
    title: 'Island Hazhi',
    tagline: 'The Realm of File Organization',
    description: 'Master Arrangers maintain balance, automatically sorting scattered documents into harmony.',
    badgeColor: 'border-emerald-500 text-emerald-400 bg-emerald-500/10',
    btnColor: 'bg-emerald-500 hover:bg-emerald-600 text-slate-950',
    icon: '📜',
  },
  nuko: {
    title: 'Island Nuko',
    tagline: 'The Archives of Web Intelligence',
    description: 'Giant Scrolls watch the digital sea, capturing and summarizing knowledge from across the web.',
    badgeColor: 'border-cyan-500 text-cyan-400 bg-cyan-500/10',
    btnColor: 'bg-cyan-500 hover:bg-cyan-600 text-slate-950',
    icon: '📚',
  },
  yuppie: {
    title: 'Island Yuppie',
    tagline: 'The Crucible of Color & Play',
    description: 'A vibrant domain where art, games, and expressive color theory ignite.',
    badgeColor: 'border-rose-500 text-rose-400 bg-rose-500/10',
    btnColor: 'bg-rose-500 hover:bg-rose-600 text-slate-950',
    icon: '🔥',
  },
};

export default function IslandModal() {
  const { activeIslandModal, setActiveIslandModal, openPortal, resumeJourney } = useWorldStore();

  if (!activeIslandModal || !ISLAND_DATA[activeIslandModal]) return null;

  const island = ISLAND_DATA[activeIslandModal];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in">
      <div className="relative w-full max-w-md bg-slate-900 border border-slate-700 p-6 rounded-2xl shadow-2xl flex flex-col items-center text-center">
        <div className="text-4xl mb-2">{island.icon}</div>
        <span className={`text-xs px-3 py-1 rounded-full border font-mono uppercase tracking-wider ${island.badgeColor}`}>
          Approaching Island
        </span>

        <h2 className="text-2xl font-extrabold text-white mt-3">{island.title}</h2>
        <p className="text-xs text-slate-400 font-serif italic mb-3">{island.tagline}</p>
        <p className="text-sm text-slate-300 mb-6 leading-relaxed">{island.description}</p>

        <div className="flex space-x-3 w-full">
          <button
            onClick={() => {
              setActiveIslandModal(null);
              resumeJourney();
            }}
            className="flex-1 py-2.5 px-4 rounded-xl border border-slate-700 bg-slate-800 text-slate-300 hover:bg-slate-700 font-medium text-sm transition"
          >
            Keep Sailing
          </button>

          <button
            onClick={() => {
              openPortal(activeIslandModal);
              setActiveIslandModal(null);
              resumeJourney();
            }}
            className={`flex-1 py-2.5 px-4 rounded-xl font-bold text-sm shadow-lg transition ${island.btnColor}`}
          >
            Explore Portal ✨
          </button>
        </div>
      </div>
    </div>
  );
}