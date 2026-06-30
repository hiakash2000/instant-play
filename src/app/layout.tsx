import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";
import ThemeToggle from "./ThemeToggle";
import AboutMe from "./AboutMe";
import MobileMenu from "./MobileMenu";
import MuteToggle from "./MuteToggle";

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
});

export const metadata: Metadata = {
  title: {
    default: "GetInstantPlay",
    template: "%s · GetInstantPlay",
  },
  description: "A small collection of browser games, instantly playable.",
  icons: {
    icon: "/icon.svg",
  },
};

// Apply the stored theme before first paint to avoid a flash.
const themeScript = `(function () {
  try {
    var m = document.cookie.match(/(?:^|;\\s*)instantplay-theme=(light|dark)/);
    var v = m ? m[1] : localStorage.getItem("instantplay-theme");
    if (v === "light" || v === "dark") {
      document.documentElement.setAttribute("data-theme", v);
    }
  } catch (e) {}
})();`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`h-full antialiased ${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="flex min-h-full flex-col">
        <header className="border-b border-line">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5 sm:px-10">
            <Link
              href="/"
              className="font-serif text-2xl tracking-tight text-foreground"
            >
              GetInstant<span className="italic text-accent">play</span>
            </Link>
            <div className="hidden items-center gap-6 sm:flex">
              <Link
                href="/"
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
        <main className="flex flex-1 flex-col">{children}</main>
        <footer className="border-t border-line">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6 text-xs text-muted sm:px-10">
            <span>© {new Date().getFullYear()} GetInstantPlay</span>
            <span className="font-mono">v0.1</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
