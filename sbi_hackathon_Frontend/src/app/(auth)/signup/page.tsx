"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { User, Phone, Briefcase, ArrowRight } from 'lucide-react';
import styles from '../login/Login.module.css'; // Reusing login styles

export default function SignupPage() {
  const [formData, setFormData] = useState({ name: '', phone: '', occupation: '' });
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.phone.length === 10 && formData.name) {
      // Typically we'd call an API here and then verify OTP
      router.push('/otp');
    }
  };

  return (
    <div className={styles.container}>
      <div className={`${styles.loginCard} glass-panel`}>
        <div className={styles.brand}>
          <h1>LIFEOS</h1>
          <p>Create your account</p>
        </div>

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.inputGroup}>
            <label htmlFor="name">Full Name</label>
            <div className={styles.inputWrapper}>
              <User className={styles.inputIcon} size={20} />
              <input
                type="text"
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Rahul Sharma"
                className={styles.input}
                style={{ paddingLeft: '48px' }}
                required
              />
            </div>
          </div>

          <div className={styles.inputGroup}>
            <label htmlFor="phone">Mobile Number</label>
            <div className={styles.inputWrapper}>
              <Phone className={styles.inputIcon} size={20} />
              <span className={styles.prefix}>+91</span>
              <input
                type="tel"
                id="phone"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value.replace(/\D/g, '').slice(0, 10) })}
                placeholder="99999 99999"
                className={styles.input}
                required
              />
            </div>
          </div>

          <div className={styles.inputGroup}>
            <label htmlFor="occupation">Occupation</label>
            <div className={styles.inputWrapper}>
              <Briefcase className={styles.inputIcon} size={20} />
              <input
                type="text"
                id="occupation"
                value={formData.occupation}
                onChange={(e) => setFormData({ ...formData, occupation: e.target.value })}
                placeholder="Software Engineer"
                className={styles.input}
                style={{ paddingLeft: '48px' }}
                required
              />
            </div>
          </div>

          <button 
            type="submit" 
            className={styles.submitBtn}
            disabled={formData.phone.length !== 10 || !formData.name}
          >
            <span>Send OTP</span>
            <ArrowRight size={20} />
          </button>
        </form>

        <div style={{ marginTop: '24px', textAlign: 'center', fontSize: '14px', color: 'var(--on-surface-variant)' }}>
          Already have an account?{' '}
          <a href="/login" style={{ color: 'var(--primary)', fontWeight: 600, textDecoration: 'none' }}>
            Log in
          </a>
        </div>
      </div>
    </div>
  );
}
