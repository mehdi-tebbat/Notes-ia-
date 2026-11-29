import { GoogleGenAI } from '@google/genai';
import { config } from '../config/env';
import { AppError } from '../middlewares/errorHandler';

class GeminiService {
  private client: GoogleGenAI | null = null;
  private model: string;

  constructor() {
    this.model = config.gemini.model;
  }

  private getClient(): GoogleGenAI {
    if (!config.gemini.apiKey) {
      throw new AppError(500, 'GEMINI_API_KEY is not configured. Please set it in backend/.env.');
    }

    if (!this.client) {
      this.client = new GoogleGenAI({ apiKey: config.gemini.apiKey });
    }

    return this.client;
  }

  private async generate(
    systemInstruction: string,
    contents: string,
    maxOutputTokens: number,
    fallbackMessage: string
  ): Promise<string> {
    const client = this.getClient();
    const response = await client.models.generateContent({
      model: this.model,
      contents,
      config: {
        systemInstruction,
        maxOutputTokens,
      },
    });

    return response.text?.trim() || fallbackMessage;
  }

  async summarize(text: string): Promise<string> {
    return this.generate(
      'You are a helpful assistant that summarizes text concisely. You MUST detect the language of the user\'s text and respond ONLY in that exact same language. If the text is in English, summarize in English. If in Arabic, summarize in Arabic. Never switch languages.',
      `Summarize the following text. Respond in the same language as the text below:\n\n${text}`,
      500,
      'Failed to generate summary'
    );
  }

  async rewrite(
    text: string,
    mode: 'comedy' | 'formal' | 'casual'
  ): Promise<string> {
    const modeInstructions = {
      comedy: 'Rewrite it in a humorous, witty, and entertaining tone. Add comedic elements while keeping the main message.',
      formal: 'Rewrite it in a formal, professional tone.',
      casual: 'Rewrite it in a casual, conversational tone.',
    };

    return this.generate(
      `You are a helpful assistant that rewrites text. ${modeInstructions[mode]} You MUST detect the language of the user's text and respond ONLY in that exact same language. Never switch languages.`,
      `Rewrite the following text in ${mode} style. Respond in the same language as the text below:\n\n${text}`,
      1000,
      'Failed to rewrite text'
    );
  }

  async translate(text: string): Promise<string> {
    return this.generate(
      `You are a professional translator. You MUST detect the language of the input text and translate it:
- If the text is in English → translate to Arabic
- If the text is in Arabic → translate to English
Maintain the original meaning, tone, and style. Output ONLY the translation, no explanations, no extra text.`,
      text,
      1000,
      'Failed to translate text'
    );
  }
}

export const geminiService = new GeminiService();
