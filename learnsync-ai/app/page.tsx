"use client"

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" }
  }
};

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-bg">
      {/* Hero Section */}
      <main className="flex-1 flex items-center justify-center px-4 sm:px-8 py-12">
        <motion.div
          className="max-w-4xl mx-auto text-center"
          initial="hidden"
          animate="visible"
          variants={containerVariants}
        >
          {/* Badge */}
          <motion.div
            className="inline-flex items-center gap-2 bg-accent-dim border border-accent/25 rounded-full px-4 py-2 mb-8"
            variants={itemVariants}
          >
            <motion.span
              className="w-2 h-2 rounded-full bg-accent shadow-[0_0_8px_rgba(99,102,241,0.8)]"
              animate={{
                scale: [1, 1.2, 1],
                opacity: [1, 0.8, 1]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
            <span className="text-xs font-semibold tracking-wider uppercase text-accent">AI-Powered Learning</span>
          </motion.div>

          {/* Title */}
          <motion.h1
            className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6 tracking-tight"
            variants={itemVariants}
          >
            Learn<span className="text-accent">Sync</span> AI
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            className="text-lg sm:text-xl text-text-secondary max-w-2xl mx-auto mb-12 leading-relaxed"
            variants={itemVariants}
          >
            An AI-powered adaptive learning platform that builds personalized, dynamic roadmaps so you can learn technology by{" "}
            <strong className="text-white font-semibold">doing</strong> — not just watching.
          </motion.p>

          {/* CTA Button */}
          <motion.div variants={itemVariants}>
            <Link href="/signup">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  size="lg"
                  className="bg-accent hover:bg-accent/90 text-white font-semibold px-8 py-6 text-base rounded-lg shadow-lg shadow-accent/20 transition-all duration-200"
                >
                  Get Started →
                </Button>
              </motion.div>
            </Link>
          </motion.div>

          {/* How It Works */}
          <motion.div
            className="mt-24 grid sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8"
            variants={containerVariants}
          >
            <motion.div
              variants={cardVariants}
              whileHover={{
                y: -4,
                boxShadow: "0 8px 24px rgba(99, 102, 241, 0.1)",
                borderColor: "rgba(99, 102, 241, 0.3)"
              }}
              transition={{ duration: 0.3 }}
              className="bg-surface border border-border-subtle rounded-xl p-6 cursor-pointer"
            >
              <div className="text-5xl mb-4">🎯</div>
              <h3 className="text-lg font-semibold text-white mb-2">Set Your Goal</h3>
              <p className="text-sm text-text-secondary leading-relaxed">
                Tell us what you want to learn in plain English
              </p>
            </motion.div>

            <motion.div
              variants={cardVariants}
              whileHover={{
                y: -4,
                boxShadow: "0 8px 24px rgba(99, 102, 241, 0.1)",
                borderColor: "rgba(99, 102, 241, 0.3)"
              }}
              transition={{ duration: 0.3 }}
              className="bg-surface border border-border-subtle rounded-xl p-6 cursor-pointer"
            >
              <div className="text-5xl mb-4">🗺️</div>
              <h3 className="text-lg font-semibold text-white mb-2">AI Builds Roadmap</h3>
              <p className="text-sm text-text-secondary leading-relaxed">
                Get a personalized learning path tailored to your level
              </p>
            </motion.div>

            <motion.div
              variants={cardVariants}
              whileHover={{
                y: -4,
                boxShadow: "0 8px 24px rgba(99, 102, 241, 0.1)",
                borderColor: "rgba(99, 102, 241, 0.3)"
              }}
              transition={{ duration: 0.3 }}
              className="bg-surface border border-border-subtle rounded-xl p-6 cursor-pointer sm:col-span-2 md:col-span-1"
            >
              <div className="text-5xl mb-4">🚀</div>
              <h3 className="text-lg font-semibold text-white mb-2">Learn by Doing</h3>
              <p className="text-sm text-text-secondary leading-relaxed">
                Complete projects and get AI feedback on your work
              </p>
            </motion.div>
          </motion.div>
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="py-8 text-center text-text-muted text-sm border-t border-border-subtle/50">
        <p>© 2026 LearnSync AI. Built with Next.js & Hugging Face.</p>
      </footer>
    </div>
  );
}
