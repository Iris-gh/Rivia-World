import { create } from 'zustand';

export const useWorldStore = create((set) => ({
  // 1. Journey Progress State (0% to 100%)
  scrollProgress: 0,
  setScrollProgress: (progress) => set({ scrollProgress: progress }),

  // 2. Onboarding Modal State (Boatman intro sequence)
  onboardingStep: 0, // 0 = Falling Stars/Boatman Intro, 1 = Accept Offer, 2 = Main Journey Active
  nextOnboardingStep: () => set((state) => ({ onboardingStep: state.onboardingStep + 1 })),

  // 3. Island Exploration Modal State
  activeIslandModal: null, // e.g., 'jorno', 'hazhi', 'nuko', 'yuppie', or null
  setActiveIslandModal: (islandId) => set({ activeIslandModal: islandId }),

  // 4. Continue Sailing signal used to resume travel after a modal choice
  resumeJourneySignal: 0,
  resumeJourney: () => set((state) => ({ resumeJourneySignal: state.resumeJourneySignal + 1 })),

  // 5. Active Portal / Mini-app State (When user clicks 'Explore')
  activePortal: null, // e.g., 'jorno', 'hazhi', 'nuko', 'yuppie', or null
  openPortal: (islandId) => set({ activePortal: islandId }),
  closePortal: () => set({ activePortal: null }),
}));