"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowLeft } from "lucide-react";
import { questions } from "@/data/questions";
import { useAssessment } from "@/context/AssessmentContext";
import { cn } from "@/lib/utils";

export default function AssessmentPage() {
  const router = useRouter();
  const { setScores, resetAssessment } = useAssessment();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [isFinishing, setIsFinishing] = useState(false);

  const question = questions[currentIndex];
  const progress = ((currentIndex) / questions.length) * 100;

  const handleSelect = (value: number) => {
    setAnswers((prev) => ({ ...prev, [question.id]: value }));
    setTimeout(() => {
      handleNext(value);
    }, 400); // smooth auto-advance after selection
  };

  const handleNext = (overrideValue?: number) => {
    const value = overrideValue ?? answers[question.id];
    if (!value) return;

    if (currentIndex < questions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      finishAssessment(value);
    }
  };

  const handleBack = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  };

  const finishAssessment = (lastAnswerValue?: number) => {
    setIsFinishing(true);
    const finalAnswers = { ...answers };
    if (lastAnswerValue) {
      finalAnswers[question.id] = lastAnswerValue;
    }

    // Calculate scores
    resetAssessment(); // clear previous
    const newScores = {
      "Identity Clarity": 0,
      "Belief Alignment": 0,
      "Internal Conflict": 0,
      "Purpose Alignment": 0,
      "Behavioral Consistency": 0,
    };

    questions.forEach((q) => {
      let val = finalAnswers[q.id] || 3; // default middle if somehow missed
      if (q.reverseScore) {
        val = 6 - val; // 1->5, 2->4, 3->3, 4->2, 5->1
      }
      newScores[q.dimension] += val;
    });

    setScores(newScores);
    
    setTimeout(() => {
      router.push("/result");
    }, 1000);
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Progress Bar */}
      <div className="w-full h-1.5 bg-zinc-900 fixed top-0 left-0 z-50">
        <motion.div
          className="h-full bg-gold-500"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ ease: "easeInOut", duration: 0.5 }}
        />
      </div>

      <main className="flex-1 flex flex-col items-center justify-center p-6 sm:p-12 max-w-2xl mx-auto w-full">
        {isFinishing ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center justify-center space-y-6"
          >
            <div className="w-16 h-16 border-4 border-gold-500/30 border-t-gold-500 rounded-full animate-spin" />
            <h2 className="text-2xl font-bold text-white">Analyzing your identity...</h2>
            <p className="text-zinc-400">Generating personalized insights</p>
          </motion.div>
        ) : (
          <div className="w-full">
            <div className="mb-12 flex justify-between items-center text-sm font-medium text-zinc-500">
              <span>Question {currentIndex + 1} of {questions.length}</span>
              <span className="text-gold-500">{question.dimension}</span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="space-y-12"
              >
                <h2 className="text-3xl sm:text-4xl font-semibold text-white leading-tight">
                  {question.text}
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
                  {[1, 2, 3, 4, 5].map((value) => {
                    const isSelected = answers[question.id] === value;
                    return (
                      <button
                        key={value}
                        onClick={() => handleSelect(value)}
                        className={cn(
                          "py-4 px-2 rounded-xl border text-lg font-medium transition-all duration-200",
                          isSelected
                            ? "bg-gold-500 border-gold-500 text-zinc-950 scale-105 shadow-[0_0_20px_-5px_rgba(234,179,8,0.5)]"
                            : "bg-zinc-900/50 border-zinc-800 text-zinc-300 hover:bg-zinc-800 hover:border-zinc-700"
                        )}
                      >
                        {value}
                      </button>
                    );
                  })}
                </div>
                <div className="flex justify-between text-xs text-zinc-500 font-medium px-2">
                  <span>Strongly Disagree</span>
                  <span>Strongly Agree</span>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="mt-16 flex items-center justify-between">
              <button
                onClick={handleBack}
                disabled={currentIndex === 0}
                className={cn(
                  "flex items-center gap-2 px-6 py-3 rounded-full font-medium transition-colors",
                  currentIndex === 0
                    ? "opacity-0 pointer-events-none"
                    : "text-zinc-400 hover:text-white hover:bg-zinc-900"
                )}
              >
                <ArrowLeft className="w-4 h-4" />
                Back
              </button>

              <button
                onClick={() => handleNext()}
                disabled={!answers[question.id]}
                className={cn(
                  "flex items-center gap-2 px-6 py-3 rounded-full font-medium transition-all",
                  answers[question.id]
                    ? "bg-zinc-100 text-zinc-900 hover:bg-white"
                    : "bg-zinc-900 text-zinc-600 cursor-not-allowed"
                )}
              >
                Next
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
