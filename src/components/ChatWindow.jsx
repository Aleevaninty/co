import { useEffect, useRef } from 'react';
import { MessageBubble } from './MessageBubble';
import styles from './ChatWindow.module.css';

const prompts = [
  'Explain quantum entanglement simply',
  'Write a Python data pipeline',
  'Best practices for REST APIs',
  'How does the stock market work?',
  'Draft a professional email',
  'Explain machine learning basics',
];

export const ChatWindow = ({ messages, onPrompt }) => {
  const ref = useRef(null);

  useEffect(() => {
    ref.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <div className={styles.window}>
      {messages.length === 0 ? (
        <div className={styles.welcome}>
          <div className={styles.heroGlow} />
          <div className={styles.hero}>
            <div className={styles.heroIcon}>
              <span>A</span>
            </div>
            <h1 className={styles.heroTitle}>Good to see you.</h1>
            <p className={styles.heroSub}>I'm Aura — your intelligent assistant. Ask me anything.</p>
          </div>
          <div className={styles.grid}>
            {prompts.map(p => (
              <button key={p} className={styles.chip} onClick={() => onPrompt(p)}>
                {p}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className={styles.messages}>
          {messages.map(m => <MessageBubble key={m.id} msg={m} />)}
          <div ref={ref} />
        </div>
      )}
    </div>
  );
};
