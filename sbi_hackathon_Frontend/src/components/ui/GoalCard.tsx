import React from 'react';
import { Goal } from '@/types/agents';
import { Target, Sparkles, Pencil, Trash2 } from 'lucide-react';
import styles from '../../app/goals/Goals.module.css';

interface GoalCardProps {
  goal: Goal;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
}

export default function GoalCard({ goal, onEdit, onDelete }: GoalCardProps) {
  const progress = Math.min(100, Math.max(0, (goal.currentAmount / goal.targetAmount) * 100));

  return (
    <div className={`${styles.goalCard} glass-panel`}>
      <div className={styles.goalHeader}>
        <div className={styles.goalTitleArea}>
          <div className={styles.iconWrapper}>
            <Target size={20} className={styles.targetIcon} />
          </div>
          <div>
            <h3 className={styles.goalName}>{goal.name}</h3>
            <p className={styles.goalDeadline}>Target: {goal.deadline}</p>
          </div>
        </div>
        <div className={styles.goalActions}>
          <button className={styles.actionIconBtn} onClick={() => onEdit(goal.id)} aria-label="Edit Goal">
            <Pencil size={16} />
          </button>
          <button className={styles.actionIconBtn} onClick={() => onDelete(goal.id)} aria-label="Delete Goal">
            <Trash2 size={16} />
          </button>
        </div>
      </div>

      <div className={styles.goalAmounts}>
        <span className={styles.currentAmount}>₹ {goal.currentAmount.toLocaleString('en-IN')}</span>
        <span className={styles.targetAmount}>of ₹ {goal.targetAmount.toLocaleString('en-IN')}</span>
      </div>

      <div className={styles.progressBarWrapper}>
        <div className={styles.progressBarBackground}>
          <div 
            className={styles.progressBarFill} 
            style={{ width: `${progress}%` }}
          ></div>
        </div>
        <span className={styles.progressText}>{Math.round(progress)}%</span>
      </div>

      {goal.aiSuggestion && (
        <div className={`${styles.aiSuggestion} ai-glow-effect`}>
          <Sparkles size={16} className={styles.aiIcon} />
          <p>{goal.aiSuggestion}</p>
        </div>
      )}
    </div>
  );
}
