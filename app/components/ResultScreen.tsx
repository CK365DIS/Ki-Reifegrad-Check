"use client";

import { MaturityLevel } from "../data/maturity";

interface ResultScreenProps {
  level: MaturityLevel;
  totalScore: number;
  freeText?: string;
}

const MAX_SCORE = 40;

export default function ResultScreen({
  level,
  totalScore,
  freeText,
}: ResultScreenProps) {
  const percentage = Math.round((totalScore / MAX_SCORE) * 100);

  return (
    <section className="max-w-2xl mx-auto px-4 py-8 pb-16">
      <div className="text-center mb-8">
        <p className="text-sm text-[#a0a0b0] uppercase tracking-wider mb-1">
          Ihr KI-Reifegrad
        </p>
        <h2 className="text-3xl font-bold text-[#f0f0f5]">
          Stufe {level.stage} von 5 – {level.title}
        </h2>
        <p className="text-2xl font-semibold text-primary mt-2">
          {totalScore} von {MAX_SCORE} Punkten
        </p>
      </div>

      {/* Balkendiagramm: Gesamtpunktzahl */}
      <div className="mb-8">
        <p className="text-sm text-[#a0a0b0] mb-2">Punktzahl im Überblick</p>
        <div className="h-8 bg-white/10 rounded-lg overflow-hidden flex">
          <div
            className="h-full bg-gradient-to-r from-secondary to-primary rounded-l-lg transition-all duration-700"
            style={{ width: `${percentage}%` }}
          />
        </div>
        <div className="flex justify-between text-xs text-[#a0a0b0] mt-1">
          <span>10</span>
          <span>40</span>
        </div>
      </div>

      {/* Reifegrad-Stufen als 5 Segmente */}
      <div className="mb-8">
        <p className="text-sm text-[#a0a0b0] mb-2">Reifegrad-Stufen</p>
        <div className="flex rounded-lg overflow-hidden border border-white/10">
          {[1, 2, 3, 4, 5].map((stage) => (
            <div
              key={stage}
              className="flex-1 h-3 transition-colors"
              style={{
                backgroundColor:
                  stage <= level.stage
                    ? stage === level.stage
                      ? "var(--primary)"
                      : "rgba(232, 115, 74, 0.5)"
                    : "rgba(255,255,255,0.08)",
              }}
              title={`Stufe ${stage}`}
            />
          ))}
        </div>
        <div className="flex justify-between text-xs text-[#a0a0b0] mt-1">
          <span>1</span>
          <span>5</span>
        </div>
      </div>

      <div className="rounded-xl border border-white/15 bg-white/5 p-5 mb-8">
        <p className="text-[#f0f0f5] leading-relaxed">{level.description}</p>
      </div>

      {freeText && freeText.trim() && (
        <div className="mb-8">
          <h3 className="text-sm font-semibold text-[#a0a0b0] uppercase tracking-wider mb-2">
            Ihre aktuelle KI-Nutzung
          </h3>
          <div className="rounded-xl border border-white/15 bg-white/5 p-4">
            <p className="text-[#f0f0f5] whitespace-pre-wrap">{freeText}</p>
          </div>
        </div>
      )}

      <div className="mb-8">
        <h3 className="text-lg font-semibold text-[#f0f0f5] mb-4">
          Ihre nächsten Schritte – Roadmap
        </h3>
        <ol className="space-y-4">
          {level.recommendations.map((rec, i) => (
            <li key={i} className="flex gap-4">
              <span className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/20 text-primary font-semibold flex items-center justify-center text-sm">
                {i + 1}
              </span>
              <p className="text-[#e0e0ea] leading-relaxed pt-0.5">{rec}</p>
            </li>
          ))}
        </ol>
      </div>

      <div className="text-center">
        <a
          href="https://cal.com/ck365"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center rounded-lg bg-primary hover:bg-primary/90 text-white font-medium px-8 py-4 transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
        >
          Jetzt kostenloses Beratungsgespräch buchen
        </a>
      </div>
    </section>
  );
}
