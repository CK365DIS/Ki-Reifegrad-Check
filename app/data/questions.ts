export interface AnswerOption {
  label: string;
  value: number;
}

export interface Question {
  id: number;
  text: string;
  options: AnswerOption[];
  showFreeTextIf?: number[]; // Option indices (1-based) that trigger free text: 3 = "Pilotprojekte", 4 = "KI integriert"
}

export const QUESTIONS: Question[] = [
  {
    id: 1,
    text: "Wie digital sind Ihre Geschäftsprozesse aktuell aufgestellt?",
    options: [
      { label: "Überwiegend analog", value: 1 },
      { label: "Teilweise digital", value: 2 },
      { label: "Größtenteils digital", value: 3 },
      { label: "Vollständig digital", value: 4 },
    ],
  },
  {
    id: 2,
    text: "Wie würden Sie die Datenqualität in Ihrem Unternehmen beschreiben?",
    options: [
      { label: "Daten liegen kaum strukturiert vor", value: 1 },
      { label: "Teilweise strukturiert, aber lückenhaft", value: 2 },
      { label: "Gut strukturiert in einzelnen Bereichen", value: 3 },
      { label: "Durchgängig hohe Datenqualität", value: 4 },
    ],
  },
  {
    id: 3,
    text: "Haben Sie sich bereits mit dem Thema Künstliche Intelligenz beschäftigt?",
    options: [
      { label: "Nein, noch gar nicht", value: 1 },
      { label: "Ja, oberflächlich informiert", value: 2 },
      { label: "Ja, intensiv recherchiert", value: 3 },
      { label: "Ja, bereits konkrete Pläne", value: 4 },
    ],
  },
  {
    id: 4,
    text: "Wird KI in Ihrem Unternehmen bereits eingesetzt?",
    options: [
      { label: "Nein, kein Einsatz", value: 1 },
      { label: "Einzelne Mitarbeiter nutzen KI-Tools privat", value: 2 },
      { label: "Pilotprojekte laufen", value: 3 },
      { label: "KI ist in Prozesse integriert", value: 4 },
    ],
    showFreeTextIf: [3, 4], // value 3 or 4 triggers free text
  },
  {
    id: 5,
    text: "Wie offen ist Ihre Unternehmenskultur gegenüber neuen Technologien?",
    options: [
      { label: "Eher skeptisch und zurückhaltend", value: 1 },
      { label: "Offen, aber abwartend", value: 2 },
      { label: "Aktiv interessiert", value: 3 },
      { label: "Innovationsgetrieben", value: 4 },
    ],
  },
  {
    id: 6,
    text: "Gibt es in Ihrem Unternehmen eine Digitalstrategie?",
    options: [
      { label: "Nein", value: 1 },
      { label: "In Ansätzen", value: 2 },
      { label: "Ja, aber nicht konsequent umgesetzt", value: 3 },
      { label: "Ja, klar definiert und gelebt", value: 4 },
    ],
  },
  {
    id: 7,
    text: "Wie gut sind Ihre Mitarbeiter im Umgang mit digitalen Tools geschult?",
    options: [
      { label: "Kaum Kenntnisse", value: 1 },
      { label: "Grundkenntnisse vorhanden", value: 2 },
      { label: "Gut geschult in Kernbereichen", value: 3 },
      { label: "Regelmäßige Weiterbildung", value: 4 },
    ],
  },
  {
    id: 8,
    text: "Wie gehen Sie aktuell mit dem Thema Datenschutz und KI-Compliance um?",
    options: [
      { label: "Noch nicht damit beschäftigt", value: 1 },
      { label: "Erste Überlegungen", value: 2 },
      { label: "Richtlinien in Arbeit", value: 3 },
      { label: "Klare Richtlinien und Prozesse", value: 4 },
    ],
  },
  {
    id: 9,
    text: "Haben Sie ein Budget für Digitalisierung und KI eingeplant?",
    options: [
      { label: "Nein", value: 1 },
      { label: "Wird gerade diskutiert", value: 2 },
      { label: "Ja, kleines Budget", value: 3 },
      { label: "Ja, festes Budget vorhanden", value: 4 },
    ],
  },
  {
    id: 10,
    text: "Was ist Ihr Hauptziel beim Einsatz von KI?",
    options: [
      { label: "Weiß ich noch nicht", value: 1 },
      { label: "Kosten senken", value: 2 },
      { label: "Prozesse beschleunigen", value: 3 },
      { label: "Neue Geschäftsmodelle entwickeln", value: 4 },
    ],
  },
];
