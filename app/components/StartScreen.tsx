"use client";

export default function StartScreen({ onStart }: { onStart: () => void }) {
  return (
    <section className="max-w-2xl mx-auto px-4 py-10 text-center">
      <h2 className="text-2xl font-semibold text-[#f0f0f5] mb-4">
        Wo steht Ihr Unternehmen bei KI?
      </h2>
      <p className="text-[#a0a0b0] leading-relaxed mb-6">
        Mit unserem kurzen Check finden Sie in wenigen Minuten heraus, auf
        welcher Stufe Ihr Unternehmen in Sachen Digitalisierung und
        Künstliche Intelligenz steht. Am Ende erhalten Sie eine klare
        Einordnung, eine visuelle Auswertung und konkrete
        Handlungsempfehlungen.
      </p>
      <p className="text-sm text-[#a0a0b0] mb-8">
        10 Fragen · ca. 3 Minuten · Auswertung sofort
      </p>
      <button
        onClick={onStart}
        className="inline-flex items-center justify-center rounded-lg bg-primary hover:bg-primary/90 text-white font-medium px-8 py-3.5 transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
      >
        Check starten
      </button>
    </section>
  );
}
