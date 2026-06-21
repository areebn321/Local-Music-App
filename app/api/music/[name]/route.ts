import fs from "fs";
import path from "path";
import { Readable } from "stream";
import type { NextRequest } from "next/server";

const MUSIC_DIR = "C:\\Users\\areeb\\Downloads\\Audio Natt";

const contentTypes: Record<string, string> = {
  ".mp3": "audio/mpeg",
  ".wav": "audio/wav",
  ".m4a": "audio/mp4",
};

const isValidFileName = (name: string) =>
  name === path.basename(name) &&
  name.length > 0 &&
  !/[<>:"/\\|?*\u0000-\u001f]/.test(name) &&
  !/[. ]$/.test(name);

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ name: string }> },
) {
  const { name: currentName } = await params;
  const body: unknown = await request.json().catch(() => null);
  const newName =
    body && typeof body === "object" && "name" in body
      ? (body as { name?: unknown }).name
      : null;

  if (
    !isValidFileName(currentName) ||
    typeof newName !== "string" ||
    !isValidFileName(newName)
  ) {
    return Response.json({ message: "Invalid song name" }, { status: 400 });
  }

  const currentExtension = path.extname(currentName).toLowerCase();
  const newExtension = path.extname(newName).toLowerCase();

  if (!contentTypes[currentExtension] || currentExtension !== newExtension) {
    return Response.json(
      { message: "The audio file extension cannot be changed" },
      { status: 400 },
    );
  }

  const currentPath = path.join(MUSIC_DIR, currentName);
  const newPath = path.join(MUSIC_DIR, newName);

  try {
    await fs.promises.access(currentPath);

    if (currentName !== newName) {
      if (currentName.toLowerCase() !== newName.toLowerCase()) {
        try {
          await fs.promises.access(newPath);
          return Response.json(
            { message: "A song with that name already exists" },
            { status: 409 },
          );
        } catch {
          // The destination is available.
        }
      }

      await fs.promises.rename(currentPath, newPath);
    }

    return Response.json({ name: newName });
  } catch {
    return Response.json({ message: "Unable to rename song" }, { status: 500 });
  }
}

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ name: string }> },
) {
  const { name } = await params;
  const fileName = path.basename(name);
  const extension = path.extname(fileName).toLowerCase();

  if (fileName !== name || !contentTypes[extension]) {
    return new Response("Invalid music file", { status: 400 });
  }

  const filePath = path.join(MUSIC_DIR, fileName);

  try {
    const { size } = await fs.promises.stat(filePath);
    const range = request.headers.get("range");

    if (range) {
      const match = /^bytes=(\d*)-(\d*)$/.exec(range);
      if (!match) {
        return new Response(null, {
          status: 416,
          headers: { "Content-Range": `bytes */${size}` },
        });
      }

      const start = match[1] ? Number(match[1]) : 0;
      const end = match[2] ? Number(match[2]) : size - 1;

      if (start > end || end >= size) {
        return new Response(null, {
          status: 416,
          headers: { "Content-Range": `bytes */${size}` },
        });
      }

      const stream = fs.createReadStream(filePath, { start, end });
      return new Response(Readable.toWeb(stream) as ReadableStream, {
        status: 206,
        headers: {
          "Accept-Ranges": "bytes",
          "Content-Length": String(end - start + 1),
          "Content-Range": `bytes ${start}-${end}/${size}`,
          "Content-Type": contentTypes[extension],
        },
      });
    }

    const stream = fs.createReadStream(filePath);
    return new Response(Readable.toWeb(stream) as ReadableStream, {
      headers: {
        "Accept-Ranges": "bytes",
        "Content-Length": String(size),
        "Content-Type": contentTypes[extension],
      },
    });
  } catch {
    return new Response("Music file not found", { status: 404 });
  }
}
