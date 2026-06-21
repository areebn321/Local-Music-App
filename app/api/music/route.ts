import fs from "fs";
import path from "path";
import { parseFile } from "music-metadata";
import { NextResponse } from "next/server";

const formatTime = (seconds: number) => {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);

  return `${mins}:${secs.toString().padStart(2, "0")}`;
};

export async function GET() {
  try {
    const musicDir = "C:\\Users\\areeb\\Downloads\\Audio Natt";

    const files = fs.readdirSync(musicDir);

    const songs = await Promise.all(
      files
        .filter((file) =>
          [".mp3", ".wav", ".m4a"].some((ext) =>
            file.toLowerCase().endsWith(ext)
          )
        )
        .map(async (file) => {
          const filePath = path.join(musicDir, file);

          const metadata = await parseFile(filePath);

          return {
            name: file,
            duration: formatTime(metadata.format.duration || 0),
          };
        })
    );

    return NextResponse.json(songs);
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: error instanceof Error ? error.message : "Unable to load music",
      },
      { status: 500 }
    );
  }
}
