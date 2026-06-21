"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CircleHelp, Home, Info, Moon, Music2, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";

const links = [
  { href: "/", label: "Home", icon: Home },
  { href: "/info", label: "Info", icon: Info },
  { href: "/about", label: "About", icon: CircleHelp },
];

const Navbar = () => {
  const pathname = usePathname();

  const toggleTheme = () => {
    const isDark = document.documentElement.classList.toggle("dark");
    localStorage.setItem("theme", isDark ? "dark" : "light");
  };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 text-slate-900 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-[#070d19]/95 dark:text-white">
      <nav className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link
          href="/"
          className="flex items-center gap-2 font-bold tracking-tight"
        >
          <span className="grid size-9 place-items-center rounded-xl bg-blue-600 text-white shadow-sm shadow-blue-600/30">
            <Music2 className="size-5" />
          </span>
          <span className="hidden text-lg sm:inline">Music App</span>
        </Link>

        <div className="flex items-center gap-1 rounded-xl bg-slate-100 p-1 dark:bg-white/5">
          {links.map(({ href, label, icon: Icon }) => {
            const isActive = pathname === href;

            return (
              <Link
                key={href}
                href={href}
                aria-current={isActive ? "page" : undefined}
                className={`flex h-9 items-center gap-2 rounded-lg px-2.5 text-sm font-medium transition-colors sm:px-3 ${
                  isActive
                    ? "bg-white text-blue-600 shadow-sm dark:bg-white/10 dark:text-blue-300"
                    : "text-slate-600 hover:bg-white/70 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white"
                }`}
              >
                <Icon className="size-4" />
                <span className="hidden sm:inline">{label}</span>
              </Link>
            );
          })}
        </div>

        <Button
          type="button"
          variant="outline"
          size="icon-lg"
          onClick={toggleTheme}
          className="size-10 rounded-xl text-slate-700 dark:text-slate-200 cursor-pointer"
          aria-label="Toggle light and dark mode"
          title="Toggle theme"
        >
          <Moon className="size-5 dark:hidden" />
          <Sun className="hidden size-5 dark:block" />
        </Button>
      </nav>
    </header>
  );
};

export default Navbar;
