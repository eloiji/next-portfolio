"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";

export default function Home() {
  useEffect(() => {
    const elements = document.getElementById("content")?.children as HTMLCollectionOf<HTMLElement> | undefined;
    const totalElements = elements?.length || 0;
    const initialDelay = 3000; // Initial delay before starting the animation
    const holdDuration = 1000; // Duration to hold the pink background
    const maxDuration = (totalElements * 500 * 2) + initialDelay + holdDuration; // Total duration for the entire animation sequence
    const timeouts: NodeJS.Timeout[] = [];

    for (let i = 0; i < totalElements; i++) {
      const timeout1 = setTimeout(() => {
        const element = elements?.[i];
        element?.classList.add("transition-all", "duration-1000", "bg-pink-600", "ease-out");
      }, initialDelay + (i * 500));
      timeouts.push(timeout1);
    }

    for (let i = totalElements - 1; i >= 0; i--) {
      const timeout2 = setTimeout(() => {
        const element = elements?.[i];
        element?.classList.remove("bg-pink-600");
      }, maxDuration - (i * 500));
      timeouts.push(timeout2);
    }

    return () => {
      timeouts.forEach((timeout) => clearTimeout(timeout));
    };
  }, []);

  return (
    <div id="content" className="min-h-screen w-full items-center justify-items-center">
      <header className="w-full text-center py-4 border-b">
        <code className="font-mono text-sm text-muted-foreground">eloiji.dev</code>
      </header>
      <main className="w-full h-[calc(100vh-110px)] pt-20 md:pt-40 justify-items-center">
        <Image
          className="rounded-full"
          src="/avatar.png"
          alt="eloiji avatar"
          width={160}
          height={38}
          priority
        />
        <h1 className="text-xl md:text-4xl font-extrabold mb-2">Eloisa Jocson-Iting</h1>
        <p className="text-md md:text-lg text-center px-4 pb-4 text-muted-foreground">
          Building responsive web applications with AI and modern web technologies.
        </p>
        <div className="flex gap-4 items-center flex-col sm:flex-row">
          <Link
            className="rounded-full border border-solid border-transparent transition-colors flex items-center justify-center bg-foreground text-background gap-2 hover:bg-[#383838] dark:hover:bg-[#ccc] font-medium text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5 sm:w-auto"
            href="https://github.com/eloiji"
            target="_blank"
            rel="noopener noreferrer"
          >
            Checkout my GitHub
          </Link>
          <Link
            className="rounded-full border border-solid border-black/[.08] dark:border-white/[.145] bg-[#303030] transition-colors flex items-center justify-center hover:bg-pink-600 dark:hover:bg-pink-600 hover:border-transparent font-medium text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5 w-full sm:w-auto md:w-[180px]"
            href="https://eloiji.my.canva.site/resume"
            target="_blank"
            rel="noopener noreferrer"
          >
            View my Resume
          </Link>
        </div>
      </main>
      <footer className="w-full flex items-center justify-center gap-6 py-4 border-t">
        <Link
          className="flex items-center gap-2 hover:underline hover:underline-offset-4"
          href="https://dev.to/eloiji"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            className="dark:invert"
            aria-hidden
            src="/file.svg"
            alt="File icon"
            width={16}
            height={16}
          />
          Blog
        </Link>
        <Link
          className="flex items-center gap-2 hover:underline hover:underline-offset-4"
          href="https://eloiji.my.canva.site/profile/projects"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            className="dark:invert"
            aria-hidden
            src="/window.svg"
            alt="Window icon"
            width={16}
            height={16}
          />
          Projects
        </Link>
        <Link
          className="flex items-center gap-2 hover:underline hover:underline-offset-4"
          href="https://eloiji.my.canva.site/profile/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            className="dark:invert"
            aria-hidden
            src="/globe.svg"
            alt="Globe icon"
            width={16}
            height={16}
          />
          eloiji.online →
        </Link>
      </footer>
    </div>
  );
}
