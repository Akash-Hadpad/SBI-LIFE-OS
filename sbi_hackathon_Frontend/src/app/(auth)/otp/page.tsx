"use client";

import React, { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowRight, ShieldAlert, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import styles from './OTP.module.css';

export default function OTPPage() {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [fails, setFails] = useState(0);
  const [isLocked, setIsLocked] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    if (fails >= 3) {
      setIsLocked(true);
      setError('Account temporarily locked due to too many failed attempts.');
    }
  }, [fails]);

  const handleChange = (index: number, value: string) => {
    if (isLocked) return;
    if (!/^\d*$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value.slice(-1); // only take the last char if they paste or type multiple
    setOtp(newOtp);

    // Auto-focus next input
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isLocked) return;

    const otpString = otp.join('');
    if (otpString.length !== 6) return;

    // Mock validation - 123456 is correct, anything else fails
    if (otpString === '123456') {
      router.push('/dashboard');
    } else {
      setFails((prev) => prev + 1);
      setError(`Incorrect OTP. ${2 - fails} attempts remaining.`);
      setOtp(['', '', '', '', '', '']);
      inputRefs.current[0]?.focus();
    }
  };

  return (
    <div className={styles.container}>
      <div className={`${styles.otpCard} glass-panel`}>
        <div className={styles.backNav}>
          <Link href="/login" className={styles.backLink}>
            <ArrowLeft size={20} />
            <span>Back to Login</span>
          </Link>
        </div>

        <div className={styles.brand}>
          <h1>Verify Identity</h1>
          <p>We sent a 6-digit code to your phone</p>
          <p className={styles.mockNote}>(Use 123456 to test)</p>
        </div>

        {error && (
          <div className={`${styles.errorBanner} ${isLocked ? styles.locked : ''}`}>
            <ShieldAlert size={20} />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.otpInputGroup}>
            {otp.map((digit, index) => (
              <input
                key={index}
                ref={(el) => { inputRefs.current[index] = el; }}
                type="text"
                inputMode="numeric"
                value={digit}
                onChange={(e) => handleChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                className={styles.otpBox}
                disabled={isLocked}
                required
              />
            ))}
          </div>

          <button 
            type="submit" 
            className={styles.submitBtn}
            disabled={otp.join('').length !== 6 || isLocked}
          >
            <span>Verify & Proceed</span>
            <ArrowRight size={20} />
          </button>
        </form>

        <div className={styles.resend}>
          Didn't receive it? <button disabled={isLocked} className={styles.resendBtn}>Resend Code</button>
        </div>
      </div>
    </div>
  );
}
