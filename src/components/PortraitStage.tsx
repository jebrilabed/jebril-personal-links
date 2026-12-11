"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";

type PortraitStageProps = {
  src: string;
  name: string;
};

export function PortraitStage({ src, name }: PortraitStageProps) {
  const [failed, setFailed] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const imgRef = useRef<HTMLImageElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const initials = name
    .split(" ")
    .map((w) => w[0])
    .join("");

  useEffect(() => {
    const el = imgRef.current;
    if (el?.complete && el.naturalWidth === 0) setFailed(true);
  }, []);

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: nx * 8, y: ny * 8 });
  };

  const handlePointerLeave = () => setTilt({ x: 0, y: 0 });

  return (
    <div
      ref={stageRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="group relative mx-auto w-full max-w-[17.5rem] sm:max-w-[20rem] lg:max-w-[23rem]"
    >
      {/* Architectural frame */}
      <div className="relative overflow-hidden rounded-2xl border border-white/[0.09] bg-card/75 p-4 sm:p-5">
        {/* Corner registration brackets */}
        <span aria-hidden="true" className="pointer-events-none absolute left-2.5 top-2.5 h-3 w-3 border-l border-t border-cyan/70" />
        <span aria-hidden="true" className="pointer-events-none absolute right-2.5 top-2.5 h-3 w-3 border-r border-t border-orange/70" />
        <span aria-hidden="true" className="pointer-events-none absolute bottom-2.5 left-2.5 h-3 w-3 border-b border-l border-orange/70" />
        <span aria-hidden="true" className="pointer-events-none absolute bottom-2.5 right-2.5 h-3 w-3 border-b border-r border-cyan/70" />

        {/* Top micro-readout */}
        <div className="mb-3 flex items-center justify-between font-mono text-[0.625rem] uppercase tracking-[0.16em] text-mute/80">
          <span>PORTRAIT // 01</span>
          <span className="text-cyan/90">768×768</span>
        </div>

        {/* Central circular aperture with subtle technical reticle */}
        <div className="relative mx-auto aspect-square w-full max-w-[16.5rem] sm:max-w-[18rem]">
          {/* Rotating hairline degree ring */}
          <svg
            aria-hidden="true"
            viewBox="0 0 200 200"
            className="reticle-spin pointer-events-none absolute -inset-2 size-[calc(100%+1rem)] text-white/15"
          >
            <circle
              cx="100"
              cy="100"
              r="96"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.6"
              strokeDasharray="2 6"
            />
            <circle
              cx="100"
              cy="100"
              r="89"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.5"
              strokeDasharray="18 10 2 10"
              opacity="0.6"
            />
          </svg>

          {/* Subtle crosshair axis lines */}
          <span aria-hidden="true" className="pointer-events-none absolute left-1/2 top-0 h-2.5 w-px -translate-x-1/2 bg-cyan/50" />
          <span aria-hidden="true" className="pointer-events-none absolute bottom-0 left-1/2 h-2.5 w-px -translate-x-1/2 bg-orange/50" />
          <span aria-hidden="true" className="pointer-events-none absolute left-0 top-1/2 h-px w-2.5 -translate-y-1/2 bg-cyan/50" />
          <span aria-hidden="true" className="pointer-events-none absolute right-0 top-1/2 h-px w-2.5 -translate-y-1/2 bg-orange/50" />

          {/* Portrait image — preserves original facial features, 1:1 aspect, zero distortion */}
          <div
            className="relative grid size-full place-items-center overflow-hidden rounded-full bg-[#060A15] ring-1 ring-white/10 transition-transform duration-300 ease-out"
            style={{
              transform: `translate3d(${tilt.x}px, ${tilt.y}px, 0)`,
            }}
          >
            {failed ? (
              <span role="img" aria-label={name} className="font-display text-4xl font-extrabold tracking-tight text-cyan">
                {initials}
              </span>
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                ref={imgRef}
                src={src}
                alt={`${name} — portrait`}
                width={768}
                height={768}
                fetchPriority="high"
                className="size-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                onError={() => setFailed(true)}
              />
            )}
          </div>
        </div>

        {/* Bottom identity footer inside frame */}
        <div className="mt-3.5 flex items-center justify-between border-t border-white/[0.07] pt-2.5 font-mono text-[0.625rem] uppercase tracking-[0.14em] text-mute">
          <span>ID // {name.toUpperCase()}</span>
          <span className="flex items-center gap-1.5 text-paper/80">
            <span className="inline-block size-1.5 rounded-full bg-cyan" />
            DEV · AI
          </span>
        </div>
      </div>
    </div>
  );
}
