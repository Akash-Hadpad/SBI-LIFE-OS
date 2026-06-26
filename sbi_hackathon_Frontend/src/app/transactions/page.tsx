"use client";

import React, { useState } from 'react';
import { Transaction } from '@/types/agents';
import { Search, Filter, Coffee, ShoppingBag, Landmark, ArrowUpRight, ArrowDownRight, AlertTriangle } from 'lucide-react';
import styles from './Transactions.module.css';

const MOCK_TRANSACTIONS: Transaction[] = [
  { id: '1', amount: 450, merchant: 'Starbucks', category: 'Food', date: 'Today, 09:41 AM' },
  { id: '2', amount: 125000, merchant: 'Kalyan Jewellers', category: 'Shopping', date: 'Yesterday, 14:30 PM', location: 'Mumbai' },
  { id: '3', amount: 15000, merchant: 'IELTS Registration', category: 'Education', date: '24 Oct, 10:15 AM' },
  { id: '4', amount: -45000, merchant: 'Salary Credit', category: 'Income', date: '01 Oct, 08:00 AM' },
  { id: '5', amount: 3500, merchant: 'Amazon', category: 'Shopping', date: '28 Sep, 18:20 PM' },
];

export default function TransactionsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTx, setSelectedTx] = useState<string | null>(null);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Food': return <Coffee size={16} />;
      case 'Shopping': return <ShoppingBag size={16} />;
      case 'Income': return <Landmark size={16} />;
      default: return <Landmark size={16} />;
    }
  };

  return (
    <div className={styles.txContainer}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.pageTitle}>Transactions</h1>
          <p className={styles.pageSubtitle}>Your recent financial activity</p>
        </div>
      </header>

      <div className={styles.searchFilterArea}>
        <div className={styles.searchBox}>
          <Search size={20} className={styles.searchIcon} />
          <input 
            type="text" 
            placeholder="Search merchants or amounts..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className={styles.searchInput}
          />
        </div>
        <button className={styles.filterBtn}>
          <Filter size={20} />
          <span>Filters</span>
        </button>
      </div>

      <div className={styles.txList}>
        {MOCK_TRANSACTIONS.map(tx => (
          <React.Fragment key={tx.id}>
            <div 
              className={`${styles.txItem} ${selectedTx === tx.id ? styles.selected : ''} glass-panel`}
              onClick={() => setSelectedTx(selectedTx === tx.id ? null : tx.id)}
            >
              <div className={styles.txLeft}>
                <div className={styles.txIcon}>
                  {getCategoryIcon(tx.category)}
                </div>
                <div>
                  <p className={styles.txMerchant}>{tx.merchant}</p>
                  <p className={styles.txDate}>{tx.date}</p>
                </div>
              </div>
              
              <div className={styles.txRight}>
                <p className={`${styles.txAmount} ${tx.amount < 0 ? styles.income : styles.expense}`}>
                  {tx.amount < 0 ? '+' : '-'} ₹ {Math.abs(tx.amount).toLocaleString('en-IN')}
                </p>
              </div>
            </div>

            {selectedTx === tx.id && (
              <div className={`${styles.txDetail} glass-panel`}>
                <div className={styles.detailGrid}>
                  <div>
                    <span className={styles.detailLabel}>Category</span>
                    <p className={styles.detailValue}>{tx.category}</p>
                  </div>
                  <div>
                    <span className={styles.detailLabel}>Transaction ID</span>
                    <p className={styles.detailValue}>TXN-{Math.random().toString(36).substr(2, 9).toUpperCase()}</p>
                  </div>
                  {tx.location && (
                    <div>
                      <span className={styles.detailLabel}>Location</span>
                      <p className={styles.detailValue}>{tx.location}</p>
                    </div>
                  )}
                </div>
                <div className={styles.detailActions}>
                  <button className={styles.disputeBtn}>
                    <AlertTriangle size={16} />
                    Report Issue
                  </button>
                </div>
              </div>
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}
