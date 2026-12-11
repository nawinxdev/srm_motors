"use client";

import { useCallback, useEffect, useRef, useState } from "react";

interface BikeSpin360Props {
  bikeName: string;
  frames: string[];
}

export default function BikeSpin360({ bikeName, frames }: BikeSpin360Props) {
  const total = frames.length;
  const [frameIdx, setFrameIdx] = useState(0);
  const [dragging, setDragging] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const positionRef = useRef(0);
  const velocityRef = useRef(0);
  const lastXRef = useRef(0);
  const lastTimeRef = useRef(0);
  const draggingRef = useRef(false);
  const rafRef = useRef<number>(0);

  const wrapFrame = useCallback(
    (idx: number) => ((Math.round(idx) % total) + total) % total,
    [total]
  );

  // Preload all extracted 360° frames into browser cache
  useEffect(() => {
    const preloaded: HTMLImageElement[] = [];
    for (const src of frames) {
      const img = new window.Image();
      img.decoding = "async";
      img.src = src;
      preloaded.push(img);
    }
    return () => {
      preloaded.length = 0;
    };
  }, [frames]);

  // Smooth free-flow inertia after drag release
  const startInertia = useCallback(() => {
    cancelAnimationFrame(rafRef.current);
    const step = () => {
      if (draggingRef.current) return;
      velocityRef.current *= 0.92;
      if (Math.abs(velocityRef.current) < 0.01) {
        velocityRef.current = 0;
        return;
      }
      positionRef.current += velocityRef.current;
      setFrameIdx(wrapFrame(positionRef.current));
      rafRef.current = requestAnimationFrame(step);
    };
    rafRef.current = requestAnimationFrame(step);
  }, [wrapFrame]);

  useEffect(() => {
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    cancelAnimationFrame(rafRef.current);
    e.currentTarget.setPointerCapture(e.pointerId);
    draggingRef.current = true;
    setDragging(true);
    velocityRef.current = 0;
    lastXRef.current = e.clientX;
    lastTimeRef.current = performance.now();
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    const now = performance.now();
    const width = containerRef.current?.offsetWidth || 480;
    const dx = e.clientX - lastXRef.current;
    const dt = Math.max(8, now - lastTimeRef.current);

    const frameDelta = (dx / (width * 0.7)) * total;
    positionRef.current += frameDelta;
    velocityRef.current = (frameDelta / dt) * 16;
    setFrameIdx(wrapFrame(positionRef.current));

    lastXRef.current = e.clientX;
    lastTimeRef.current = now;
  };

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {}
    draggingRef.current = false;
    setDragging(false);
    if (Math.abs(velocityRef.current) > 0.05) {
      startInertia();
    }
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      positionRef.current += 1;
      setFrameIdx(wrapFrame(positionRef.current));
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      positionRef.current -= 1;
      setFrameIdx(wrapFrame(positionRef.current));
    }
  };

  const angleDeg = Math.round((frameIdx / Math.max(1, total)) * 360);
  const currentSrc = frames[frameIdx] ?? frames[0];

  return (
    <div
      ref={containerRef}
      role="slider"
      tabIndex={0}
      aria-label={`${bikeName} 360 degree view`}
      aria-valuemin={0}
      aria-valuemax={360}
      aria-valuenow={angleDeg}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      onKeyDown={onKeyDown}
      className={`relative flex h-full w-full select-none items-center justify-center touch-pan-y outline-none ${
        dragging ? "cursor-grabbing" : "cursor-grab"
      }`}
    >
      {/* Subtle studio floor shadow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-10 bottom-2 h-8 rounded-full bg-black/45 blur-xl"
      />

      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={currentSrc}
        alt={`${bikeName} 360° view`}
        draggable={false}
        className="pointer-events-none h-full w-full object-contain p-3 drop-shadow-[0_22px_28px_rgba(0,0,0,0.7)]"
      />
    </div>
  );
}
