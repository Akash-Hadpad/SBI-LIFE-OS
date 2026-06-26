"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Phone, ArrowRight } from 'lucide-react';
import styles from './Login.module.css';

export default function LoginPage() {
  const [phoneNumber, setPhoneNumber] = useState('');
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (phoneNumber.length === 10) {
      // POST /api/auth/send-otp
      router.push('/otp');
    }
  };

  return (
    <div className={styles.container}>
      <div className={`${styles.loginCard} glass-panel`}>
        <div className={styles.brand}>
          <h1>LIFEOS</h1>
          <p>Your AI-Powered Life Partner</p>
        </div>

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.inputGroup}>
            <label htmlFor="phone">Enter Mobile Number</label>
            <div className={styles.inputWrapper}>
              <Phone className={styles.inputIcon} size={20} />
              <span className={styles.prefix}>+91</span>
              <input
                type="tel"
                id="phone"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, '').slice(0, 10))}
                placeholder="99999 99999"
                className={styles.input}
                autoComplete="tel"
                required
              />
            </div>
          </div>
          <button 
            type="submit" 
            className={styles.submitBtn}
            disabled={phoneNumber.length !== 10}
          >
            <span>Get OTP</span>
            <ArrowRight size={20} />
          </button>
        </form>

        <div style={{ marginTop: '24px', textAlign: 'center', fontSize: '14px', color: 'var(--on-surface-variant)' }}>
          New to LIFEOS?{' '}
          <a href="/signup" style={{ color: 'var(--primary)', fontWeight: 600, textDecoration: 'none' }}>
            Create an account
          </a>
        </div>
      </div>
    </div>
  );
}
