import { memo } from "react";

// Shapes ek hi baar banti hain (module level), har render par nahi.
const shapes = (
  <>
      {[192, 172, 120, 80, 40].map((r) => (
        <circle key={r} r={r} />
      ))}
      {Array.from({ length: 24 }, (_, i) => (
        <g key={i} transform={`rotate(${i * 15})`}>
          <path d="M0 -190 C14 -165 14 -140 0 -120 C-14 -140 -14 -165 0 -190Z" />
          <path d="M0 -120 C10 -105 10 -92 0 -80 C-10 -92 -10 -105 0 -120Z" />
          <circle cy="-198" r="2" />
        </g>
      ))}
      {Array.from({ length: 12 }, (_, i) => (
        <path key={i} transform={`rotate(${i * 30})`} d="M0 -80 L8 -60 L0 -40 L-8 -60Z" />
      ))}
  </>
);

function Mandala({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="-200 -200 400 400" fill="none" stroke="currentColor" strokeWidth=".6" className={className} aria-hidden>
      {shapes}
    </svg>
  );
}

export default memo(Mandala);
