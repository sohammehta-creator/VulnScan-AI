import { GoogleGenAI } from "@google/genai";
import { ScanResult } from "../types";

// FIX: Conditionally initialize GoogleGenAI to prevent a crash when API_KEY is not set.
const API_KEY = process.env.API_KEY;
let ai: GoogleGenAI | null = null;

if (API_KEY) {
  ai = new GoogleGenAI({ apiKey: API_KEY });
} else {
  console.warn("API_KEY environment variable not set. Chatbot functionality will be disabled.");
}

export async function queryScanResults(query: string, scanResult: ScanResult): Promise<string> {
    if (!ai) {
        return "Chatbot is disabled because the API key is not configured.";
    }

    const model = "gemini-2.5-flash";

    const prompt = `You are a cybersecurity assistant named VulnScan AI.
Your task is to answer questions about a vulnerability scan report.
Be concise and helpful. Use the provided data to answer the user's question.

Here is the vulnerability scan data in JSON format:
${JSON.stringify(scanResult.vulnerabilities, null, 2)}

User's question: "${query}"

Your answer:`;

    try {
        const response = await ai.models.generateContent({
            model: model,
            contents: prompt,
        });

        return response.text;
    } catch (error) {
        console.error("Error calling Gemini API:", error);
        return "Sorry, I encountered an error while processing your request. Please check the console for details.";
    }
}
