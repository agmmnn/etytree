import { Github } from "lucide-react";
import Link from "next/link";
import { ThemeToggle } from "./ThemeToggle";
import { LeftSheet } from "./LeftSheet";
import { Button } from "./ui/button";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center justify-between px-4 mx-auto">
        <div className="flex items-center gap-2">
          <LeftSheet />
          <Link href="/" className="flex items-center font-bold text-xl hover:opacity-80 transition-opacity select-none">
            <span className="text-foreground">ety</span>
            <span className="bg-gradient-to-r from-cyan-500 to-blue-500 bg-clip-text text-transparent">tree</span>
          </Link>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" asChild>
            <Link href="https://github.com/agmmnn/etytree" target="_blank">
              <Github className="h-5 w-5" />
              <span className="sr-only">GitHub</span>
            </Link>
          </Button>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
