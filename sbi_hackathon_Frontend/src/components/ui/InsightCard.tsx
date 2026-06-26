import React from 'react';
import { Insight } from '@/types/agents';
import { Lightbulb, AlertTriangle, Sparkles, Check, X } from 'lucide-react';
import styles from '../../app/insights/Insights.module.css';

interface InsightCardProps {
  insight: Insight;
  onAccept: (id: string) => void;
  onDismiss: (id: string) => void;
}

export default function InsightCard({ insight, onAccept, onDismiss }: InsightCardProps) {
  if (insight.isDismissed) return null;

  const getIcon = () => {
    switch (insight.type) {
      case 'alert':
        return <AlertTriangle className={styles.iconAlert} />;
      case 'nba':
        return <Sparkles className={styles.iconNba} />;
      default:
        return <Lightbulb className={styles.iconSuggestion} />;
    }
  };

  return (
    <div className={`${styles.insightCard} ${insight.type === 'nba' ? 'ai-glow-effect' : ''} glass-panel`}>
      <div className={`${styles.accentBar} ${styles[`bar-${insight.type}`]}`}></div>
      
      <div className={styles.cardHeader}>
        <div className={styles.iconWrapper}>
          {getIcon()}
        </div>
        <h3 className={styles.cardTitle}>{insight.title}</h3>
      </div>

      <div className={styles.cardBody}>
        <p className={styles.reason}>{insight.reason}</p>
      </div>

      {insight.isAccepted ? (
        <div className={styles.acceptedState}>
          <Check size={16} />
          <span>Action Applied</span>
        </div>
      ) : (
        <div className={styles.cardActions}>
          <button 
            className={styles.dismissBtn}
            onClick={() => onDismiss(insight.id)}
          >
            <X size={16} />
            <span>Dismiss</span>
          </button>
          
          {insight.actionLabel && (
            <button 
              className={styles.acceptBtn}
              onClick={() => onAccept(insight.id)}
            >
              <Check size={16} />
              <span>{insight.actionLabel}</span>
            </button>
          )}
        </div>
      )}
    </div>
  );
}
