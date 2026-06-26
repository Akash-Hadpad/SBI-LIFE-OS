"use client";

import React, { useState } from 'react';
import { Send, Shield, AlertTriangle, User } from 'lucide-react';
import styles from './Sandbox.module.css';

interface Message {
  id: string;
  sender: 'ai' | 'user' | 'attacker';
  text: string;
  isThreat?: boolean;
}

export default function PhishingSandbox() {
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', sender: 'ai', text: 'Welcome to the Security Sandbox. I am your Security Agent. Let\'s practice identifying phishing attempts. I will simulate an SMS you might receive.' },
    { id: '2', sender: 'attacker', text: 'Dear SBI Customer, your account KYC is suspended. Update immediately via this link: http://sbi-update-kyc.com/login or account will be blocked in 24 hrs.', isThreat: true },
  ]);
  const [input, setInput] = useState('');

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg: Message = { id: Date.now().toString(), sender: 'user', text: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');

    // Mock AI response
    setTimeout(() => {
      let response = '';
      if (input.toLowerCase().includes('click') || input.toLowerCase().includes('link')) {
        response = '⚠️ Never click on unverified links! Notice the URL is "sbi-update-kyc.com" which is NOT the official "onlinesbi.sbi" domain. Also, SBI never threatens account blockage via SMS.';
      } else if (input.toLowerCase().includes('ignore') || input.toLowerCase().includes('report') || input.toLowerCase().includes('block')) {
        response = 'Excellent response! Ignoring or reporting such messages is the best defense. Would you like to try another scenario?';
      } else {
        response = 'The best action here is to NOT click the link. Always verify the domain and remember SBI never asks for KYC updates via SMS links.';
      }
      
      setMessages(prev => [...prev, { id: Date.now().toString(), sender: 'ai', text: response }]);
    }, 1000);
  };

  return (
    <div className={styles.sandboxContainer}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.pageTitle}>Phishing Threat Simulator</h1>
          <p className={styles.pageSubtitle}>Interactive training against active text manipulation vectors</p>
        </div>
      </header>

      <div className={`${styles.chatContainer} glass-panel`}>
        <div className={styles.chatWindow}>
          {messages.map((msg) => (
            <div key={msg.id} className={`${styles.messageWrapper} ${styles[msg.sender]}`}>
              {msg.sender === 'ai' && (
                <div className={styles.avatarWrapper}>
                  <Shield size={16} />
                </div>
              )}
              {msg.sender === 'attacker' && (
                <div className={`${styles.avatarWrapper} ${styles.attackerAvatar}`}>
                  <AlertTriangle size={16} />
                </div>
              )}
              
              <div className={`${styles.messageBubble} ${msg.isThreat ? styles.threatBubble : ''}`}>
                {msg.text}
              </div>

              {msg.sender === 'user' && (
                <div className={`${styles.avatarWrapper} ${styles.userAvatar}`}>
                  <User size={16} />
                </div>
              )}
            </div>
          ))}
        </div>

        <form className={styles.inputArea} onSubmit={handleSend}>
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type how you would respond..."
            className={styles.chatInput}
          />
          <button type="submit" className={styles.sendBtn} disabled={!input.trim()}>
            <Send size={18} />
          </button>
        </form>
      </div>
    </div>
  );
}
