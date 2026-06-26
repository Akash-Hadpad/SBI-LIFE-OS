import React, { useState } from 'react';
import { Sparkles, X, ChevronRight } from 'lucide-react';
import styles from '../../app/dashboard/Dashboard.module.css';

interface NBABannerProps {
  message: string;
  actionText: string;
  onAction: () => void;
}

export default function NBABanner({ message, actionText, onAction }: NBABannerProps) {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className={`${styles.nbaBanner} ai-glow-effect`}>
      <div className={styles.nbaIconWrapper}>
        <Sparkles size={20} className={styles.nbaIcon} />
      </div>
      <div className={styles.nbaContent}>
        <p className={styles.nbaMessage}>{message}</p>
        <button onClick={onAction} className={styles.nbaActionBtn}>
          {actionText} <ChevronRight size={16} />
        </button>
      </div>
      <button 
        className={styles.nbaDismissBtn} 
        onClick={() => setIsVisible(false)}
        aria-label="Dismiss AI suggestion"
      >
        <X size={18} />
      </button>
    </div>
  );
}
