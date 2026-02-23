"use client";

import { useState, useCallback } from "react";
import Header from "./components/Header";
import StartScreen from "./components/StartScreen";
import QuestionCard from "./components/QuestionCard";
import ResultScreen from "./components/ResultScreen";
import { QUESTIONS } from "./data/questions";
import { getMaturityLevel } from "./data/maturity";

type Phase = "start" | "quiz" | "result";

export default function Home() {
  const [phase, setPhase] = useState<Phase>("start");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<number[]>(Array(QUESTIONS.length).fill(0));
  const [freeText, setFreeText] = useState("");

  const currentQuestion = QUESTIONS[currentIndex];
  const selectedValue = answers[currentIndex] || null;
  const showFreeText =
    currentQuestion?.id === 4 &&
    currentQuestion?.showFreeTextIf != null &&
    selectedValue != null &&
    currentQuestion.showFreeTextIf.includes(selectedValue);

  const handleStart = useCallback(() => {
    setPhase("quiz");
    setCurrentIndex(0);
    setAnswers(Array(QUESTIONS.length).fill(0));
    setFreeText("");
  }, []);

  const handleSelect = useCallback((value: number) => {
    setAnswers((prev) => {
      const next = [...prev];
      next[currentIndex] = value;
      return next;
    });
  }, [currentIndex]);

  const handleBack = useCallback(() => {
    if (currentIndex === 0) {
      setPhase("start");
    } else {
      setCurrentIndex((i) => i - 1);
    }
  }, [currentIndex]);

  const handleNext = useCallback(() => {
    if (currentIndex === QUESTIONS.length - 1) {
      setPhase("result");
    } else {
      setCurrentIndex((i) => i + 1);
    }
  }, [currentIndex]);

  const canNext = selectedValue != null && selectedValue > 0;

  const totalScore = answers.reduce((sum, a) => sum + a, 0);
  const level = getMaturityLevel(totalScore);

  return (
    <main className="min-h-screen">
      <Header
        step={phase === "quiz" ? currentIndex + 1 : phase === "result" ? 11 : 0}
        showProgress={phase === "quiz"}
      />
      {phase === "start" && <StartScreen onStart={handleStart} />}
      {phase === "quiz" && currentQuestion && (
        <QuestionCard
          question={currentQuestion}
          selectedValue={selectedValue}
          onSelect={handleSelect}
          freeText={freeText}
          onFreeTextChange={setFreeText}
          showFreeText={showFreeText}
          onBack={handleBack}
          onNext={handleNext}
          canNext={canNext}
        />
      )}
      {phase === "result" && (
        <ResultScreen
          level={level}
          totalScore={totalScore}
          freeText={freeText.trim() ? freeText : undefined}
        />
      )}
    </main>
  );
}
