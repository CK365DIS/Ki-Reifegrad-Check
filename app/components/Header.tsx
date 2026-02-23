"use client";

const TOTAL_QUESTIONS = 10;

interface HeaderProps {
  step?: number; // 0 = start, 1..10 = question index, 11 = result
  showProgress?: boolean;
}

export default function Header({ step = 0, showProgress = false }: HeaderProps) {
  const progress =
    step > 0 && step <= TOTAL_QUESTIONS ? (step / TOTAL_QUESTIONS) * 100 : 0;

  return (
    <header className="border-b border-white/10 bg-background/95 backdrop-blur sticky top-0 z-10">
      <div className="max-w-2xl mx-auto px-4 py-4">
        <h1 className="text-xl font-semibold text-[#f0f0f5] tracking-tight">
          Digital IT Sekretariat
        </h1>
        <p className="text-sm text-[#a0a0b0] mt-0.5">KI-Reifegrad-Check</p>
        {showProgress && (
          <div className="mt-4">
            <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
              <div
                className="h-full bg-primary rounded-full transition-all duration-300 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="text-xs text-[#a0a0b0] mt-1.5">
              Frage {Math.min(step, TOTAL_QUESTIONS)} von {TOTAL_QUESTIONS}
            </p>
          </div>
        )}
      </div>
    </header>
  );
}
