import { Plus, Trash2, Cpu, MessageSquare } from 'lucide-react';
import styles from './Sidebar.module.css';

export const Sidebar = ({ onNew, onClear, count }) => (
  <aside className={styles.sidebar}>
    <div className={styles.brand}>
      <div className={styles.logo}>
        <Cpu size={16} strokeWidth={1.5} />
      </div>
      <div>
        <div className={styles.brandName}>Aura</div>
        <div className={styles.brandSub}>AI Assistant</div>
      </div>
    </div>

    <div className={styles.divider} />

    <button className={styles.newBtn} onClick={onNew}>
      <Plus size={15} strokeWidth={2} />
      New Conversation
    </button>

    <div className={styles.spacer} />

    <div className={styles.meta}>
      <div className={styles.metaRow}>
        <MessageSquare size={12} strokeWidth={1.5} />
        <span>{count} message{count !== 1 ? 's' : ''}</span>
      </div>
      <div className={styles.metaRow}>
        <Cpu size={12} strokeWidth={1.5} />
        <span>Gemini 2.5 Flash</span>
      </div>
    </div>

    <div className={styles.divider} />

    <button className={styles.clearBtn} onClick={onClear} disabled={count === 0}>
      <Trash2 size={13} strokeWidth={1.5} />
      Clear History
    </button>
  </aside>
);
