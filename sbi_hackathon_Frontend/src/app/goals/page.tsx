"use client";

import React, { useState } from 'react';
import GoalCard from '@/components/ui/GoalCard';
import { Goal } from '@/types/agents';
import { Plus } from 'lucide-react';
import styles from './Goals.module.css';

const initialGoals: Goal[] = [
  {
    id: '1',
    name: 'Child Education Fund',
    targetAmount: 2000000,
    currentAmount: 450000,
    deadline: 'Dec 2030',
    aiSuggestion: 'Increasing your monthly SIP by ₹5,000 will help you reach this goal 8 months earlier.',
  },
  {
    id: '2',
    name: 'Home Down Payment',
    targetAmount: 5000000,
    currentAmount: 1200000,
    deadline: 'Mar 2027',
    aiSuggestion: 'Based on your recent bonus, allocating ₹2,00,000 here aligns with your timeline.',
  }
];

export default function GoalsPage() {
  const [goals, setGoals] = useState<Goal[]>(initialGoals);

  const handleEdit = (id: string) => {
    console.log('Edit goal', id);
  };

  const handleDelete = (id: string) => {
    setGoals(goals.filter(g => g.id !== id));
  };

  return (
    <div className={styles.goalsContainer}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.pageTitle}>Life Goals</h1>
          <p className={styles.pageSubtitle}>Track and optimize your financial milestones</p>
        </div>
        <button className={styles.primaryBtn}>
          <Plus size={20} />
          <span>New Goal</span>
        </button>
      </header>

      <div className={styles.gridContainer}>
        {goals.map(goal => (
          <GoalCard 
            key={goal.id} 
            goal={goal} 
            onEdit={handleEdit} 
            onDelete={handleDelete} 
          />
        ))}
      </div>
    </div>
  );
}
