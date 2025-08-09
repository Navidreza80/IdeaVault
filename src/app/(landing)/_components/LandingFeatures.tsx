"use server";

import { BadgeCheck } from "lucide-react";

const features = [
  "Validate any startup idea with AI",
  "Get instant feedback in seconds",
  "No signup required for MVP",
  "Global reach with modern design",
];

export default async function LandingFeaturesServerContent() {
  return (
    <section className="relative z-10 py-24 px-4 sm:px-8 md:px-16 lg:px-32 overflow-hidden bg-gradient-to-br from-[#fdfbfb] to-[#ebedee]">
      {/* Background Elements */}
      <div className="absolute bottom-0 left-0 h-0.5 w-full bg-gradient-to-l from-transparent via-indigo-600 to-transparent" />
      <div className="absolute top-[-100px] left-[-100px] w-[300px] h-[300px] bg-blue-300 opacity-20 rounded-full blur-3xl z-0" />
      <div className="absolute bottom-[-120px] right-[-120px] w-[350px] h-[350px] bg-indigo-300 opacity-20 rounded-full blur-3xl z-0" />

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <h2 className="text-4xl font-bold text-gray-900 mb-6">
          Why Validate with IdeaVault?
        </h2>
        <p className="text-gray-600 text-lg mb-12 max-w-xl mx-auto">
          Don’t waste months on an unvalidated idea. Use AI to check market
          demand, competition, and business model instantly.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-left max-w-2xl mx-auto">
          {features.map((feature) => (
            <div
              key={feature}
              className="bg-white/30 border border-white/50 backdrop-blur-md p-6 rounded-2xl shadow-md flex items-start gap-4 hover:scale-[1.02] transition-transform duration-300"
            >
              <div className="text-primary">
                <BadgeCheck className="w-6 h-6 text-green-500" />
              </div>
              <div className="text-gray-800 font-medium">{feature}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
