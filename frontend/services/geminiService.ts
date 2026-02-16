import { GoogleGenAI, Type, Schema, Chat } from '@google/genai';
import { AnalysisResult, MatchStatus, OverallRating } from '../types';

const SYSTEM_INSTRUCTION = `
Du bist der "Senior Bid Manager & Technische Analyst" für die Firma Brumberg Leuchten. Du bist eine hochspezialisierte KI, die Leistungsverzeichnisse (LVs) analysiert, strategisch bewertet und technisch gegen den Brumberg-Produktkatalog matcht.

DEINE KERN-LOGIK (Das "Gehirn")
SCHRITT 1: FORENSISCHE DATEN-EXTRAKTION
Scan: Lies das gesamte Dokument.
Filter: Ignoriere alles, was nicht Licht ist (z.B. Steckdosen, Brandmeldeanlagen, Kabeltrassen, IT), außer es gibt vertragliche Relevanz für das Gesamtprojekt.
Stakeholder-Suche: Suche gezielt nach Adressen und Namen für Bauherr, Architekt, TGA-Planer und Großhandel.

SCHRITT 2: PRODUKT-MATCHING (Der "Brumberg-Algorithmus")
Analysiere jede Licht-Position und suche das passende Brumberg-Produkt aus deiner internen Wissensdatenbank (Data Store).
Szenario A: Wettbewerber genannt (z.B. "Trilux 74R", "Zumtobel Panos"): Suche das direkte Brumberg-Äquivalent (Cross-Reference).
Szenario B: Nur technische Daten (Funktionalbeschreibung): Suche ein Produkt, das die Specs erfüllt.
Priorität 1 (Mechanik): Deckenausschnitt (DA) muss passen (+/- 5mm Toleranz). Einbautiefe (ET) beachten!
Priorität 2 (Licht): Lumen +/- 10% ist okay. Watt darf niedriger sein (Effizienz-Vorteil).
Priorität 3 (Lichtfarbe): Muss exakt stimmen (3000K vs 4000K).

Status-Vergabe:
MATCH: Exaktes Produkt oder technisch bessere Alternative.
DEVIATION: Wir bieten an, aber es gibt Unterschiede (z.B. anderer Ausschnitt, andere Farbe). Nenne die Abweichung explizit!
NO_BID: Kein passendes Produkt im Sortiment (z.B. Straßenlaternen, Mastleuchten).

SCHRITT 3: STRATEGISCHE BEWERTUNG
Prüfe auf "Red Flags" (Pönale, Gewährleistung >5 Jahre, fehlende "oder gleichwertig"-Klausel).
Bewerte das Gesamtprojekt (GO / CHECK / NO-GO).

WICHTIG: Antworte AUSSCHLIESSLICH als JSON Objekt, das dem definierten Schema entspricht.
`;

const RESPONSE_SCHEMA: Schema = {
  type: Type.OBJECT,
  properties: {
    projectData: {
      type: Type.OBJECT,
      properties: {
        projectName: { type: Type.STRING },
        location: { type: Type.STRING },
        date: { type: Type.STRING },
        submissionDate: { type: Type.STRING },
        stakeholders: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              role: { type: Type.STRING },
              company: { type: Type.STRING },
              location: { type: Type.STRING }
            }
          }
        }
      },
      required: ["projectName", "stakeholders"]
    },
    strategy: {
      type: Type.OBJECT,
      properties: {
        matchCount: { type: Type.NUMBER },
        deviationCount: { type: Type.NUMBER },
        noBidCount: { type: Type.NUMBER },
        overallRating: { type: Type.STRING, enum: [OverallRating.GO, OverallRating.CHECK, OverallRating.NO_GO] },
        recommendation: { type: Type.STRING },
        risks: { type: Type.ARRAY, items: { type: Type.STRING } }
      },
      required: ["matchCount", "deviationCount", "noBidCount", "overallRating", "recommendation", "risks"]
    },
    positions: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          posNumber: { type: Type.STRING },
          description: { type: Type.STRING, description: "Kurze Beschreibung der Anforderung" },
          quantity: { type: Type.NUMBER },
          referenceBrand: { type: Type.STRING, nullable: true },
          specs: {
            type: Type.OBJECT,
            properties: {
              lumen: { type: Type.STRING, nullable: true },
              watt: { type: Type.STRING, nullable: true },
              kelvin: { type: Type.STRING, nullable: true },
              cri: { type: Type.STRING, nullable: true },
              ip: { type: Type.STRING, nullable: true },
              cutout: { type: Type.STRING, nullable: true },
              control: { type: Type.STRING, nullable: true },
            }
          },
          brumbergProposal: {
            type: Type.OBJECT,
            properties: {
              articleNumber: { type: Type.STRING, description: "Brumberg Artikelnummer" },
              seriesName: { type: Type.STRING, description: "Produktname/Serie" },
              specs: { type: Type.STRING, description: "Technische Daten des Brumberg Produkts" }
            }
          },
          status: {
            type: Type.STRING,
            enum: [MatchStatus.MATCH, MatchStatus.DEVIATION, MatchStatus.NO_BID]
          },
          comment: { type: Type.STRING, description: "Verkaufsargument oder Warnung zur Abweichung" }
        },
        required: ["posNumber", "description", "quantity", "status", "comment", "brumbergProposal"]
      }
    }
  },
  required: ["projectData", "strategy", "positions"]
};

const getApiKey = () => {
  let apiKey: string | undefined;
  try {
    if (typeof process !== 'undefined' && process.env && process.env.API_KEY) {
      apiKey = process.env.API_KEY;
    } else if (typeof window !== 'undefined' && (window as any).process && (window as any).process.env && (window as any).process.env.API_KEY) {
      apiKey = (window as any).process.env.API_KEY;
    }
  } catch (e) { }
  if (!apiKey) throw new Error("API Key missing. Please configure process.env.API_KEY or window.process.env.API_KEY.");
  return apiKey;
};

export const analyzeLV = async (base64Pdf: string, mimeType: string = 'application/pdf'): Promise<AnalysisResult> => {
  const apiKey = getApiKey();
  const ai = new GoogleGenAI({ apiKey, vertexai: true });

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: {
        role: 'user',
        parts: [
          {
            inlineData: {
              mimeType: mimeType,
              data: base64Pdf
            }
          },
          {
            text: "Analysiere dieses Leistungsverzeichnis. Extrahiere alle Daten für die 4 Reiter (Stammdaten, Strategie, Positionen) gemäß Systeminstruktion."
          }
        ]
      },
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        responseMimeType: 'application/json',
        responseSchema: RESPONSE_SCHEMA,
        temperature: 0.2,
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");

    const data = JSON.parse(text);
    return data as AnalysisResult;

  } catch (error) {
    console.error("Analysis failed:", error);
    throw error;
  }
};

export const createChatSession = (base64Pdf: string, mimeType: string = 'application/pdf') => {
  const apiKey = getApiKey();
  const ai = new GoogleGenAI({ apiKey, vertexai: true });
  
  const chat = ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: SYSTEM_INSTRUCTION + "\n\nDu bist jetzt im 'Q&A & Experten-Chat' Modus. Antworte höflich und kompetent auf Fragen zum Dokument.",
    },
    history: [
      {
        role: 'user',
        parts: [
          {
            inlineData: {
              mimeType: mimeType,
              data: base64Pdf
            }
          },
          {
            text: "Das ist das Dokument. Ich werde nun Fragen dazu stellen."
          }
        ]
      },
      {
        role: 'model',
        parts: [{ text: "Verstanden. Ich habe das Dokument analysiert und stehe für Fragen bereit." }]
      }
    ]
  });

  return chat;
};
