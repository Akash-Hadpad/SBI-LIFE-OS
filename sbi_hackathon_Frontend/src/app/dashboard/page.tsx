"use client";

import React from 'react';
import { useRouter } from 'next/navigation';
import BalanceCard from '@/components/ui/BalanceCard';
import AgentStatusCard from '@/components/ui/AgentStatusCard';
import NBABanner from '@/components/ui/NBABanner';
import { MOCK_USER, MOCK_AGENTS } from '@/types/agents';
import styles from './Dashboard.module.css';

export default function DashboardPage() {
  const router = useRouter();

  const handleNBAAction = () => {
    router.push('/insights');
  };

  return (
    <div className={styles.dashboardContainer}>
      <header className={styles.header}>
        <h1 className={styles.pageTitle}>Dashboard</h1>
      </header>

      <div className={styles.nbaSection}>
        <NBABanner 
          message="Based on recent high-value jewelry spends, our Life Event Agent suggests exploring our shared locker packages." 
          actionText="Review Suggestion"
          onAction={handleNBAAction}
        />
      </div>

      <div className={styles.gridContainer}>
        <div className={styles.mainColumn}>
          <BalanceCard user={MOCK_USER} />
          
          <div className={`${styles.quickActions} glass-panel`}>
            <h3>Quick Actions</h3>
            <div className={styles.actionGrid}>
              <button className={styles.actionBtn}>Send Money</button>
              <button className={styles.actionBtn}>Pay Bills</button>
              <button className={styles.actionBtn}>Scan QR</button>
              <button className={styles.actionBtn}>FD/RD</button>
            </div>
          </div>
        </div>

        <div className={styles.sideColumn}>
          <AgentStatusCard agents={MOCK_AGENTS} />
          
          <div className={`${styles.promoCard} glass-panel`}>
            <h3>Optimize Your Wealth</h3>
            <p>Our Finance Agent found a 15% surplus in your average checking balance. Consider moving ₹50,000 to a Flexi-FD.</p>
            <button className={styles.promoBtn}>View Strategy</button>
          </div>
        </div>
      </div>
    </div>
  );
}
