import { useState, useCallback } from 'react';
import { sendMessage, startNewChat, isKeyConfigured } from '../services/geminiService';

export const useChat = () => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const send = useCallback(async (text) => {
    if (!text.trim() || loading) return;
    if (!isKeyConfigured()) { setError('MISSING_API_KEY'); return; }
    setError(null);

    const userMsg = { id: Date.now(), role: 'user', text, ts: new Date() };
    const botId = Date.now() + 1;
    const botMsg = { id: botId, role: 'bot', text: '', ts: new Date(), streaming: true };

    setMessages(p => [...p, userMsg, botMsg]);
    setLoading(true);

    try {
      await sendMessage(text, chunk => {
        setMessages(p => p.map(m => m.id === botId ? { ...m, text: chunk } : m));
      });
      setMessages(p => p.map(m => m.id === botId ? { ...m, streaming: false } : m));
    } catch (e) {
      const msg = e.message?.includes('MISSING_API_KEY') ? 'MISSING_API_KEY' : 'Something went wrong. Please try again.';
      setError(msg);
      setMessages(p => p.filter(m => m.id !== botId));
    } finally {
      setLoading(false);
    }
  }, [loading]);

  const clear = useCallback(() => {
    setMessages([]);
    setError(null);
    startNewChat();
  }, []);

  return { messages, loading, error, send, clear };
};
