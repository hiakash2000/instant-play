import { Link, Outlet } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";
import AboutMe from "./AboutMe";
import MobileMenu from "./MobileMenu";
import MuteToggle from "./MuteToggle";

export default function RootLayout() {
  return (
    <>
      <header className="border-b border-line">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5 sm:px-10">
          <Link
            to="/"
            className="font-serif text-2xl tracking-tight text-foreground"
          >
            GetInstant<span className="italic text-accent">play</span>
          </Link>
          <div className="hidden items-center gap-6 sm:flex">
            <Link
              to="/"
              className="font-mono text-xs uppercase tracking-[0.2em] text-muted hover:text-foreground"
            >
              All games
            </Link>
            <AboutMe />
            <MuteToggle />
            <ThemeToggle />
          </div>
          <MobileMenu />
        </div>
      </header>
      <main className="flex flex-1 flex-col">
        <Outlet />
      </main>
      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6 text-xs text-muted sm:px-10">
          <span>© {new Date().getFullYear()} GetInstantPlay</span>
          <span className="font-mono">v0.1</span>
        </div>
      </footer>
    </>
  );
}
