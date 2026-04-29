"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, BrainCircuit, Target, Zap } from "lucide-react";

export default function Home() {
  return (
    <main className="relative flex-1 flex flex-col items-center justify-center p-6 sm:p-12 text-center w-full min-h-screen overflow-hidden">
      
      {/* Background Decorative Elements */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-gold-500/20 blur-[120px] rounded-full animate-pulse-slow pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-zinc-800/50 blur-[120px] rounded-full animate-float pointer-events-none" />
      
      <div className="absolute inset-0 bg-[url('/noise.svg')] opacity-[0.03] pointer-events-none" />

      <div className="relative z-10 w-full max-w-5xl mx-auto flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-8 pt-20 flex flex-col items-center"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.03] border border-white/[0.08] backdrop-blur-md shadow-[0_0_15px_rgba(250,204,21,0.05)]">
            <span className="w-2 h-2 rounded-full bg-gold-400 animate-pulse" />
            <span className="text-zinc-300 text-xs sm:text-sm font-medium tracking-widest uppercase">
              Identity Clarity System
            </span>
          </div>
          
          <h1 className="text-5xl sm:text-7xl font-extrabold tracking-tighter text-white leading-[1.1] max-w-4xl">
            Discover Who You Truly Are — <br className="hidden sm:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-br from-gold-300 via-gold-500 to-gold-700 filter drop-shadow-sm">
              And Who You Are Becoming
            </span>
          </h1>
          
          <p className="text-lg sm:text-xl text-zinc-400 max-w-2xl mx-auto leading-relaxed font-light">
            Most people are not living from their true identity. This assessment reveals the gap between who you are and who you&apos;ve become.
          </p>

          <div className="pt-6">
            <Link
              href="/assessment"
              className="group relative inline-flex items-center justify-center gap-3 px-8 py-4 bg-gold-500 text-zinc-950 font-bold rounded-full overflow-hidden transition-all duration-500 hover:scale-[1.02] hover:bg-gold-400 shadow-[0_0_40px_-10px_rgba(234,179,8,0.4)] hover:shadow-[0_0_60px_-15px_rgba(234,179,8,0.6)]"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
              Take the Identity Test
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform duration-300" />
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="mt-32 grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 text-left w-full pb-20 relative z-10"
        >
          <div className="group p-8 rounded-3xl bg-zinc-900/40 border border-white/[0.05] backdrop-blur-2xl hover:bg-zinc-800/50 hover:border-gold-500/30 transition-all duration-500 hover:-translate-y-2 shadow-xl hover:shadow-gold-500/10">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-zinc-800 to-zinc-900 border border-white/[0.05] flex items-center justify-center mb-6 group-hover:scale-110 group-hover:border-gold-500/50 transition-all duration-500 shadow-inner">
              <BrainCircuit className="w-7 h-7 text-gold-400 group-hover:text-gold-300 transition-colors" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3 tracking-tight">Identity Confusion</h3>
            <p className="text-zinc-400 leading-relaxed font-light">
              Stop performing and start being. Discover where your internal misalignment is holding you back.
            </p>
          </div>

          <div className="group p-8 rounded-3xl bg-zinc-900/40 border border-white/[0.05] backdrop-blur-2xl hover:bg-zinc-800/50 hover:border-gold-500/30 transition-all duration-500 hover:-translate-y-2 shadow-xl hover:shadow-gold-500/10">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-zinc-800 to-zinc-900 border border-white/[0.05] flex items-center justify-center mb-6 group-hover:scale-110 group-hover:border-gold-500/50 transition-all duration-500 shadow-inner">
              <Target className="w-7 h-7 text-gold-400 group-hover:text-gold-300 transition-colors" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3 tracking-tight">Gain Clarity</h3>
            <p className="text-zinc-400 leading-relaxed font-light">
              Get clear on your true identity and align your beliefs, purpose, and actions.
            </p>
          </div>

          <div className="group p-8 rounded-3xl bg-zinc-900/40 border border-white/[0.05] backdrop-blur-2xl hover:bg-zinc-800/50 hover:border-gold-500/30 transition-all duration-500 hover:-translate-y-2 shadow-xl hover:shadow-gold-500/10">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-zinc-800 to-zinc-900 border border-white/[0.05] flex items-center justify-center mb-6 group-hover:scale-110 group-hover:border-gold-500/50 transition-all duration-500 shadow-inner">
              <Zap className="w-7 h-7 text-gold-400 group-hover:text-gold-300 transition-colors" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3 tracking-tight">Experience Transformation</h3>
            <p className="text-zinc-400 leading-relaxed font-light">
              Receive personalized AI insights on your next steps toward meaningful alignment.
            </p>
          </div>
        </motion.div>
      </div>
    </main>
  );
}
