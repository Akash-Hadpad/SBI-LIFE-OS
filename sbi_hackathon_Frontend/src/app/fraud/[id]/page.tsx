"use client";

import React, { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { ShieldAlert, MapPin, Monitor, Clock, ShieldCheck, XCircle, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import styles from '../Fraud.module.css';

export default function FraudDetailPage() {
  const params = useParams();
  const router = useRouter();
  const alertId = params?.id as string;
  const [resolved, setResolved] = useState(false);

  const handleSafe = () => {
    setResolved(true);
    setTimeout(() => router.push('/dashboard'), 2000);
  };

  const handleBlock = () => {
    setResolved(true);
    // In real app: create support ticket, block card
    setTimeout(() => router.push('/dashboard'), 2000);
  };

  return (
    <div className={styles.fraudContainer}>
      <div className={styles.backNav}>
        <Link href="/dashboard" className={styles.backLink}>
          <ArrowLeft size={20} />
          <span>Back to Dashboard</span>
        </Link>
      </div>

      <header className={styles.header}>
        <div className={styles.headerIconWrapper}>
          <ShieldAlert size={32} className={styles.headerIcon} />
        </div>
        <h1 className={styles.pageTitle}>Transaction Blocked</h1>
        <p className={styles.pageSubtitle}>Our Security Agent flagged this as anomalous based on your usual location and velocity.</p>
      </header>

      {resolved ? (
        <div className={`${styles.resolutionCard} glass-panel`}>
          <ShieldCheck size={48} className={styles.successIcon} />
          <h2>Action Confirmed</h2>
          <p>We've updated your security settings. Returning to dashboard...</p>
        </div>
      ) : (
        <div className={styles.contentGrid}>
          <div className={`${styles.detailCard} glass-panel`}>
            <h3>Transaction Details</h3>
            <div className={styles.amount}>₹ 85,000</div>
            <p className={styles.merchant}>Apple Store Online</p>
            
            <div className={styles.metadataList}>
              <div className={styles.metaItem}>
                <Clock size={16} />
                <span>Today, 14:05 PM</span>
              </div>
              <div className={styles.metaItem}>
                <MapPin size={16} />
                <span className={styles.highlightWarning}>Moscow, Russia (Anomaly)</span>
              </div>
              <div className={styles.metaItem}>
                <Monitor size={16} />
                <span>Unrecognized Device (Windows 11)</span>
              </div>
            </div>
          </div>

          <div className={styles.actionCard}>
            <h3>Was this you?</h3>
            <p>Please confirm if you attempted this transaction.</p>
            
            <div className={styles.actionButtons}>
              <button className={styles.safeBtn} onClick={handleSafe}>
                <ShieldCheck size={20} />
                <span>Yes, this was me</span>
              </button>
              
              <button className={styles.blockBtn} onClick={handleBlock}>
                <XCircle size={20} />
                <span>No, block my card</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
