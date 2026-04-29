"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft, Share2, RefreshCw } from "lucide-react";
import { useAssessment } from "@/context/AssessmentContext";
import { cn } from "@/lib/utils";

export default function ResultPage() {
  const router = useRouter();
  const { scores, totalScore, profile, weakestAreas, resetAssessment } = useAssessment();
  const [insight, setInsight] = useState<any | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (totalScore === 0) {
      router.push("/");
      return;
    }

    const fetchInsight = async () => {
      try {
        const response = await fetch("/api/analyze", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ profile, scores, weakestAreas }),
        });
        const data = await response.json();
        if (data.insight) {
          setInsight(data.insight);
        }
      } catch (error) {
        console.error("Failed to fetch insight:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchInsight();
  }, [totalScore, profile, scores, weakestAreas, router]);

  const handleRetake = () => {
    resetAssessment();
    router.push("/");
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: "My Identity Profile",
        text: `I just took the Identity Clarity Test and my profile is ${profile}!`,
        url: window.location.origin,
      }).catch((e) => console.log(e));
    } else {
      alert("Sharing not supported on this browser.");
    }
  };

  const descriptions: Record<string, string> = {
    "Drifter": "You are navigating life without a clear internal compass. It's time to discover your authentic self.",
    "Performer": "You are succeeding on the outside but feeling disconnected on the inside. You are living for others rather than yourself.",
    "Seeker": "You are on the journey of discovery, asking the right questions, and working toward internal alignment.",
    "Aligned": "You have a strong sense of who you are and are making decisions that reflect your true self.",
    "Builder": "You are deeply rooted in your identity and actively using your purpose to create impact and legacy."
  };

  if (totalScore === 0) return null; // Wait for redirect

  return (
    <main className="flex-1 p-6 sm:p-12 max-w-4xl mx-auto w-full min-h-screen">
      <div className="pt-10 mb-8">
        <button
          onClick={() => router.push("/")}
          className="flex items-center gap-2 text-sm text-zinc-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back Home
        </button>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-12"
      >
        <div className="text-center space-y-4">
          <h1 className="text-gold-500 font-bold text-lg tracking-wider uppercase">Your Identity Profile</h1>
          <h2 className="text-5xl sm:text-7xl font-extrabold text-white">{profile}</h2>
          <p className="text-xl text-zinc-400 max-w-2xl mx-auto">
            {descriptions[profile]}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="p-8 rounded-3xl bg-zinc-900/50 border border-zinc-800">
            <h3 className="text-2xl font-bold text-white mb-6">Score Breakdown</h3>
            <div className="space-y-6">
              {Object.entries(scores).map(([dimension, score]) => (
                <div key={dimension} className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-zinc-300 font-medium">{dimension}</span>
                    <span className="text-zinc-500">{score} / 25</span>
                  </div>
                  <div className="h-2 w-full bg-zinc-800 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${(score / 25) * 100}%` }}
                      transition={{ duration: 1, delay: 0.5 }}
                      className={cn(
                        "h-full rounded-full",
                        weakestAreas.includes(dimension as any) ? "bg-red-500/80" : "bg-gold-500"
                      )}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="p-8 rounded-3xl bg-zinc-900/50 border border-zinc-800 flex flex-col">
            <h3 className="text-2xl font-bold text-white mb-6">Personalized Insights</h3>
            {isLoading ? (
              <div className="flex-1 flex flex-col items-center justify-center space-y-4 text-zinc-400">
                <div className="w-8 h-8 border-2 border-zinc-600 border-t-gold-500 rounded-full animate-spin" />
                <p>Generating personalized insights...</p>
              </div>
            ) : insight ? (
              <div className="flex-1 flex flex-col gap-6">
                <div>
                  <h4 className="text-gold-500 text-sm font-semibold tracking-wider uppercase mb-2">Diagnosis</h4>
                  <p className="text-zinc-300 leading-relaxed text-sm">{insight.diagnosis}</p>
                </div>
                <div>
                  <h4 className="text-gold-500 text-sm font-semibold tracking-wider uppercase mb-2">Areas for Growth</h4>
                  <p className="text-zinc-300 leading-relaxed text-sm">{insight.weakestAreas}</p>
                </div>
                <div>
                  <h4 className="text-gold-500 text-sm font-semibold tracking-wider uppercase mb-2">Transformation Stage</h4>
                  <p className="text-zinc-300 leading-relaxed text-sm">{insight.transformationStage}</p>
                </div>
                <div className="bg-gold-500/10 border border-gold-500/20 p-4 rounded-xl">
                  <h4 className="text-gold-400 text-sm font-semibold tracking-wider uppercase mb-2">Strategic Next Step</h4>
                  <p className="text-white font-medium leading-relaxed text-sm">{insight.nextStep}</p>
                </div>
              </div>
            ) : (
              <div className="flex-1 flex items-center justify-center text-zinc-500">
                No insights could be generated at this time.
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8 pb-20">
          <button
            onClick={handleRetake}
            className="flex items-center gap-2 px-8 py-4 bg-zinc-800 text-white font-medium rounded-full hover:bg-zinc-700 transition-colors"
          >
            <RefreshCw className="w-5 h-5" />
            Retake Assessment
          </button>
          
          <button
            onClick={handleShare}
            className="flex items-center gap-2 px-8 py-4 bg-gold-500 text-zinc-950 font-semibold rounded-full hover:bg-gold-400 transition-colors shadow-[0_0_30px_-10px_rgba(234,179,8,0.4)]"
          >
            <Share2 className="w-5 h-5" />
            Share Results
          </button>
        </div>
      </motion.div>
    </main>
  );
}
