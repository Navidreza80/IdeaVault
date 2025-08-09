"use server"

import { FaEdit, FaRobot, FaRocket } from 'react-icons/fa';

const steps = [
  {
    title: 'Submit Your Idea',
    description: 'Tell us your startup idea in a sentence or two — it’s that simple.',
    icon: <FaEdit className="text-4xl text-indigo-600" />,
  },
  {
    title: 'AI Validation',
    description: 'Our AI scans demand, competition, monetization, and risk instantly.',
    icon: <FaRobot className="text-4xl text-indigo-600" />,
  },
  {
    title: 'Get Insights',
    description: 'Receive a beautiful, shareable validation report to guide your next move.',
    icon: <FaRocket className="text-4xl text-indigo-600" />,
  },
];

export default async function LandingHowItWorksServerContent() {
  return (
    <section className="relative z-10 py-24 px-4 sm:px-8 md:px-16 lg:px-32 overflow-hidden bg-gradient-to-br from-[#fdfbfb] to-[#ebedee]">
      {/* Background Elements */}
      <div className="absolute bottom-0 left-0 h-0.5 w-full bg-gradient-to-l from-transparent via-indigo-600 to-transparent" />
      <div className="absolute top-[-100px] left-[-100px] w-[300px] h-[300px] bg-blue-300 opacity-20 rounded-full blur-3xl z-0" />
      <div className="absolute bottom-[-120px] right-[-120px] w-[350px] h-[350px] bg-indigo-300 opacity-20 rounded-full blur-3xl z-0" />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <h2 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
          How It Works
        </h2>
        <p className="mt-6 text-lg leading-8 text-gray-600">
          Validate your startup idea in seconds with AI — no fluff, just facts.
        </p>
        <div className="mt-16 grid grid-cols-1 gap-10 sm:grid-cols-3">
          {steps.map((step, i) => (
            <div
              key={i}
              className="rounded-xl border border-white/20 bg-white/5 p-6 shadow-lg backdrop-blur-sm hover:scale-[1.02] transition-all"
            >
              <div className="mb-4 flex items-center justify-center">
                {step.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-900">
                {step.title}
              </h3>
              <p className="mt-2 text-sm text-gray-600">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}