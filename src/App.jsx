import { useChat } from './hooks/useChat';
import { Sidebar } from './components/Sidebar';
import { ChatWindow } from './components/ChatWindow';
import { InputBar } from './components/InputBar';
import styles from './App.module.css';

const Banner = ({ type, children }) => (
  <div className={`${styles.banner} ${type === 'error' ? styles.errBanner : styles.warnBanner}`}>
    {children}
  </div>
);

export default function App() {
  const { messages, loading, error, send, clear } = useChat();

  return (
    <div className={styles.layout}>
      <Sidebar onNew={clear} onClear={clear} count={messages.length} />
      <div className={styles.main}>
        {error === 'MISSING_API_KEY' && (
          <Banner type="warn">
            ⚠ API key not configured — copy <code>.env.example</code> to <code>.env</code> and add your{' '}
            <a href="https://aistudio.google.com/app/apikey" target="_blank" rel="noreferrer">Gemini API key</a>.
          </Banner>
        )}
        {error && error !== 'MISSING_API_KEY' && (
          <Banner type="error">✕ {error}</Banner>
        )}
        <ChatWindow messages={messages} onPrompt={send} />
        <InputBar onSend={send} loading={loading} />
      </div>
    </div>
  );
}
