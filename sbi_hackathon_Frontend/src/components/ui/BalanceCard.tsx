import React from 'react';
import { IndianRupee, ArrowUpRight, ArrowDownRight, TrendingUp } from 'lucide-react';
import { UserProfile } from '@/types/agents';
import styles from '../../app/dashboard/Dashboard.module.css'; // Will share styles for simplicity or use inline

export default function BalanceCard({ user }: { user: UserProfile }) {
  return (
    <div className={`${styles.balanceCard} glass-panel`}>
      <div className={styles.balanceHeader}>
        <div>
          <h2 className={styles.greeting}>Good Morning, {user.name.split(' ')[0]}</h2>
          <p className={styles.balanceLabel}>Total Available Balance</p>
        </div>
        <div className={styles.profileMeta}>
          <span className={styles.badge}>{user.occupation}</span>
        </div>
      </div>
      
      <div className={styles.balanceAmount}>
        <IndianRupee size={36} strokeWidth={2.5} className={styles.rupeeIcon} />
        <span>{user.balance.toLocaleString('en-IN')}</span>
      </div>

      <div className={styles.monthlySummary}>
        <div className={styles.summaryItem}>
          <div className={styles.iconWrapperSuccess}>
            <ArrowDownRight size={18} />
          </div>
          <div>
            <p className={styles.summaryLabel}>Income (Oct)</p>
            <p className={styles.summaryValue}>₹ 2,45,000</p>
          </div>
        </div>
        <div className={styles.summaryDivider}></div>
        <div className={styles.summaryItem}>
          <div className={styles.iconWrapperExpense}>
            <ArrowUpRight size={18} />
          </div>
          <div>
            <p className={styles.summaryLabel}>Spends (Oct)</p>
            <p className={styles.summaryValue}>₹ 1,12,400</p>
          </div>
        </div>
      </div>

      <div className={styles.trendIndicator}>
        <TrendingUp size={16} className={styles.trendIcon} />
        <span>Your savings rate is up 12% from last month. Great job!</span>
      </div>
    </div>
  );
}
