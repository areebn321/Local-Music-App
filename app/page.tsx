import LeftSide from "./component/LeftSide";
import RightSide from "./component/RightSide";
import { MusicProvider } from "./context/MusicContext";

export default function Home() {
  return (
    <MusicProvider>
      <div className="flex min-h-[calc(100svh-4rem)] w-full items-stretch justify-center gap-5 bg-slate-100 p-5 transition-colors dark:bg-[#070d19]">
        <LeftSide />
        <RightSide />
      </div>
    </MusicProvider>
  );
}
