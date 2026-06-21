"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

export type Song = { name: string; duration: string };

type MusicContextValue = {
  songs: Song[];
  selectedSong: Song | null;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  playSong: (song: Song) => Promise<void>;
  togglePlay: () => void;
  playNext: () => void;
  playPrevious: () => void;
  seek: (time: number) => void;
  renameSong: (song: Song, newBaseName: string) => Promise<void>;
};

const MusicContext = createContext<MusicContextValue | null>(null);

export const MusicProvider = ({ children }: { children: ReactNode }) => {
  const [songs, setSongs] = useState<Song[]>([]);
  const [selectedSong, setSelectedSong] = useState<Song | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    let ignore = false;

    void fetch("/api/music")
      .then((res) => {
        if (!res.ok) throw new Error("Unable to load music");
        return res.json() as Promise<Song[]>;
      })
      .then((music) => {
        if (!ignore) setSongs(music);
      })
      .catch((error) => console.error(error));

    return () => {
      ignore = true;
    };
  }, []);

  const loadAudio = (name: string, shouldPlay: boolean, startAt = 0) => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.src = `/api/music/${encodeURIComponent(name)}`;

    if (startAt > 0) {
      audio.addEventListener(
        "loadedmetadata",
        () => {
          audio.currentTime = Math.min(startAt, audio.duration || startAt);
        },
        { once: true },
      );
    }

    if (shouldPlay) {
      void audio.play().catch((error) =>
        console.error("Unable to play the selected song", error),
      );
    }
  };

  const playSong = async (song: Song) => {
    setSelectedSong(song);
    setCurrentTime(0);
    loadAudio(song.name, true);
  };

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!selectedSong) {
      if (songs[0]) void playSong(songs[0]);
      return;
    }

    if (audio.paused) {
      void audio.play().catch((error) => console.error("Unable to play", error));
    } else {
      audio.pause();
    }
  };

  const playAtOffset = (offset: number) => {
    if (!songs.length) return;

    if (!selectedSong) {
      void playSong(offset < 0 ? songs[songs.length - 1] : songs[0]);
      return;
    }

    const currentIndex = songs.findIndex(
      (song) => song.name === selectedSong.name,
    );
    const nextIndex = (currentIndex + offset + songs.length) % songs.length;
    void playSong(songs[nextIndex]);
  };

  const playNext = () => playAtOffset(1);
  const playPrevious = () => playAtOffset(-1);

  const seek = (time: number) => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.currentTime = time;
    setCurrentTime(time);
  };

  const renameSong = async (song: Song, newBaseName: string) => {
    const extensionIndex = song.name.lastIndexOf(".");
    const extension = extensionIndex >= 0 ? song.name.slice(extensionIndex) : "";
    const newName = `${newBaseName}${extension}`;
    const audio = audioRef.current;
    const isSelected = selectedSong?.name === song.name;
    const wasPlaying = isSelected && audio ? !audio.paused : false;
    const resumeAt = isSelected && audio ? audio.currentTime : 0;

    if (isSelected && audio) {
      audio.pause();
      audio.removeAttribute("src");
      audio.load();
    }

    let data: { name?: string; message?: string };

    try {
      const res = await fetch(`/api/music/${encodeURIComponent(song.name)}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: newName }),
      });
      data = (await res.json()) as { name?: string; message?: string };

      if (!res.ok || !data.name) {
        throw new Error(data.message ?? "Unable to rename song");
      }
    } catch (error) {
      if (isSelected) loadAudio(song.name, wasPlaying, resumeAt);
      throw error;
    }

    const renamedSong = { ...song, name: data.name };
    setSongs((currentSongs) =>
      currentSongs.map((item) => (item.name === song.name ? renamedSong : item)),
    );

    if (isSelected) {
      setSelectedSong(renamedSong);
      loadAudio(data.name, wasPlaying, resumeAt);
    }
  };

  return (
    <MusicContext.Provider
      value={{
        songs,
        selectedSong,
        isPlaying,
        currentTime,
        duration,
        playSong,
        togglePlay,
        playNext,
        playPrevious,
        seek,
        renameSong,
      }}
    >
      {children}
      <audio
        ref={audioRef}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onTimeUpdate={(event) => setCurrentTime(event.currentTarget.currentTime)}
        onDurationChange={(event) =>
          setDuration(Number.isFinite(event.currentTarget.duration) ? event.currentTarget.duration : 0)
        }
        onEnded={playNext}
      />
    </MusicContext.Provider>
  );
};

export const useMusic = () => {
  const context = useContext(MusicContext);

  if (!context) {
    throw new Error("useMusic must be used inside MusicProvider");
  }

  return context;
};
