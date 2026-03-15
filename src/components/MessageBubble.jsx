import ReactMarkdown from 'react-markdown';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism';
import styles from './MessageBubble.module.css';

const Dots = () => (
  <span className={styles.dots}>
    <span /><span /><span />
  </span>
);

export const MessageBubble = ({ msg }) => {
  const isUser = msg.role === 'user';
  const isEmpty = !isUser && msg.streaming && !msg.text;

  return (
    <div className={`${styles.row} ${isUser ? styles.userRow : styles.botRow}`}>
      {!isUser && (
        <div className={styles.avatar}>A</div>
      )}
      <div className={`${styles.bubble} ${isUser ? styles.userBubble : styles.botBubble}`}>
        {isEmpty ? <Dots /> : isUser ? (
          <p className={styles.userText}>{msg.text}</p>
        ) : (
          <ReactMarkdown
            className={styles.md}
            components={{
              code({ inline, className, children }) {
                const lang = /language-(\w+)/.exec(className || '')?.[1];
                return !inline && lang ? (
                  <SyntaxHighlighter
                    style={oneDark}
                    language={lang}
                    PreTag="div"
                    customStyle={{ borderRadius: '8px', margin: '10px 0', fontSize: '0.78rem', border: '1px solid rgba(201,168,76,0.15)' }}
                  >
                    {String(children).replace(/\n$/, '')}
                  </SyntaxHighlighter>
                ) : (
                  <code className={styles.inlineCode}>{children}</code>
                );
              }
            }}
          >
            {msg.text}
          </ReactMarkdown>
        )}
        {msg.streaming && msg.text && <span className={styles.cursor} />}
        <time className={styles.time}>
          {msg.ts.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </time>
      </div>
      {isUser && <div className={`${styles.avatar} ${styles.userAvatar}`}>U</div>}
    </div>
  );
};
