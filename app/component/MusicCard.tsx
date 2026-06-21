import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Check, LoaderCircle, Pencil, X } from "lucide-react";
import { useState } from "react";

interface MusicCard {
  heading: string;
  time: string | number;
  srNum: string | number;
  onClick: () => void;
  onRename: (name: string) => Promise<void>;
  isActive?: boolean;
}

const MusicCard = ({
  heading,
  time,
  srNum,
  onClick,
  onRename,
  isActive,
}: MusicCard) => {
  const extensionIndex = heading.lastIndexOf(".");
  const displayName =
    extensionIndex > 0 ? heading.slice(0, extensionIndex) : heading;
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(displayName);
  const [error, setError] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  const saveName = async () => {
    const trimmedName = name.trim();

    if (!trimmedName) {
      setError("Song name cannot be empty");
      return;
    }

    setIsSaving(true);
    setError("");

    try {
      await onRename(trimmedName);
      setIsEditing(false);
    } catch (renameError) {
      setError(
        renameError instanceof Error
          ? renameError.message
          : "Unable to rename song",
      );
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="w-full">
      <Card
        onClick={() => {
          if (!isEditing) onClick();
        }}
        className={`w-full cursor-pointer rounded-xl border py-0 text-slate-900 shadow-none transition-colors dark:text-slate-100 ${
          isActive
            ? "border-blue-300 bg-blue-50 ring-1 ring-blue-200 dark:border-blue-500/50 dark:bg-blue-500/15 dark:ring-blue-500/20"
            : "border-slate-200 bg-slate-50 hover:bg-slate-100 dark:border-slate-700/70 dark:bg-slate-800/80 dark:hover:bg-slate-800"
        }`}
      >
        <CardHeader className="flex flex-row flex-nowrap items-center gap-3 py-3">
          {isEditing ? (
            <form
              className="flex min-w-0 flex-1 items-center gap-2"
              onClick={(event) => event.stopPropagation()}
              onSubmit={(event) => {
                event.preventDefault();
                void saveName();
              }}
            >
              <input
                autoFocus
                value={name}
                onChange={(event) => setName(event.target.value)}
                className="h-8 min-w-0 flex-1 rounded-md bg-white px-2 text-sm text-slate-900 outline-none ring-1 ring-slate-300 focus:ring-blue-500 dark:bg-slate-950 dark:text-white dark:ring-slate-600"
                aria-label={`Rename ${displayName}`}
              />
              {error && (
                <span className="whitespace-nowrap text-xs text-red-600 dark:text-red-300">
                  {error}
                </span>
              )}
            </form>
          ) : (
            <CardTitle
              className="flex min-w-0 flex-1 items-start gap-x-1 whitespace-normal"
              title={displayName}
            >
              <span>{srNum}.</span>
              <span className="min-w-0 break-words">{displayName}</span>
            </CardTitle>
          )}

          <CardDescription className="shrink-0 text-slate-500 dark:text-slate-400">
            {time}
          </CardDescription>

          <div
            className="flex shrink-0 items-center gap-1"
            onClick={(event) => event.stopPropagation()}
          >
            {isEditing ? (
              <>
                <button
                  type="button"
                  onClick={() => void saveName()}
                  disabled={isSaving}
                  className="rounded-md p-1.5 text-emerald-600 transition-colors hover:bg-emerald-100 disabled:opacity-50 dark:text-emerald-300 dark:hover:bg-white/10"
                  aria-label="Save song name"
                  title="Save"
                >
                  {isSaving ? (
                    <LoaderCircle className="size-4 animate-spin" />
                  ) : (
                    <Check className="size-4" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setName(displayName);
                    setError("");
                    setIsEditing(false);
                  }}
                  disabled={isSaving}
                  className="rounded-md p-1.5 text-slate-500 transition-colors hover:bg-slate-200 disabled:opacity-50 dark:text-slate-300 dark:hover:bg-white/10"
                  aria-label="Cancel editing"
                  title="Cancel"
                >
                  <X className="size-4" />
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setName(displayName);
                  setIsEditing(true);
                }}
                className="rounded-md p-1.5 text-blue-600 transition-colors hover:bg-blue-100 dark:text-blue-300 dark:hover:bg-white/10"
                aria-label={`Edit ${displayName}`}
                title="Edit song name"
              >
                <Pencil className="size-4" />
              </button>
            )}
          </div>
        </CardHeader>
      </Card>
    </div>
  );
};

export default MusicCard;
