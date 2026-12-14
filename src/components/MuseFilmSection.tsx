"use client";

import React, { useState, useRef, useEffect } from "react";
import { ArrowUpRight, Volume2, VolumeX } from "lucide-react";
import { MUSE_FILM_COLUMNS } from "@/data/catalog";

export default function MuseFilmSection() {
  const [soundOn, setSoundOn] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);

  const stopAudio = () => {
    if (masterGainRef.current && audioCtxRef.current) {
      masterGainRef.current.gain.exponentialRampToValueAtTime(
        0.0001,
        audioCtxRef.current.currentTime + 0.35
      );
    }
    setTimeout(() => {
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
        audioCtxRef.current = null;
        masterGainRef.current = null;
      }
    }, 380);
  };

  const startAmbientTanpura = () => {
    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return;

    const ctx = new AudioContextClass();
    const master = ctx.createGain();
    master.gain.setValueAtTime(0.001, ctx.currentTime);
    master.gain.exponentialRampToValueAtTime(0.09, ctx.currentTime + 1.1);
    master.connect(ctx.destination);

    // Warm heritage Sa-Pa-Sa harmonic drone
    const freqs = [130.81, 196.0, 261.63, 329.63];
    freqs.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const g = ctx.createGain();

      osc.type = idx % 2 === 0 ? "sine" : "triangle";
      osc.frequency.value = f;
      filter.type = "lowpass";
      filter.frequency.value = 620;

      g.gain.value = idx === 0 ? 0.4 : 0.2;
      osc.connect(filter);
      filter.connect(g);
      g.connect(master);
      osc.start();
    });

    audioCtxRef.current = ctx;
    masterGainRef.current = master;
  };

  const toggleSound = () => {
    if (soundOn) {
      stopAudio();
      setSoundOn(false);
    } else {
      startAmbientTanpura();
      setSoundOn(true);
    }
  };

  useEffect(() => {
    return () => {
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, []);

  const leftList = [...MUSE_FILM_COLUMNS.left, ...MUSE_FILM_COLUMNS.left];
  const rightList = [...MUSE_FILM_COLUMNS.right, ...MUSE_FILM_COLUMNS.right];

  return (
    <section
      id="muse-film"
      className="relative w-full overflow-hidden bg-white py-20 lg:py-28 border-t border-[#F0EAE1]"
    >
      {/* Left Scrolling Lifestyle Column */}
      <div className="pointer-events-none hidden lg:block absolute left-6 xl:left-10 top-0 bottom-0 w-[200px] xl:w-[236px] overflow-hidden">
        <div className="animate-scroll-up flex flex-col gap-5">
          {leftList.map((src, i) => (
            <div
              key={`left-col-${i}`}
              className="overflow-hidden rounded-2xl shadow-[0_10px_28px_rgba(0,0,0,0.08)]"
            >
              <img
                src={src}
                alt="NOOLAM lifestyle portrait"
                className="h-[260px] xl:h-[295px] w-full object-cover"
              />
            </div>
          ))}
        </div>
        <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-white via-white/80 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-white via-white/80 to-transparent" />
      </div>

      {/* Right Scrolling Lifestyle Column */}
      <div className="pointer-events-none hidden lg:block absolute right-6 xl:right-10 top-0 bottom-0 w-[200px] xl:w-[236px] overflow-hidden">
        <div className="animate-scroll-down flex flex-col gap-5">
          {rightList.map((src, i) => (
            <div
              key={`right-col-${i}`}
              className="overflow-hidden rounded-2xl shadow-[0_10px_28px_rgba(0,0,0,0.08)]"
            >
              <img
                src={src}
                alt="NOOLAM editorial drape"
                className="h-[260px] xl:h-[295px] w-full object-cover"
              />
            </div>
          ))}
        </div>
        <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-white via-white/80 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-white via-white/80 to-transparent" />
      </div>

      {/* Center Stage */}
      <div className="relative z-10 mx-auto max-w-[820px] px-6 text-center">
        <div className="mb-2.5 inline-flex items-center gap-2.5">
          <span className="h-[1.5px] w-5 bg-[#C59B3E]" />
          <span className="text-[11px] font-semibold tracking-[0.22em] text-[#78716C] uppercase">
            The Muse Film
          </span>
        </div>

        <h2 className="text-[38px] sm:text-[50px] lg:text-[56px] font-extrabold leading-[1.06] tracking-[-0.025em] text-[#141210]">
          Feel the <span className="text-maroon-gold">drape</span>
        </h2>

        {/* 16:9 Cinema Frame with Thin Gold Border & Corner Brackets */}
        <div className="relative mx-auto mt-8 p-2.5 sm:p-3.5">
          {/* 4 Corner Gold Brackets */}
          <span className="pointer-events-none absolute top-0 left-0 h-5 w-5 border-t-[1.5px] border-l-[1.5px] border-[#C59B3E]" />
          <span className="pointer-events-none absolute top-0 right-0 h-5 w-5 border-t-[1.5px] border-r-[1.5px] border-[#C59B3E]" />
          <span className="pointer-events-none absolute bottom-0 left-0 h-5 w-5 border-b-[1.5px] border-l-[1.5px] border-[#C59B3E]" />
          <span className="pointer-events-none absolute bottom-0 right-0 h-5 w-5 border-b-[1.5px] border-r-[1.5px] border-[#C59B3E]" />

          <div className="relative aspect-video w-full overflow-hidden rounded-[10px] border border-[#E5DEC9] bg-[#1C0C0E] shadow-[0_24px_60px_rgba(0,0,0,0.16)]">
            <img
              src="/images/film/muse-film.jpg"
              alt="NOOLAM Muse Film — Feel the drape"
              className="animate-ken-burns h-full w-full object-cover"
            />

            {/* Subtle cinematic film vignette */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/10" />

            {/* Sound Off / Sound On Pill */}
            <button
              type="button"
              onClick={toggleSound}
              className="absolute bottom-4 left-1/2 -translate-x-1/2 inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#1B090C]/75 px-4 py-1.5 text-[11px] font-semibold tracking-[0.18em] text-[#FAF5EB] uppercase backdrop-blur-md transition hover:bg-[#7A1224] cursor-pointer"
            >
              {soundOn ? (
                <>
                  <Volume2 className="h-3.5 w-3.5 text-[#E5C377]" />
                  <span>Sound on</span>
                </>
              ) : (
                <>
                  <VolumeX className="h-3.5 w-3.5 text-[#E5C377]" />
                  <span>Sound off</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Maroon CTA Button */}
        <div className="mt-7">
          <a
            href="#the-rack"
            className="group inline-flex items-center gap-3 rounded-full bg-[#7A1224] py-2.5 pl-6 pr-2.5 text-[14px] font-semibold text-white shadow-[0_14px_30px_rgba(122,18,36,0.28)] transition hover:bg-[#93182E]"
          >
            <span>Purchase the Collection</span>
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#7A1224] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
