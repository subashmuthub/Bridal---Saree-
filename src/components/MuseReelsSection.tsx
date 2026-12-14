"use client";

import React, { useState, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, Pause, Play, Volume2, VolumeX, X } from "lucide-react";
import { MUSE_REELS, MuseReelItem } from "@/data/catalog";

export default function MuseReelsSection() {
  // Default to index 3 ("REEL 04 · Pachai Pattu") to match showcase screenshot
  const [activeIndex, setActiveIndex] = useState(3);
  const [isPaused, setIsPaused] = useState(false);
  const [progress, setProgress] = useState(35);
  const [fullscreenReel, setFullscreenReel] = useState<MuseReelItem | null>(null);
  const [fsMuted, setFsMuted] = useState(false);

  const audioCtxRef = useRef<AudioContext | null>(null);

  const stepReel = (delta: number) => {
    const len = MUSE_REELS.length;
    setActiveIndex((prev) => ((prev + delta) % len + len) % len);
    setProgress(0);
  };

  useEffect(() => {
    if (isPaused || fullscreenReel) return;
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          stepReel(1);
          return 0;
        }
        return prev + 1.5;
      });
    }, 120);
    return () => clearInterval(interval);
  }, [isPaused, fullscreenReel]);

  const startReelSound = () => {
    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return;
    if (audioCtxRef.current) audioCtxRef.current.close().catch(() => {});

    const ctx = new AudioContextClass();
    const master = ctx.createGain();
    master.gain.setValueAtTime(0.001, ctx.currentTime);
    master.gain.exponentialRampToValueAtTime(0.08, ctx.currentTime + 0.8);
    master.connect(ctx.destination);

    [146.83, 220.0, 293.66].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = i === 0 ? "sine" : "triangle";
      osc.frequency.value = freq;
      g.gain.value = i === 0 ? 0.45 : 0.18;
      osc.connect(g);
      g.connect(master);
      osc.start();
    });
    audioCtxRef.current = ctx;
  };

  const closeFullscreen = () => {
    setFullscreenReel(null);
    if (audioCtxRef.current) {
      audioCtxRef.current.close().catch(() => {});
      audioCtxRef.current = null;
    }
  };

  const openFullscreen = (reel: MuseReelItem) => {
    setFullscreenReel(reel);
    setFsMuted(false);
    startReelSound();
  };

  const toggleFsMute = () => {
    if (fsMuted) {
      startReelSound();
      setFsMuted(false);
    } else {
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
        audioCtxRef.current = null;
      }
      setFsMuted(true);
    }
  };

  useEffect(() => {
    return () => {
      if (audioCtxRef.current) audioCtxRef.current.close().catch(() => {});
    };
  }, []);

  // Build 7 visible slots around activeIndex (-3 .. +3) wrapping cleanly across the 5 reels
  const slots = [-3, -2, -1, 0, 1, 2, 3];

  return (
    <section
      id="muse-reels"
      className="w-full overflow-hidden bg-white py-20 lg:py-24 border-t border-[#F0EAE1]"
    >
      <div className="mx-auto max-w-[1380px] px-6 sm:px-10">
        {/* Header Row */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="mb-2.5 flex items-center gap-2.5">
              <span className="h-[1.5px] w-5 bg-[#C59B3E]" />
              <span className="text-[11px] font-semibold tracking-[0.22em] text-[#78716C] uppercase">
                The Muse Reels
              </span>
            </div>
            <h2 className="text-[38px] sm:text-[50px] lg:text-[54px] font-extrabold leading-[1.06] tracking-[-0.025em] text-[#141210]">
              Silk, <span className="text-gold-maroon">in motion.</span>
            </h2>
          </div>

          <div className="flex flex-col items-start md:items-end gap-4">
            <p className="max-w-[390px] text-[13.5px] leading-relaxed text-[#57534E] md:text-right">
              Five drapes filmed the way they are lived in — lamp rooms, temple
              lanes, a morning by the sea. Tap the centre reel to watch it full
              screen, with sound.
            </p>

            {/* Controls: Prev, Pause, Next */}
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => stepReel(-1)}
                aria-label="Previous reel"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E5DEC9] bg-white text-[#292524] transition hover:border-[#141210] cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => setIsPaused((p) => !p)}
                aria-label={isPaused ? "Play reels" : "Pause reels"}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1C1412] text-white shadow-md transition hover:bg-[#7A1224] cursor-pointer"
              >
                {isPaused ? <Play className="h-4 w-4 ml-0.5" /> : <Pause className="h-4 w-4" />}
              </button>

              <button
                type="button"
                onClick={() => stepReel(1)}
                aria-label="Next reel"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E5DEC9] bg-white text-[#292524] transition hover:border-[#141210] cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 3D Curved Arc Stage */}
      <div className="relative mx-auto mt-10 h-[430px] sm:h-[470px] w-full max-w-[1460px] flex items-center justify-center overflow-hidden">
        {slots.map((offset) => {
          const len = MUSE_REELS.length;
          const reelIdx = ((activeIndex + offset) % len + len) % len;
          const reel = MUSE_REELS[reelIdx];
          const abs = Math.abs(offset);
          const isCenter = offset === 0;

          // Curved concave 3D positioning
          const translateX = offset * 208;
          const translateY = -Math.pow(abs, 1.4) * 7;
          const rotateY = -offset * 14;
          const scale = isCenter ? 1.05 : abs === 1 ? 0.88 : abs === 2 ? 0.72 : 0.56;
          const zIndex = 40 - abs * 10;
          const opacity = isCenter ? 1 : abs === 1 ? 0.96 : abs === 2 ? 0.88 : 0.72;

          return (
            <button
              key={`slot-${offset}-${reel.id}`}
              type="button"
              onClick={() => {
                if (isCenter) {
                  openFullscreen(reel);
                } else {
                  setActiveIndex(reelIdx);
                  setProgress(0);
                }
              }}
              style={{
                transform: `perspective(1200px) translate3d(${translateX}px, ${translateY}px, 0) rotateY(${rotateY}deg) scale(${scale})`,
                zIndex,
                opacity,
              }}
              aria-label={isCenter ? `Watch ${reel.title} full screen` : `Focus ${reel.title}`}
              className="group absolute h-[370px] w-[224px] sm:h-[395px] sm:w-[238px] overflow-hidden rounded-[20px] bg-[#16100E] shadow-[0_24px_45px_rgba(0,0,0,0.22)] transition-all duration-500 ease-out focus:outline-none cursor-pointer"
            >
              <img
                src={reel.image}
                alt={reel.title}
                draggable={false}
                className={`h-full w-full object-cover transition-transform duration-700 ${
                  isCenter && !isPaused ? "scale-[1.04]" : "group-hover:scale-105"
                }`}
              />

              {/* Top & Bottom Dark Readability Scrims */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/55 via-transparent to-black/80" />

              {/* Top Row: Reel Number + Duration */}
              <div className="absolute top-3.5 inset-x-3.5 flex items-center justify-between text-[10px] font-semibold tracking-[0.14em] text-white uppercase">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-black/45 px-2.5 py-1 backdrop-blur-sm">
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      isCenter ? "bg-[#EF4444] animate-pulse" : "bg-[#E5C377]"
                    }`}
                  />
                  {reel.reelNumber}
                </span>
                <span className="text-white/90">{reel.duration}</span>
              </div>

              {/* Center Play Button (Center Card Only) */}
              {isCenter && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#FAF6EE]/90 text-[#141210] shadow-xl backdrop-blur-sm transition-transform duration-300 group-hover:scale-110">
                    <Play className="h-5 w-5 fill-[#141210] ml-0.5" />
                  </span>
                </div>
              )}

              {/* Bottom Metadata */}
              <div className="absolute bottom-4 inset-x-4 text-left">
                <p className="text-[9.5px] font-bold tracking-[0.16em] text-[#E5C377] uppercase">
                  {reel.fabric}
                </p>
                <p className="mt-0.5 text-[18px] font-bold leading-tight text-white">
                  {reel.title}
                </p>
                <p className="mt-0.5 text-[11px] text-white/80">{reel.location}</p>

                {/* Gold Progress Bar on Center Reel */}
                {isCenter && (
                  <div className="mt-2.5 h-[2.5px] w-full overflow-hidden rounded-full bg-white/25">
                    <div
                      className="h-full bg-[#E5C377] transition-all duration-150"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* Fullscreen Reel Viewer Modal */}
      {fullscreenReel && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={fullscreenReel.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/92 p-4 backdrop-blur-md"
        >
          <button
            type="button"
            onClick={closeFullscreen}
            aria-label="Close full screen reel"
            className="fixed top-6 right-6 z-50 flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/25 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>

          <div className="relative aspect-[9/16] h-[85vh] max-h-[760px] overflow-hidden rounded-[24px] border border-[#E5C377]/35 bg-[#120A09] shadow-2xl">
            <img
              src={fullscreenReel.image}
              alt={fullscreenReel.title}
              className="animate-ken-burns h-full w-full object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/85" />

            <div className="absolute top-4 inset-x-4 flex items-center justify-between text-white">
              <span className="inline-flex items-center gap-2 rounded-full bg-black/50 px-3 py-1 text-[11px] font-semibold tracking-[0.16em] uppercase">
                <span className="h-2 w-2 rounded-full bg-[#EF4444] animate-pulse" />
                {fullscreenReel.reelNumber} · {fullscreenReel.duration}
              </span>
              <button
                type="button"
                onClick={toggleFsMute}
                aria-label={fsMuted ? "Unmute" : "Mute"}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-black/50 text-white hover:bg-black/75 cursor-pointer"
              >
                {fsMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4 text-[#E5C377]" />}
              </button>
            </div>

            <div className="absolute bottom-6 inset-x-6 text-white">
              <p className="text-[11px] font-bold tracking-[0.18em] text-[#E5C377] uppercase">
                {fullscreenReel.fabric} · {fullscreenReel.location}
              </p>
              <h3 className="mt-1 text-[26px] font-extrabold">{fullscreenReel.title}</h3>
              <p className="mt-2 text-[13px] leading-relaxed text-white/85">
                {fullscreenReel.story}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
