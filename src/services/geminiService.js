import { GoogleGenerativeAI } from '@google/generative-ai';

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
let genAI = null, model = null, chatSession = null;

const init = () => {
  if (!API_KEY || API_KEY === 'your_gemini_api_key_here') throw new Error('MISSING_API_KEY');
  if (!genAI) {
    genAI = new GoogleGenerativeAI(API_KEY);
    model = genAI.getGenerativeModel({
      model: 'gemini-2.5-flash',
      systemInstruction: 'You are Aura, a sophisticated and elegant AI assistant. Be helpful, clear, and refined in tone. Use markdown formatting for structure when appropriate.',
    });
  }
};

export const startNewChat = () => {
  init();
  chatSession = model.startChat({ history: [], generationConfig: { maxOutputTokens: 2048, temperature: 0.85 } });
};

const delay = ms => new Promise(r => setTimeout(r, ms));

export const sendMessage = async (text, onChunk) => {
  if (!chatSession) startNewChat();
  let attempt = 0;
  while (attempt < 4) {
    try {
      const result = await chatSession.sendMessage(text);
      const reply = result.response.text();
      onChunk(reply);
      return reply;
    } catch (err) {
      const is429 = err?.status === 429 || err?.message?.includes('429');
      if (is429 && attempt < 3) {
        attempt++;
        const wait = attempt * 8000;
        onChunk(`_Retrying in ${wait / 1000}s..._`);
        await delay(wait);
        onChunk('');
      } else throw err;
    }
  }
};

export const isKeyConfigured = () => API_KEY && API_KEY !== 'your_gemini_api_key_here';
