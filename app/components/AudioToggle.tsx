"use client";
import { memo, useRef, useState } from "react";

// Aarti audio on/off. preload="none": file tabhi download hoti hai jab koi play dabaye.
function AudioToggle({ src, label = "▶ आरती सुनें" }: { src: string; label?: string }) {
  const ref = useRef<HTMLAudioElement>(null);
  const [on, setOn] = useState(false);

  const toggle = () => {
    const a = ref.current;
    if (!a) return;
    if (a.paused) a.play().catch(() => setOn(false));
    else a.pause();
  };

  return (
    <>
      <audio ref={ref} src={src} preload="none" onPlay={() => setOn(true)} onPause={() => setOn(false)} />
      <button
        onClick={toggle}
        aria-pressed={on}
        className={`cursor-pointer rounded-full border border-gold px-3 py-1.5 text-sm font-bold whitespace-nowrap transition active:scale-95 ${on ? "bg-gold text-maroon" : "bg-black/30 text-[#ffe9a8]"}`}
      >
        {on ? "❚❚ बंद करें" : label}
      </button>
    </>
  );
}

export default memo(AudioToggle);
