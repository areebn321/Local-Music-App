"use client";

import Image from "next/image";
import { useMusic } from "../context/MusicContext";
import MusicCard from "./MusicCard";

const RightSide = () => {
  const { songs, selectedSong, playSong, renameSong } = useMusic();

  return (
    <div className="flex w-1/2 items-center justify-center text-slate-900 dark:text-slate-100">
      <div className="flex w-full items-center justify-center">
        <div className="flex min-h-[70vh] w-3/4 flex-col items-center justify-center gap-5 rounded-3xl border border-slate-200 bg-white p-10 shadow-xl shadow-slate-200/60 transition-colors dark:border-slate-800 dark:bg-[#0d1728] dark:shadow-black/20">
          <div className="flex size-20 items-center justify-center rounded-full bg-slate-100 ring-1 ring-slate-200 dark:bg-slate-800 dark:ring-slate-700">
            <Image
              src="/images/music-man.png"
              alt="Music"
              width={30}
              height={30}
            />
          </div>
          <h1 className="text-center text-xl font-bold text-slate-950 dark:text-white">
            {selectedSong?.name?.replace(/\.[^.]+$/, "") ?? "Select a song"}
          </h1>
          <div className="no-scrollbar flex h-80 w-full flex-col gap-1 overflow-y-auto overflow-x-hidden">
            {songs.map((song, index) => (
              <MusicCard
                key={song.name}
                onClick={() => void playSong(song)}
                onRename={(name) => renameSong(song, name)}
                heading={song.name}
                time={song.duration}
                srNum={index + 1}
                isActive={selectedSong?.name === song.name}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RightSide;
