import { useState, useRef } from 'react';
import { ArrowUp, Loader } from 'lucide-react';
import styles from './InputBar.module.css';

export const InputBar = ({ onSend, loading }) => {
  const [val, setVal] = useState('');
  const ref = useRef(null);

  const submit = () => {
    if (!val.trim() || loading) return;
    onSend(val.trim());
    setVal('');
    if (ref.current) ref.current.style.height = 'auto';
  };

  const onKey = e => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); submit(); }
  };

  const onInput = e => {
    setVal(e.target.value);
    e.target.style.height = 'auto';
    e.target.style.height = Math.min(e.target.scrollHeight, 150) + 'px';
  };

  const active = val.trim() && !loading;

  return (
    <div className={styles.wrap}>
      <div className={styles.bar}>
        <textarea
          ref={ref}
          className={styles.input}
          placeholder="Ask Aura anything…"
          value={val}
          onChange={onInput}
          onKeyDown={onKey}
          rows={1}
          disabled={loading}
        />
        <button
          className={`${styles.send} ${active ? styles.sendOn : styles.sendOff}`}
          onClick={submit}
          disabled={!active}
        >
          {loading
            ? <Loader size={16} strokeWidth={2} className={styles.spin} />
            : <ArrowUp size={16} strokeWidth={2} />
          }
        </button>
      </div>
      <p className={styles.hint}>Aura · Powered by Google Gemini · Press Enter to send</p>
    </div>
  );
};
