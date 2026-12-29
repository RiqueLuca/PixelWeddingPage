"use client";

import { useEffect, useRef, useState } from "react";
import { audio } from "@/lib/assets";

/**
 * Fixed pixel button that plays/pauses looping ambient music.
 * The music tries to start on its own as soon as the page loads. Browsers block
 * autoplay-with-sound until the first user gesture, so if that initial attempt
 * is rejected we retry on the first interaction (pointer/touch/key/scroll).
 * The person can mute at any time with the button. Missing file = disabled.
 */
export default function MusicToggle() {
  const ref = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [available, setAvailable] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.volume = 0.35;

    let done = false;
    const events = ["pointerdown", "touchstart", "keydown", "scroll"] as const;
    const removeListeners = () => {
      events.forEach((ev) => window.removeEventListener(ev, tryStart));
    };
    async function tryStart() {
      const node = ref.current;
      if (done || !node) return;
      try {
        await node.play();
        done = true;
        setPlaying(true);
        removeListeners();
      } catch {
        // autoplay still blocked — keep waiting for the next gesture
      }
    }

    // attempt immediately; if blocked, the listeners pick up the first gesture
    tryStart();
    events.forEach((ev) =>
      window.addEventListener(ev, tryStart, { passive: true })
    );

    return removeListeners;
  }, []);

  const toggle = async () => {
    const el = ref.current;
    if (!el) return;
    try {
      if (playing) {
        el.pause();
        setPlaying(false);
      } else {
        await el.play();
        setPlaying(true);
      }
    } catch {
      setAvailable(false);
    }
  };

  return (
    <>
      <audio
        ref={ref}
        src={audio.ambient}
        loop
        preload="auto"
        onError={() => setAvailable(false)}
      />
      <button
        onClick={toggle}
        disabled={!available}
        aria-label={playing ? "Pausar música" : "Tocar música"}
        title={
          available
            ? playing
              ? "Pausar música"
              : "Tocar música ambiente"
            : "Música indisponível (adicione public/audio/ambient.mp3)"
        }
        className="font-display fixed right-3 top-3 z-[60] flex items-center gap-2 border-2 border-night-deep bg-night-soft/90 px-3 py-2 text-[0.55rem] text-gold-soft shadow-pixel-sm backdrop-blur-sm transition-transform hover:translate-y-[1px] disabled:opacity-40 sm:right-5 sm:top-5 sm:text-[0.65rem]"
      >
        <span className="text-base leading-none">
          {available ? (playing ? "🔊" : "🔈") : "🔇"}
        </span>
        <span className="hidden sm:inline">
          {playing ? "SOM ON" : "SOM OFF"}
        </span>
      </button>
    </>
  );
}
