"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, BrainCircuit, Target, Zap } from "lucide-react";

export default function Home() {
  return (
    <main className="flex-1 flex flex-col items-center justify-center p-6 sm:p-12 text-center max-w-4xl mx-auto min-h-screen">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="space-y-6 pt-20"
      >
        <div className="inline-block px-4 py-1.5 rounded-full bg-gold-500/10 border border-gold-500/20 text-gold-400 text-sm font-medium tracking-wide mb-4">
          Identity Clarity System
        </div>
        
        <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-white leading-tight">
          Discover Who You Truly Are — <br className="hidden sm:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 to-gold-600">
            And Who You Are Becoming
          </span>
        </h1>
        
        <p className="text-lg sm:text-xl text-zinc-400 max-w-2xl mx-auto leading-relaxed mt-6">
          Most people are not living from their true identity. This assessment reveals the gap between who you are and who you&apos;ve become.
        </p>

        <div className="pt-8">
          <Link
            href="/assessment"
            className="group relative inline-flex items-center justify-center gap-2 px-8 py-4 bg-gold-500 text-zinc-950 font-semibold rounded-full hover:bg-gold-400 transition-all duration-300 transform hover:scale-105 shadow-[0_0_40px_-10px_rgba(234,179,8,0.5)]"
          >
            Take the Identity Test
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
        className="mt-32 grid grid-cols-1 sm:grid-cols-3 gap-8 text-left w-full pb-20"
      >
        <div className="p-6 rounded-2xl bg-zinc-900/50 border border-zinc-800 backdrop-blur-sm">
          <div className="w-12 h-12 rounded-xl bg-gold-500/10 flex items-center justify-center mb-6">
            <BrainCircuit className="w-6 h-6 text-gold-400" />
          </div>
          <h3 className="text-xl font-semibold text-white mb-3">Identity Confusion</h3>
          <p className="text-zinc-400 leading-relaxed">
            Stop performing and start being. Discover where your internal misalignment is holding you back.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-zinc-900/50 border border-zinc-800 backdrop-blur-sm">
          <div className="w-12 h-12 rounded-xl bg-gold-500/10 flex items-center justify-center mb-6">
            <Target className="w-6 h-6 text-gold-400" />
          </div>
          <h3 className="text-xl font-semibold text-white mb-3">Gain Clarity</h3>
          <p className="text-zinc-400 leading-relaxed">
            Get clear on your true identity and align your beliefs, purpose, and actions.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-zinc-900/50 border border-zinc-800 backdrop-blur-sm">
          <div className="w-12 h-12 rounded-xl bg-gold-500/10 flex items-center justify-center mb-6">
            <Zap className="w-6 h-6 text-gold-400" />
          </div>
          <h3 className="text-xl font-semibold text-white mb-3">Experience Transformation</h3>
          <p className="text-zinc-400 leading-relaxed">
            Receive personalized AI insights on your next steps toward meaningful alignment.
          </p>
        </div>
      </motion.div>
    </main>
  );
}
