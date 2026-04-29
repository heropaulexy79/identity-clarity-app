"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

export type Dimension = "Identity Clarity" | "Belief Alignment" | "Internal Conflict" | "Purpose Alignment" | "Behavioral Consistency";

export type Scores = Record<Dimension, number>;

interface AssessmentContextType {
  scores: Scores;
  setScores: React.Dispatch<React.SetStateAction<Scores>>;
  totalScore: number;
  profile: string;
  weakestAreas: Dimension[];
  resetAssessment: () => void;
}

const defaultScores: Scores = {
  "Identity Clarity": 0,
  "Belief Alignment": 0,
  "Internal Conflict": 0,
  "Purpose Alignment": 0,
  "Behavioral Consistency": 0,
};

const AssessmentContext = createContext<AssessmentContextType | undefined>(undefined);

export function AssessmentProvider({ children }: { children: React.ReactNode }) {
  const [scores, setScores] = useState<Scores>(defaultScores);

  useEffect(() => {
    const saved = localStorage.getItem("identity_scores");
    if (saved) {
      try {
        setScores(JSON.parse(saved));
      } catch (e) {}
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("identity_scores", JSON.stringify(scores));
  }, [scores]);

  const totalScore = Object.values(scores).reduce((a, b) => a + b, 0);

  let profile = "Drifter";
  if (totalScore >= 111) profile = "Builder";
  else if (totalScore >= 96) profile = "Aligned";
  else if (totalScore >= 76) profile = "Seeker";
  else if (totalScore >= 51) profile = "Performer";

  // Calculate 2 weakest areas
  const weakestAreas = Object.entries(scores)
    .sort((a, b) => a[1] - b[1])
    .slice(0, 2)
    .map(([key]) => key as Dimension);

  const resetAssessment = () => {
    setScores(defaultScores);
    localStorage.removeItem("identity_scores");
  };

  return (
    <AssessmentContext.Provider value={{ scores, setScores, totalScore, profile, weakestAreas, resetAssessment }}>
      {children}
    </AssessmentContext.Provider>
  );
}

export function useAssessment() {
  const context = useContext(AssessmentContext);
  if (context === undefined) {
    throw new Error("useAssessment must be used within an AssessmentProvider");
  }
  return context;
}
