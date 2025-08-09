"use server";

import Link from "next/link";
import { Button } from "@/components/ui/button";

export default async function LandingHeroServerContent() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 md:px-12 overflow-hidden bg-gradient-to-br from-white via-zinc-100 to-zinc-50 dark:from-zinc-900 dark:via-zinc-950 dark:to-black">
      {/* Background Elements */}
      <div className="absolute bottom-0 left-0 h-0.5 w-full bg-gradient-to-l from-transparent via-indigo-600 to-transparent" />
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-indigo-400 opacity-30 rounded-full blur-3xl z-0" />
      <div className="absolute bottom-[-100px] right-[-100px] w-[300px] h-[300px] bg-pink-400 opacity-20 rounded-full blur-3xl z-0" />

      {/* Content */}
      <div className="relative z-10 text-center max-w-4xl">
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-zinc-800 dark:text-white">
          Validate Your Startup Ideas
          <br />
          <span className="text-indigo-600 dark:text-indigo-400">
            with AI in Seconds
          </span>
        </h1>

        <p className="mt-6 text-lg md:text-xl text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
          IdeaVault helps you test your startup ideas fast — no code, no
          waiting. Just smart insights powered by AI.
        </p>

        <div className="mt-8 flex justify-center gap-4 flex-wrap">
          <Link href="/vault">
            <Button
              size="lg"
              className="text-white bg-indigo-600 hover:bg-indigo-700"
            >
              Validate My Idea
            </Button>
          </Link>
          <Link href="#features">
            <Button
              variant="outline"
              size="lg"
              className="border-zinc-300 dark:border-zinc-700"
            >
              See Features
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
