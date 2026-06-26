"use client";

import React, { useState } from 'react';
import ProbabilityRing from '@/components/charts/ProbabilityRing';
import NBABanner from '@/components/ui/NBABanner';
import styles from './Investments.module.css';

const portfolioData = [
  { name: 'Mutual Funds', value: 45, color: 'var(--primary)' },
  { name: 'Fixed Deposits', value: 30, color: 'var(--secondary)' },
  { name: 'Bonds', value: 15, color: 'var(--ai-purple)' },
  { name: 'Gold', value: 10, color: 'var(--outline-variant)' },
];

const lifeEventData = [
  { name: 'House Purchase', value: 84, color: 'var(--primary)' },
  { name: 'Other', value: 16, color: 'var(--surface-container)' },
];

export default function InvestmentsPage() {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div className={styles.investmentsContainer}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.pageTitle}>Portfolio & Investments</h1>
          <p className={styles.pageSubtitle}>Analyze and optimize your wealth distribution</p>
        </div>
      </header>

      <div className={styles.tabs}>
        <button 
          className={`${styles.tabBtn} ${activeTab === 'overview' ? styles.activeTab : ''}`}
          onClick={() => setActiveTab('overview')}
        >
          Overview
        </button>
        <button 
          className={`${styles.tabBtn} ${activeTab === 'mf' ? styles.activeTab : ''}`}
          onClick={() => setActiveTab('mf')}
        >
          Mutual Funds
        </button>
        <button 
          className={`${styles.tabBtn} ${activeTab === 'fd' ? styles.activeTab : ''}`}
          onClick={() => setActiveTab('fd')}
        >
          Fixed Deposits
        </button>
      </div>

      <div className={styles.nbaWrapper}>
        <NBABanner 
          message="Your Mutual Fund exposure is lower than your target risk profile. Rebalance your portfolio for an estimated 1.2% higher yield."
          actionText="Confirm Rebalance"
          onAction={() => console.log('Rebalance clicked')}
        />
      </div>

      <div className={styles.chartsGrid}>
        <div className={`${styles.chartCard} glass-panel`}>
          <ProbabilityRing 
            title="Asset Allocation" 
            data={portfolioData} 
            centerText="₹ 24.5L"
          />
        </div>

        <div className={`${styles.chartCard} glass-panel`}>
          <ProbabilityRing 
            title="Event Probability: House Purchase" 
            subtitle="Based on recurring broker advances and loan searches"
            data={lifeEventData} 
            centerText="84%"
          />
        </div>
      </div>
    </div>
  );
}
