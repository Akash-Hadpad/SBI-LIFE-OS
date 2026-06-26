import React from 'react';
import { SubAgent } from '@/types/agents';
import { Activity, CheckCircle2, Loader2, AlertCircle } from 'lucide-react';
import styles from '../../app/dashboard/Dashboard.module.css';

export default function AgentStatusCard({ agents }: { agents: SubAgent[] }) {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active':
        return <CheckCircle2 size={16} className={styles.statusActive} />;
      case 'processing':
        return <Loader2 size={16} className={`${styles.statusProcessing} ${styles.spin}`} />;
      case 'error':
        return <AlertCircle size={16} className={styles.statusError} />;
      default:
        return <Activity size={16} className={styles.statusIdle} />;
    }
  };

  return (
    <div className={`${styles.agentStatusCard} glass-panel`}>
      <div className={styles.agentHeader}>
        <h3>System Agents</h3>
        <span className={styles.liveBadge}>
          <span className={styles.pulseDot}></span>
          LIVE
        </span>
      </div>
      
      <div className={styles.agentList}>
        {agents.map((agent) => (
          <div key={agent.id} className={styles.agentRow}>
            <div className={styles.agentInfo}>
              <div className={`${styles.agentIconWrapper} ${styles[agent.status]}`}>
                {getStatusIcon(agent.status)}
              </div>
              <div>
                <p className={styles.agentName}>{agent.name}</p>
                <p className={styles.agentLastActive}>Last active: {agent.lastActive}</p>
              </div>
            </div>
            <div className={`${styles.agentStatusText} ${styles[`text-${agent.status}`]}`}>
              {agent.status.charAt(0).toUpperCase() + agent.status.slice(1)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
