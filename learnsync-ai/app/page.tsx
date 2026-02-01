import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-bg">
      {/* Hero Section */}
      <main className="flex-1 flex items-center justify-center px-4 sm:px-8 py-12">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-accent-dim border border-accent/25 rounded-full px-4 py-2 mb-8 animate-fade-in">
            <span className="w-2 h-2 rounded-full bg-accent shadow-[0_0_8px_rgba(99,102,241,0.8)] animate-pulse"></span>
            <span className="text-xs font-semibold tracking-wider uppercase text-accent">AI-Powered Learning</span>
          </div>

          {/* Title */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6 tracking-tight">
            Learn<span className="text-accent">Sync</span> AI
          </h1>

          {/* Subtitle */}
          <p className="text-lg sm:text-xl text-text-secondary max-w-2xl mx-auto mb-12 leading-relaxed">
            An AI-powered adaptive learning platform that builds personalized, dynamic roadmaps so you can learn technology by{" "}
            <strong className="text-white font-semibold">doing</strong> — not just watching.
          </p>

          {/* CTA Button */}
          <Link href="/signup">
            <Button
              size="lg"
              className="bg-accent hover:bg-accent/90 hover:scale-105 active:scale-95 text-white font-semibold px-8 py-6 text-base rounded-lg shadow-lg shadow-accent/20 transition-all duration-200"
            >
              Get Started →
            </Button>
          </Link>

          {/* How It Works */}
          <div className="mt-24 grid sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
            <div className="bg-surface border border-border-subtle rounded-xl p-6 hover:border-accent/30 transition-all duration-300 hover:shadow-lg hover:shadow-accent/5 hover:-translate-y-1">
              <div className="text-5xl mb-4">🎯</div>
              <h3 className="text-lg font-semibold text-white mb-2">Set Your Goal</h3>
              <p className="text-sm text-text-secondary leading-relaxed">
                Tell us what you want to learn in plain English
              </p>
            </div>

            <div className="bg-surface border border-border-subtle rounded-xl p-6 hover:border-accent/30 transition-all duration-300 hover:shadow-lg hover:shadow-accent/5 hover:-translate-y-1">
              <div className="text-5xl mb-4">🗺️</div>
              <h3 className="text-lg font-semibold text-white mb-2">AI Builds Roadmap</h3>
              <p className="text-sm text-text-secondary leading-relaxed">
                Get a personalized learning path tailored to your level
              </p>
            </div>

            <div className="bg-surface border border-border-subtle rounded-xl p-6 hover:border-accent/30 transition-all duration-300 hover:shadow-lg hover:shadow-accent/5 hover:-translate-y-1 sm:col-span-2 md:col-span-1">
              <div className="text-5xl mb-4">🚀</div>
              <h3 className="text-lg font-semibold text-white mb-2">Learn by Doing</h3>
              <p className="text-sm text-text-secondary leading-relaxed">
                Complete projects and get AI feedback on your work
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-8 text-center text-text-muted text-sm border-t border-border-subtle/50">
        <p>© 2026 LearnSync AI. Built with Next.js & Hugging Face.</p>
      </footer>
    </div>
  );
}
