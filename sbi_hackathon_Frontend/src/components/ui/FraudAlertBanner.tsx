import React from 'react';
import { AlertTriangle, ChevronRight } from 'lucide-react';
import { useRouter } from 'next/navigation';
import styles from '../../app/fraud/Fraud.module.css'; // Shared styles

export default function FraudAlertBanner({ alertId }: { alertId: string }) {
  const router = useRouter();

  return (
    <div className={styles.alertBanner} onClick={() => router.push(`/fraud/${alertId}`)}>
      <div className={styles.alertIconWrapper}>
        <AlertTriangle size={24} className={styles.alertIcon} />
      </div>
      <div className={styles.alertContent}>
        <h4 className={styles.alertTitle}>Suspicious Activity Detected</h4>
        <p className={styles.alertDesc}>We blocked a potentially fraudulent transaction. Tap to review.</p>
      </div>
      <ChevronRight size={20} className={styles.alertArrow} />
    </div>
  );
}
