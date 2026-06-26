"use client";

import React from 'react';
import { useConsent } from '@/context/ConsentContext';
import { MOCK_USER } from '@/types/agents';
import { User, Bell, Shield, LogOut, CheckCircle2 } from 'lucide-react';
import styles from './Profile.module.css';

export default function ProfilePage() {
  const { consents, toggleConsent } = useConsent();

  return (
    <div className={styles.profileContainer}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.pageTitle}>Profile & Settings</h1>
          <p className={styles.pageSubtitle}>Manage your account and agent preferences</p>
        </div>
      </header>

      <div className={styles.gridContainer}>
        <div className={styles.mainColumn}>
          {/* KYC Details */}
          <div className={`${styles.sectionCard} glass-panel`}>
            <div className={styles.sectionHeader}>
              <User size={24} className={styles.sectionIcon} />
              <h2>KYC Details</h2>
            </div>
            
            <div className={styles.kycGrid}>
              <div className={styles.kycItem}>
                <span className={styles.kycLabel}>Full Name</span>
                <span className={styles.kycValue}>{MOCK_USER.name}</span>
              </div>
              <div className={styles.kycItem}>
                <span className={styles.kycLabel}>Occupation</span>
                <span className={styles.kycValue}>{MOCK_USER.occupation}</span>
              </div>
              <div className={styles.kycItem}>
                <span className={styles.kycLabel}>Location</span>
                <span className={styles.kycValue}>{MOCK_USER.location}</span>
              </div>
              <div className={styles.kycItem}>
                <span className={styles.kycLabel}>KYC Status</span>
                <span className={styles.kycStatus}>
                  <CheckCircle2 size={16} /> Verified
                </span>
              </div>
            </div>
          </div>

          {/* AI Agent Consents (DPDP Act) */}
          <div className={`${styles.sectionCard} glass-panel`}>
            <div className={styles.sectionHeader}>
              <Bell size={24} className={styles.sectionIcon} />
              <div>
                <h2>Agent Consents</h2>
                <p className={styles.sectionDesc}>Control which AI agents can access your data (DPDP Act 2023)</p>
              </div>
            </div>

            <div className={styles.consentList}>
              <div className={styles.consentItem}>
                <div>
                  <h4 className={styles.consentTitle}>Life Event Tracking</h4>
                  <p className={styles.consentDesc}>Allows parsing of transaction metadata for life milestones.</p>
                </div>
                <label className={styles.toggleSwitch}>
                  <input 
                    type="checkbox" 
                    checked={consents.lifeEventTracking}
                    onChange={() => toggleConsent('lifeEventTracking')}
                  />
                  <span className={styles.toggleSlider}></span>
                </label>
              </div>

              <div className={styles.consentItem}>
                <div>
                  <h4 className={styles.consentTitle}>Financial Analysis</h4>
                  <p className={styles.consentDesc}>Permits cash-flow forecasting and asset rebalancing.</p>
                </div>
                <label className={styles.toggleSwitch}>
                  <input 
                    type="checkbox" 
                    checked={consents.financialAnalysis}
                    onChange={() => toggleConsent('financialAnalysis')}
                  />
                  <span className={styles.toggleSlider}></span>
                </label>
              </div>

              <div className={styles.consentItem}>
                <div>
                  <h4 className={styles.consentTitle}>Family Planning</h4>
                  <p className={styles.consentDesc}>Allows simulations on shared expenses and healthcare.</p>
                </div>
                <label className={styles.toggleSwitch}>
                  <input 
                    type="checkbox" 
                    checked={consents.familyPlanning}
                    onChange={() => toggleConsent('familyPlanning')}
                  />
                  <span className={styles.toggleSlider}></span>
                </label>
              </div>

              <div className={styles.consentItem}>
                <div>
                  <h4 className={styles.consentTitle}>Security Monitoring</h4>
                  <p className={styles.consentDesc}>Real-time simulation of fraud vectors on your account.</p>
                </div>
                <label className={styles.toggleSwitch}>
                  <input 
                    type="checkbox" 
                    checked={consents.securityMonitoring}
                    onChange={() => toggleConsent('securityMonitoring')}
                  />
                  <span className={styles.toggleSlider}></span>
                </label>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.sideColumn}>
          {/* Security */}
          <div className={`${styles.sectionCard} glass-panel`}>
            <div className={styles.sectionHeader}>
              <Shield size={24} className={styles.sectionIcon} />
              <h2>Security</h2>
            </div>
            <div className={styles.actionList}>
              <button className={styles.actionLink}>Change MPIN</button>
              <button className={styles.actionLink}>Manage Devices</button>
              <button className={styles.actionLink}>Update Security Questions</button>
            </div>
          </div>

          <button className={styles.logoutBtn}>
            <LogOut size={20} />
            <span>Secure Logout</span>
          </button>
        </div>
      </div>
    </div>
  );
}
