"use client";

import Image from "next/image";
import PauseIcon from "@/public/asserts/pause.svg";
import PlayIcon from "@/public/asserts/play.svg";
import NextIcon from "@/public/asserts/skip-forward.svg";
import PreviousIcon from "@/public/asserts/skip-back.svg";
import { useMusic } from "../context/MusicContext";

const formatTime = (seconds: number) => {
  if (!Number.isFinite(seconds)) return "0:00";
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = Math.floor(seconds % 60);
  return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`;
};

const LeftSide = () => {
  const {
    selectedSong,
    isPlaying,
    currentTime,
    duration,
    togglePlay,
    playNext,
    playPrevious,
    seek,
  } = useMusic();

  return (
    <div className="flex w-1/2 items-center justify-center text-slate-900 dark:text-slate-100">
      <div className="flex w-full items-center justify-center">
        <div className="flex h-[80vh] w-3/4 flex-col items-center justify-center gap-5 rounded-3xl border border-slate-200 bg-white p-10 shadow-xl shadow-slate-200/60 transition-colors dark:border-slate-800 dark:bg-[#0d1728] dark:shadow-black/20">
          <div className="relative flex items-center justify-center">
            <div className="absolute size-56 animate-spin-slow rounded-full bg-[conic-gradient(#5B7CFF,#55D6A9,#5B7CFF)]" />

            <div className="absolute size-53.5 rounded-full bg-white dark:bg-[#0d1728]" />

            <div className="relative flex size-50 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800">
              <Image
                loading="eager"
                src="/images/music-man.png"
                className="h-auto w-auto"
                alt="Music"
                width={100}
                height={100}
              />
            </div>
          </div>
          <div className="w-full">
            <input
              className="w-full cursor-pointer accent-blue-600"
              type="range"
              min={0}
              max={duration || 0}
              step={0.1}
              value={Math.min(currentTime, duration || 0)}
              onChange={(event) => seek(Number(event.target.value))}
              disabled={!selectedSong}
              aria-label="Song progress"
            />
            <div className="flex w-full items-center justify-between text-slate-500 dark:text-slate-400">
              <span>{formatTime(currentTime)}</span>
              <span>{formatTime(duration)}</span>
            </div>
          </div>

          <h1 className="max-w-full text-center text-2xl font-bold text-slate-950 dark:text-white">
            {selectedSong?.name?.replace(/\.[^.]+$/, "") ?? "Select a song"}
          </h1>
          <h3
            className={`text-base text-green-500 ${!isPlaying && "text-red-400"}`}
          >
            {isPlaying ? "Now playing" : "Stopped"}
          </h3>
          <div className="flex w-1/2 items-center justify-between py-10 text-slate-700 dark:text-slate-100">
            <button
              type="button"
              onClick={playPrevious}
              aria-label="Previous song"
            >
              <PreviousIcon className="scale-150 cursor-pointer" />
            </button>
            <button
              type="button"
              onClick={togglePlay}
              aria-label={isPlaying ? "Pause" : "Play"}
            >
              {isPlaying ? (
                <PauseIcon className="scale-150 cursor-pointer" />
              ) : (
                <PlayIcon className="scale-150 cursor-pointer" />
              )}
            </button>
            <button type="button" onClick={playNext} aria-label="Next song">
              <NextIcon className="scale-150 cursor-pointer" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LeftSide;
