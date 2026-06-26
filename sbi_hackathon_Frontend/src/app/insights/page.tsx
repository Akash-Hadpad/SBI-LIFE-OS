"use client";

import React, { useState } from 'react';
import InsightCard from '@/components/ui/InsightCard';
import { Insight } from '@/types/agents';
import styles from './Insights.module.css';

const initialInsights: Insight[] = [
  {
    id: '1',
    type: 'nba',
    title: 'Marriage Milestone Detected',
    reason: 'We noticed a sudden high-value jewelry spending velocity and wedding venue booking advances. Consider our "Couple Joint Savings" plan with increased FD rates.',
    actionLabel: 'Open Joint Account',
  },
  {
    id: '2',
    type: 'alert',
    title: 'High Transaction Velocity',
    reason: 'Unusual rapid transaction frequency detected in the last 2 hours. Our Security Agent is monitoring this. Consider temporarily locking international transactions.',
    actionLabel: 'Lock International',
  },
  {
    id: '3',
    type: 'suggestion',
    title: 'Tax Saving Opportunity',
    reason: 'You are ₹50,000 away from maximizing your Section 80C tax deductions. We recommend investing in ELSS Mutual Funds before the financial year ends.',
    actionLabel: 'Invest in ELSS',
  }
];

export default function InsightsPage() {
  const [insights, setInsights] = useState<Insight[]>(initialInsights);

  const handleAccept = (id: string) => {
    // In real app, this triggers an API call
    setInsights(insights.map(i => i.id === id ? { ...i, isAccepted: true } : i));
  };

  const handleDismiss = (id: string) => {
    // In real app, this updates user preferences/dismisses the card
    setInsights(insights.map(i => i.id === id ? { ...i, isDismissed: true } : i));
  };

  const activeInsights = insights.filter(i => !i.isDismissed);

  return (
    <div className={styles.insightsContainer}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.pageTitle}>AI Insights</h1>
          <p className={styles.pageSubtitle}>Contextual recommendations tailored for you</p>
        </div>
      </header>

      {activeInsights.length === 0 ? (
        <div className={styles.emptyState}>
          <p>You're all caught up! No new insights at the moment.</p>
        </div>
      ) : (
        <div className={styles.gridContainer}>
          {activeInsights.map(insight => (
            <InsightCard 
              key={insight.id} 
              insight={insight} 
              onAccept={handleAccept} 
              onDismiss={handleDismiss} 
            />
          ))}
        </div>
      )}
    </div>
  );
}
