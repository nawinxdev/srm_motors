"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";

interface SoundContextValue {
  muted: boolean;
  toggleMute: () => void;
  playCinematicLaunch: () => void;
}

const SoundContext = createContext<SoundContextValue>({
  muted: false,
  toggleMute: () => {},
  playCinematicLaunch: () => {},
});

export function useSound() {
  return useContext(SoundContext);
}

/**
 * Web Audio API synthesizer for the White R2 launch sequence:
 * - Deep futuristic cyber-pad drone
 * - Sportbike inline rev sweep (left -> right acceleration -> brake settle)
 * - Optional drop-in: place `/public/audio/intro.mp3` if you want a custom track.
 */
export function SoundProvider({ children }: { children: React.ReactNode }) {
  const [muted, setMuted] = useState(false);
  const ctxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);

  const ensureAudioContext = useCallback(() => {
    if (typeof window === "undefined") return null;
    if (!ctxRef.current) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return null;
      const ctx = new AudioCtx();
      const master = ctx.createGain();
      master.gain.value = muted ? 0 : 0.45;
      master.connect(ctx.destination);
      ctxRef.current = ctx;
      masterGainRef.current = master;
    }
    if (ctxRef.current.state === "suspended") {
      ctxRef.current.resume().catch(() => {});
    }
    return ctxRef.current;
  }, [muted]);

  useEffect(() => {
    if (masterGainRef.current && ctxRef.current) {
      masterGainRef.current.gain.setTargetAtTime(
        muted ? 0 : 0.45,
        ctxRef.current.currentTime,
        0.08
      );
    }
  }, [muted]);

  const toggleMute = useCallback(() => {
    setMuted((prev) => !prev);
  }, []);

  const playCinematicLaunch = useCallback(() => {
    const ctx = ensureAudioContext();
    const master = masterGainRef.current;
    if (!ctx || !master) return;

    const now = ctx.currentTime;

    // 1. Futuristic sub-bass & cyber synth swell (4.2s)
    const padOsc1 = ctx.createOscillator();
    const padOsc2 = ctx.createOscillator();
    const padFilter = ctx.createBiquadFilter();
    const padGain = ctx.createGain();

    padOsc1.type = "sawtooth";
    padOsc2.type = "triangle";
    padOsc1.frequency.setValueAtTime(55, now); // A1
    padOsc2.frequency.setValueAtTime(110.5, now); // A2 detuned

    padFilter.type = "lowpass";
    padFilter.frequency.setValueAtTime(180, now);
    padFilter.frequency.exponentialRampToValueAtTime(1100, now + 1.8);
    padFilter.frequency.exponentialRampToValueAtTime(260, now + 4.0);

    padGain.gain.setValueAtTime(0.001, now);
    padGain.gain.linearRampToValueAtTime(0.32, now + 0.6);
    padGain.gain.exponentialRampToValueAtTime(0.001, now + 4.3);

    padOsc1.connect(padFilter);
    padOsc2.connect(padFilter);
    padFilter.connect(padGain);
    padGain.connect(master);

    padOsc1.start(now);
    padOsc2.start(now);
    padOsc1.stop(now + 4.4);
    padOsc2.stop(now + 4.4);

    // 2. Sportbike engine rev + gear-shift acceleration + brake settle (3.0s)
    const engineOsc = ctx.createOscillator();
    const engineSub = ctx.createOscillator();
    const engineFilter = ctx.createBiquadFilter();
    const engineGain = ctx.createGain();

    engineOsc.type = "sawtooth";
    engineSub.type = "square";

    // Idle -> hard rev up -> shift dip -> top pull -> brake down
    engineOsc.frequency.setValueAtTime(75, now);
    engineOsc.frequency.exponentialRampToValueAtTime(215, now + 0.95);
    engineOsc.frequency.exponentialRampToValueAtTime(165, now + 1.15);
    engineOsc.frequency.exponentialRampToValueAtTime(290, now + 2.05);
    engineOsc.frequency.exponentialRampToValueAtTime(88, now + 3.0);

    engineSub.frequency.setValueAtTime(37.5, now);
    engineSub.frequency.exponentialRampToValueAtTime(107.5, now + 0.95);
    engineSub.frequency.exponentialRampToValueAtTime(82.5, now + 1.15);
    engineSub.frequency.exponentialRampToValueAtTime(145, now + 2.05);
    engineSub.frequency.exponentialRampToValueAtTime(44, now + 3.0);

    engineFilter.type = "bandpass";
    engineFilter.frequency.setValueAtTime(360, now);
    engineFilter.frequency.exponentialRampToValueAtTime(980, now + 2.0);
    engineFilter.frequency.exponentialRampToValueAtTime(240, now + 3.0);
    engineFilter.Q.value = 1.6;

    engineGain.gain.setValueAtTime(0.001, now);
    engineGain.gain.linearRampToValueAtTime(0.28, now + 0.25);
    engineGain.gain.setValueAtTime(0.32, now + 2.0);
    engineGain.gain.exponentialRampToValueAtTime(0.001, now + 3.15);

    engineOsc.connect(engineFilter);
    engineSub.connect(engineFilter);
    engineFilter.connect(engineGain);
    engineGain.connect(master);

    engineOsc.start(now);
    engineSub.start(now);
    engineOsc.stop(now + 3.2);
    engineSub.stop(now + 3.2);

    // 3. Subtle whoosh / tire smoke noise burst
    const bufferSize = ctx.sampleRate * 2.6;
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      output[i] = Math.random() * 2 - 1;
    }
    const noise = ctx.createBufferSource();
    noise.buffer = noiseBuffer;

    const noiseFilter = ctx.createBiquadFilter();
    noiseFilter.type = "bandpass";
    noiseFilter.frequency.setValueAtTime(400, now);
    noiseFilter.frequency.exponentialRampToValueAtTime(1400, now + 1.5);
    noiseFilter.frequency.exponentialRampToValueAtTime(300, now + 2.5);

    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0.001, now);
    noiseGain.gain.linearRampToValueAtTime(0.11, now + 0.9);
    noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 2.6);

    noise.connect(noiseFilter);
    noiseFilter.connect(noiseGain);
    noiseGain.connect(master);
    noise.start(now);
  }, [ensureAudioContext]);

  return (
    <SoundContext.Provider value={{ muted, toggleMute, playCinematicLaunch }}>
      {children}
    </SoundContext.Provider>
  );
}
