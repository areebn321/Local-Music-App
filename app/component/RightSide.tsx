"use client";
import Skeleton, { SkeletonTheme } from "react-loading-skeleton";

import "react-loading-skeleton/dist/skeleton.css";

import Image from "next/image";
import { useMusic } from "../context/MusicContext";
import MusicCard from "./MusicCard";
import { useMemo, useState } from "react";

const RightSide = () => {
  const { songs, selectedSong, playSong, renameSong } = useMusic();
  const [filterValue, setFilterValue] = useState("");
  const filteredSongs = useMemo(() => {
    return songs.filter((song) =>
      song.name.toLowerCase().includes(filterValue.toLowerCase()),
    );
  }, [songs, filterValue]);
  return (
    <div className="flex w-1/2 items-center justify-center text-slate-900 dark:text-slate-100">
      <div className="flex w-full items-center justify-center">
        <div className="flex h-[80vh] w-3/4 flex-col items-center justify-center gap-5 rounded-3xl border border-slate-200 bg-white p-10 shadow-xl shadow-slate-200/60 transition-colors dark:border-slate-800 dark:bg-[#0d1728] dark:shadow-black/20">
          <div className="flex size-20 items-center justify-center rounded-full bg-slate-100 ring-1 ring-slate-200 dark:bg-slate-800 dark:ring-slate-700">
            <Image
              src="/images/music-man.png"
              className="h-auto w-auto"
              loading="eager"
              alt="Music"
              width={30}
              height={30}
            />
          </div>
          <h1 className="text-center text-xl font-bold text-slate-950 dark:text-white">
            {selectedSong?.name?.replace(/\.[^.]+$/, "") ?? "Select a song"}
          </h1>
          <div className="w-full">
            <input
              type="text"
              placeholder="Search..."
              className="dark:bg-gray-900 dark:text-white w-full h-8 rounded-sm px-3 border-2 placeholder:text-gray-400"
              value={filterValue}
              onChange={(e) => setFilterValue(e.target.value)}
            />
          </div>
          <div className="no-scrollbar flex h-80 w-full flex-col gap-1 overflow-y-auto overflow-x-hidden">
            {songs.length === 0 ? (
              Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="w-full">
                  <SkeletonTheme baseColor="#090c29" highlightColor="#13428e">
                    <div className="w-full rounded-xl border py-3 px-3 text-slate-900 shadow-none dark:text-slate-100 border-slate-200 bg-slate-50 dark:border-slate-700/70 dark:bg-slate-800/80">
                      <div className="flex items-center gap-3">
                        <span className="shrink-0">
                          <Skeleton width={24} height={16} />
                        </span>
                        <div className="flex-1">
                          <Skeleton />
                        </div>
                        <div className="shrink-0">
                          <Skeleton width={50} />
                        </div>
                        {/* <div className="flex gap-1 shrink-0">
                          <Skeleton width={32} height={32} circle={true} />
                          <Skeleton width={32} height={32} circle={true} />
                        </div> */}
                      </div>
                    </div>
                  </SkeletonTheme>
                </div>
              ))
            ) : filteredSongs.length > 0 ? (
              filteredSongs.map((song, index) => (
                <MusicCard
                  key={song.name}
                  onClick={() => void playSong(song)}
                  onRename={(name) => renameSong(song, name)}
                  heading={song.name}
                  time={song.duration}
                  srNum={index + 1}
                  isActive={selectedSong?.name === song.name}
                />
              ))
            ) : (
              <div className="w-full text-center text-sm text-slate-500 dark:text-slate-400 py-4">
                No songs found
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RightSide;
