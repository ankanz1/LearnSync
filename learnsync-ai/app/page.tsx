import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero Section */}
      <main className="flex-1 flex items-center justify-center px-8">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-accent-dim border border-accent/25 rounded-tag px-4 py-2 mb-8">
            <span className="w-2 h-2 rounded-full bg-accent shadow-[0_0_6px_rgba(99,102,241,1)]"></span>
            <span className="text-label text-accent">AI-Powered Learning</span>
          </div>

          {/* Title */}
          <h1 className="text-title text-white mb-6">
            Learn<span className="text-accent">Sync</span> AI
          </h1>

          {/* Subtitle */}
          <p className="text-xl text-text-secondary max-w-2xl mx-auto mb-12 leading-relaxed">
            An AI-powered adaptive learning platform that builds personalized, dynamic roadmaps so you can learn technology by <strong className="text-text">doing</strong> — not just watching.
          </p>

          {/* CTA Button */}
          <Link href="/signup">
            <Button size="lg" className="bg-accent hover:brightness-110 text-white font-semibold px-8 py-6 text-base rounded-button">
              Get Started
            </Button>
          </Link>

          {/* How It Works */}
          <div className="mt-24 grid md:grid-cols-3 gap-8">
            <div className="bg-surface border border-border-subtle rounded-card p-6">
              <div className="text-4xl mb-4">🎯</div>
              <h3 className="text-card-title text-white mb-2">Set Your Goal</h3>
              <p className="text-body text-text-secondary">
                Tell us what you want to learn in plain English
              </p>
            </div>

            <div className="bg-surface border border-border-subtle rounded-card p-6">
              <div className="text-4xl mb-4">🗺️</div>
              <h3 className="text-card-title text-white mb-2">AI Builds Roadmap</h3>
              <p className="text-body text-text-secondary">
                Get a personalized learning path tailored to your level
              </p>
            </div>

            <div className="bg-surface border border-border-subtle rounded-card p-6">
              <div className="text-4xl mb-4">🚀</div>
              <h3 className="text-card-title text-white mb-2">Learn by Doing</h3>
              <p className="text-body text-text-secondary">
                Complete projects and get AI feedback on your work
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-8 text-center text-text-muted text-sm">
        <p>© 2026 LearnSync AI. Built with Next.js & Hugging Face.</p>
      </footer>
    </div>
  );
}
