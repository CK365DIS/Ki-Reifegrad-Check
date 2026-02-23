"use client";

import { Question } from "../data/questions";

interface QuestionCardProps {
  question: Question;
  selectedValue: number | null;
  onSelect: (value: number) => void;
  freeText?: string;
  onFreeTextChange?: (value: string) => void;
  showFreeText: boolean;
  onBack: () => void;
  onNext: () => void;
  canNext: boolean;
}

export default function QuestionCard({
  question,
  selectedValue,
  onSelect,
  freeText = "",
  onFreeTextChange,
  showFreeText,
  onBack,
  onNext,
  canNext,
}: QuestionCardProps) {
  return (
    <section className="max-w-2xl mx-auto px-4 py-8">
      <h2 className="text-lg font-medium text-[#f0f0f5] mb-6">
        {question.text}
      </h2>
      <ul className="space-y-3">
        {question.options.map((opt) => (
          <li key={opt.value}>
            <label className="flex items-start gap-3 p-4 rounded-xl border border-white/15 bg-white/5 cursor-pointer hover:bg-white/10 hover:border-primary/40 transition-colors has-[:checked]:border-primary has-[:checked]:bg-primary/10">
              <input
                type="radio"
                name={`q-${question.id}`}
                value={opt.value}
                checked={selectedValue === opt.value}
                onChange={() => onSelect(opt.value)}
                className="mt-1 w-4 h-4 rounded-full border-2 border-white/30 text-primary focus:ring-primary"
              />
              <span className="text-[#f0f0f5]">{opt.label}</span>
            </label>
          </li>
        ))}
      </ul>

      {showFreeText && (
        <div className="mt-6">
          <label className="block text-sm font-medium text-[#a0a0b0] mb-2">
            Bitte beschreiben Sie kurz, in welchem Bereich und wie Sie KI
            bereits einsetzen.
          </label>
          <textarea
            value={freeText}
            onChange={(e) => onFreeTextChange?.(e.target.value)}
            placeholder="z. B. E-Mail-Vorbereitung, Kundenservice, Dokumentenanalyse …"
            rows={4}
            className="w-full rounded-lg border border-white/15 bg-white/5 px-4 py-3 text-[#f0f0f5] placeholder-[#606070] focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
          />
        </div>
      )}

      <div className="flex justify-between items-center mt-8 gap-4">
        <button
          type="button"
          onClick={onBack}
          className="text-[#a0a0b0] hover:text-[#f0f0f5] font-medium transition-colors"
        >
          Zurück
        </button>
        <button
          type="button"
          onClick={onNext}
          disabled={!canNext}
          className="rounded-lg bg-primary hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed text-white font-medium px-6 py-2.5 transition-colors"
        >
          Weiter
        </button>
      </div>
    </section>
  );
}
