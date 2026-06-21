import { Edit3, ListMusic, Play, SkipForward } from "lucide-react";

const features = [
  {
    icon: Play,
    title: "Instant playback",
    description: "Choose any song from your collection and control it from the shared player.",
  },
  {
    icon: SkipForward,
    title: "Player controls",
    description: "Play, pause, seek, and move between tracks without leaving the page.",
  },
  {
    icon: Edit3,
    title: "Rename tracks",
    description: "Edit song names directly from the music list while keeping the file format safe.",
  },
];

export default function InfoPage() {
  return (
    <section className="min-h-[calc(100svh-4rem)] bg-slate-50 px-6 py-16 text-slate-900 transition-colors dark:bg-slate-900 dark:text-white">
      <div className="mx-auto max-w-5xl">
        <div className="mb-12 max-w-2xl">
          <div className="mb-4 flex size-12 items-center justify-center rounded-2xl bg-blue-600 text-white">
            <ListMusic className="size-6" />
          </div>
          <h1 className="text-4xl font-bold tracking-tight">Music app features</h1>
          <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">
            A simple local music player for browsing, playing, and organizing your songs.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {features.map(({ icon: Icon, title, description }) => (
            <article
              key={title}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-white/5"
            >
              <Icon className="mb-4 size-6 text-blue-600 dark:text-blue-300" />
              <h2 className="text-lg font-semibold">{title}</h2>
              <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
                {description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
