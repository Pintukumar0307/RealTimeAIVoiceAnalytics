import { create } from "zustand";
import type { SessionStatus, TranscriptMessage } from "../../../types";

interface VoiceState {
  status: SessionStatus;
  duration: number;
  connected: boolean;
  micEnabled: boolean;
  messages: TranscriptMessage[];
  setStatus: (status: SessionStatus) => void;
  setConnected: (connected: boolean) => void;
  toggleMic: () => void;
  tick: () => void;
  addMessage: (message: TranscriptMessage) => void;
  reset: () => void;
}

export const useVoiceStore = create<VoiceState>((set) => ({
  status: "IDLE",
  duration: 0,
  connected: false,
  micEnabled: true,
  messages: [],
  setStatus: (status) => set({ status }),
  setConnected: (connected) => set({ connected }),
  toggleMic: () => set((s) => ({ micEnabled: !s.micEnabled })),
  tick: () => set((s) => ({ duration: s.duration + 1 })),
  addMessage: (message) => set((s) => ({ messages: [...s.messages, message] })),
  reset: () => set({ status: "IDLE", duration: 0, connected: false, micEnabled: true, messages: [] })
}));
