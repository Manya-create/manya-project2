
import { GoogleGenAI, Chat, Modality } from "@google/genai";
import { SYSTEM_PROMPT } from "../constants";

export class GeminiService {
  private ai: GoogleGenAI;
  private chat: Chat;

  constructor() {
    const apiKey = process.env.API_KEY;
    if (!apiKey) {
      throw new Error("API Key not found in environment.");
    }
    this.ai = new GoogleGenAI({ apiKey });
    this.chat = this.ai.chats.create({
      model: 'gemini-3-flash-preview',
      config: {
        systemInstruction: SYSTEM_PROMPT,
        temperature: 0.7,
      },
    });
  }

  async sendMessageStream(message: string, onChunk: (chunk: string) => void, imageBase64?: string) {
    try {
      if (imageBase64) {
        // For multimodal, we use generateContent directly as it's often more reliable for single visual queries
        const response = await this.ai.models.generateContent({
          model: 'gemini-3-flash-preview',
          contents: {
            role: 'user',
            parts: [
              { text: message || "What is this item and how should I dispose of it or recycle it?" },
              {
                inlineData: {
                  mimeType: 'image/jpeg',
                  data: imageBase64.split(',')[1] // remove data:image/jpeg;base64,
                }
              }
            ]
          },
          config: {
            systemInstruction: SYSTEM_PROMPT
          }
        });
        onChunk(response.text || "I can see the image, but I'm having trouble describing it.");
      } else {
        const result = await this.chat.sendMessageStream({ message });
        for await (const chunk of result) {
          if (chunk.text) {
            onChunk(chunk.text);
          }
        }
      }
    } catch (error) {
      console.error("Gemini API Error:", error);
      onChunk("\n\n[Error: Connection interrupted or image too large]");
    }
  }

  async speak(text: string): Promise<AudioBuffer | null> {
    try {
      const response = await this.ai.models.generateContent({
        model: "gemini-2.5-flash-preview-tts",
        contents: [{ parts: [{ text }] }],
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName: 'Kore' },
            },
          },
        },
      });

      const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
      if (!base64Audio) return null;

      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
      return await this.decodeAudioData(this.decodeBase64(base64Audio), audioCtx, 24000, 1);
    } catch (error) {
      console.error("TTS Error:", error);
      return null;
    }
  }

  private decodeBase64(base64: string): Uint8Array {
    const binaryString = atob(base64);
    const bytes = new Uint8Array(binaryString.length);
    for (let i = 0; i < binaryString.length; i++) {
      bytes[i] = binaryString.charCodeAt(i);
    }
    return bytes;
  }

  private async decodeAudioData(data: Uint8Array, ctx: AudioContext, sampleRate: number, numChannels: number): Promise<AudioBuffer> {
    const dataInt16 = new Int16Array(data.buffer);
    const frameCount = dataInt16.length / numChannels;
    const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);
    for (let channel = 0; channel < numChannels; channel++) {
      const channelData = buffer.getChannelData(channel);
      for (let i = 0; i < frameCount; i++) {
        channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
      }
    }
    return buffer;
  }
}

export const geminiService = new GeminiService();
