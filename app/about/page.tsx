import Link from "next/link";
import { Music2 } from "lucide-react";

export default function AboutPage() {
  return (
    <section className="grid min-h-[calc(100svh-4rem)] place-items-center bg-slate-50 px-6 py-16 text-slate-900 transition-colors dark:bg-slate-900 dark:text-white">
      <div className="w-full max-w-2xl rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-xl shadow-slate-200/50 dark:border-white/10 dark:bg-white/5 dark:shadow-none sm:p-12">
        <div className="mx-auto mb-6 grid size-16 place-items-center rounded-2xl bg-blue-600 text-white">
          <Music2 className="size-8" />
        </div>
        <h1 className="text-4xl font-bold tracking-tight">About Music App</h1>
        <p className="mx-auto mt-5 max-w-xl leading-7 text-slate-600 dark:text-slate-300">
          This app brings your local audio collection into one clean interface, with synchronized playback controls and simple track management.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white transition-colors hover:bg-blue-500"
        >
          Open player
        </Link>
      </div>
    </section>
  );
}
