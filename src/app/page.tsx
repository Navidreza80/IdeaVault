"use server";

import Link from "next/link";
import LandingHowItWorksServerContent from "./(landing)/_components/HowItWorks";
import LandingFeaturesServerContent from "./(landing)/_components/LandingFeatures";
import LandingHeroServerContent from "./(landing)/_components/LandingHero";
import DemoServerContent from "./(landing)/_components/Demo/ServerContent";
import DemoClientContent from "./(landing)/_components/Demo/DemoContent";

export default async function Home() {
  return (
    <main className="font-sans min-h-screen bg-white text-gray-800">
      {/* Hero Section */}
      <LandingHeroServerContent />

      {/* Features Section */}
      <LandingFeaturesServerContent />

      {/* How it Works */}
      <LandingHowItWorksServerContent />

      {/* Demo Section */}
      <DemoServerContent>
        <DemoClientContent />
      </DemoServerContent>
      {/* Footer */}
      <footer className="py-6 text-center text-sm text-gray-600">
        © 2025 IdeaVault by Navidreza80 — <Link href="#">GitHub</Link> |{" "}
        <Link href="#">Privacy</Link>
      </footer>
    </main>
  );
}
