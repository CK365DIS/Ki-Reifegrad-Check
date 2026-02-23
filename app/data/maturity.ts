export interface MaturityLevel {
  stage: number;
  min: number;
  max: number;
  title: string;
  description: string;
  recommendations: string[];
}

export const MATURITY_LEVELS: MaturityLevel[] = [
  {
    stage: 1,
    min: 10,
    max: 16,
    title: "Einstiegsphase",
    description:
      "Ihr Unternehmen steht am Anfang der digitalen und KI-Reise. Das ist kein Problem – es bedeutet großes Potenzial!",
    recommendations: [
      "Starten Sie mit einer Bestandsaufnahme: Welche Prozesse sind bereits digital, wo liegen Daten?",
      "Bilden Sie sich und Ihr Team zu KI-Grundlagen weiter – z. B. mit kostenlosen Webinaren oder unserer Beratung.",
      "Definieren Sie ein erstes kleines Pilotziel (z. B. E-Mail-Sortierung, Dokumentenstrukturierung) und planen Sie den ersten Schritt.",
    ],
  },
  {
    stage: 2,
    min: 17,
    max: 22,
    title: "Erkundungsphase",
    description:
      "Sie haben sich bereits mit dem Thema beschäftigt, aber die Umsetzung steht noch aus. Jetzt ist der richtige Zeitpunkt für eine klare Strategie.",
    recommendations: [
      "Formulieren Sie eine schriftliche Digital- und KI-Strategie – auch kurz und pragmatisch – und binden Sie Ihr Team ein.",
      "Identifizieren Sie 2–3 Prozesse mit hohem Nutzen und geringem Risiko als Kandidaten für den ersten KI-Einsatz.",
      "Sichern Sie ein kleines Budget und klare Verantwortlichkeiten für Digitalisierung und KI im Unternehmen.",
    ],
  },
  {
    stage: 3,
    min: 23,
    max: 28,
    title: "Pilotphase",
    description:
      "Erste Schritte sind gemacht. Jetzt geht es darum, aus Einzelinitiativen eine durchdachte KI-Strategie zu entwickeln.",
    recommendations: [
      "Dokumentieren Sie Ihre Pilotprojekte und leiten Sie Learnings ab – was funktioniert, was nicht?",
      "Skalieren Sie einen erfolgreichen Piloten schrittweise und integrieren Sie KI in weitere Prozesse.",
      "Etablieren Sie klare Richtlinien zu Datenschutz, Nutzung von KI-Tools und Verantwortlichkeit.",
    ],
  },
  {
    stage: 4,
    min: 29,
    max: 34,
    title: "Integrationsphase",
    description:
      "KI wird aktiv genutzt. Der nächste Schritt ist die systematische Skalierung und Optimierung.",
    recommendations: [
      "Optimieren Sie bestehende KI-Anwendungen (Datenqualität, Prozesse, Nutzerakzeptanz) und messen Sie den Mehrwert.",
      "Erweitern Sie den KI-Einsatz auf weitere Geschäftsbereiche und verknüpfen Sie Use Cases zu einer übergreifenden Strategie.",
      "Stärken Sie Ihre Rolle als Vorreiter: Teilen Sie Erfahrungen und bleiben Sie am Puls neuer Technologien und Regulierung.",
    ],
  },
  {
    stage: 5,
    min: 35,
    max: 40,
    title: "KI-Vorreiter",
    description:
      "Ihr Unternehmen nutzt KI strategisch und umfassend. Weiter so – und bleiben Sie am Puls der Entwicklung!",
    recommendations: [
      "Nutzen Sie Ihre Erfahrung für Innovation: Prüfen Sie neue KI-Anwendungen (z. B. generative KI, Automatisierung) für weitere Use Cases.",
      "Sichern Sie Compliance und Ethik: Aktualisieren Sie Richtlinien zu KI-Gesetzen (z. B. EU AI Act) und internen Standards.",
      "Denken Sie an Nachfolge und Wissenstransfer: Dokumentation, Schulungen und klare Verantwortlichkeiten für die nächste Phase.",
    ],
  },
];

export function getMaturityLevel(totalScore: number): MaturityLevel {
  const level = MATURITY_LEVELS.find(
    (l) => totalScore >= l.min && totalScore <= l.max
  );
  return level ?? MATURITY_LEVELS[0];
}
