"use client"

import Link from "next/link";
import Image from "next/image";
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

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-[#0a0a0f] via-[#13131a] to-[#0a0a0f]">
      {/* Navigation */}
      <motion.nav
        className="border-b border-border-subtle/50 backdrop-blur-sm bg-bg/80 sticky top-0 z-50"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group">
              <motion.div
                className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center"
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ type: "spring", stiffness: 400 }}
              >
                <span className="text-white font-bold text-lg">L</span>
              </motion.div>
              <span className="text-xl font-bold text-white group-hover:text-accent transition-colors">
                Learn<span className="text-accent">Sync</span> AI
              </span>
            </Link>

            {/* Nav Links */}
            <div className="hidden md:flex items-center gap-8">
              <Link href="#features" className="text-text-secondary hover:text-white transition-colors text-sm">
                Features
              </Link>
              <Link href="#how-it-works" className="text-text-secondary hover:text-white transition-colors text-sm">
                How It Works
              </Link>
              <Link href="#pricing" className="text-text-secondary hover:text-white transition-colors text-sm">
                Pricing
              </Link>
            </div>

            {/* Auth Buttons */}
            <div className="flex items-center gap-3">
              <Link href="/login">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button
                    variant="outline"
                    className="bg-transparent border-border hover:border-accent hover:bg-accent/10 transition-all"
                  >
                    Log In
                  </Button>
                </motion.div>
              </Link>
              <Link href="/signup">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white border-0 shadow-lg shadow-amber-500/20">
                    Sign Up
                  </Button>
                </motion.div>
              </Link>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <main className="flex-1 flex items-center">
        <div className="max-w-7xl mx-auto px-6 py-20 w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={containerVariants}
              className="space-y-8"
            >
              {/* Badge */}
              <motion.div variants={itemVariants}>
                <div className="inline-flex items-center gap-2 bg-accent-dim border border-accent/25 rounded-full px-4 py-2">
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
                  <span className="text-xs font-semibold tracking-wider uppercase text-accent">
                    AI-Powered Learning
                  </span>
                </div>
              </motion.div>

              {/* Title */}
              <motion.div variants={itemVariants}>
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight">
                  Your Smart Learning{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-violet">
                    Companion
                  </span>
                </h1>
              </motion.div>

              {/* Subtitle */}
              <motion.p
                className="text-lg md:text-xl text-text-secondary leading-relaxed max-w-xl"
                variants={itemVariants}
              >
                Practice quizzes, mock tests, flashcards, and coaching - all in one platform.
                Learn by <strong className="text-white font-semibold">doing</strong>, not just watching.
              </motion.p>

              {/* CTA Buttons */}
              <motion.div
                className="flex flex-wrap gap-4"
                variants={itemVariants}
              >
                <Link href="/signup">
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Button
                      size="lg"
                      className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white font-semibold px-8 py-6 text-base rounded-lg shadow-lg shadow-amber-500/30 border-0"
                    >
                      <span className="mr-2">⚡</span>
                      Start Free Trial
                    </Button>
                  </motion.div>
                </Link>
                <Link href="#how-it-works">
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Button
                      size="lg"
                      variant="outline"
                      className="bg-surface-alt border-border hover:border-accent hover:bg-accent/10 font-semibold px-8 py-6 text-base rounded-lg transition-all"
                    >
                      <span className="mr-2">📚</span>
                      Learn More
                    </Button>
                  </motion.div>
                </Link>
              </motion.div>

              {/* Stats */}
              <motion.div
                className="flex items-center gap-6 pt-4"
                variants={itemVariants}
              >
                <div className="flex -space-x-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan to-blue-500 border-2 border-bg" />
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-violet to-purple-500 border-2 border-bg" />
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-500 to-orange-500 border-2 border-bg" />
                </div>
                <div>
                  <div className="text-white font-semibold">132K Students</div>
                  <div className="text-sm text-text-muted">⭐ 4.9 out of 5 Reviews</div>
                </div>
              </motion.div>
            </motion.div>

            {/* Right Image */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="relative"
            >
              <motion.div
                animate={{
                  y: [0, -10, 0],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="relative"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-accent/20 to-violet/20 blur-3xl rounded-full" />
                <Image
                  src="/hero_character_1770146381288.png"
                  alt="Learning Character"
                  width={600}
                  height={600}
                  className="relative z-10 drop-shadow-2xl"
                  priority
                />
              </motion.div>

              {/* Floating Elements */}
              <motion.div
                className="absolute top-10 right-10 bg-surface border border-border-subtle rounded-lg p-3 shadow-lg"
                animate={{
                  y: [0, -15, 0],
                  rotate: [0, 5, 0]
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                <div className="text-2xl">📊</div>
              </motion.div>

              <motion.div
                className="absolute bottom-20 left-10 bg-surface border border-border-subtle rounded-lg p-3 shadow-lg"
                animate={{
                  y: [0, 15, 0],
                  rotate: [0, -5, 0]
                }}
                transition={{
                  duration: 3.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.5
                }}
              >
                <div className="text-2xl">🎯</div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </main>

      {/* Features Section */}
      <section id="how-it-works" className="py-20 border-t border-border-subtle/50">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-white mb-4">How It Works</h2>
            <p className="text-text-secondary text-lg max-w-2xl mx-auto">
              Three simple steps to start your personalized learning journey
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: "🎯",
                title: "Set Your Goal",
                description: "Tell us what you want to learn in plain English",
                color: "from-cyan/20 to-blue-500/20"
              },
              {
                icon: "🗺️",
                title: "AI Builds Roadmap",
                description: "Get a personalized learning path tailored to your level",
                color: "from-violet/20 to-purple-500/20"
              },
              {
                icon: "🚀",
                title: "Learn by Doing",
                description: "Complete projects and get AI feedback on your work",
                color: "from-amber-500/20 to-orange-500/20"
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{
                  y: -8,
                  boxShadow: "0 20px 40px rgba(99, 102, 241, 0.15)"
                }}
                className="bg-surface border border-border-subtle rounded-2xl p-8 cursor-pointer transition-all group"
              >
                <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center text-4xl mb-6 group-hover:scale-110 transition-transform`}>
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">{feature.title}</h3>
                <p className="text-text-secondary leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-border-subtle/50">
        <div className="max-w-7xl mx-auto px-6 text-center text-text-muted text-sm">
          <p>© 2026 LearnSync AI. Built with Next.js & Hugging Face.</p>
        </div>
      </footer>
    </div>
  );
}
