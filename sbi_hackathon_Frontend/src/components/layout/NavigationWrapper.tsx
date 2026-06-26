"use client";

import React from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { LayoutDashboard, Lightbulb, Target, TrendingUp, List, User, ShieldAlert } from 'lucide-react';
import styles from './NavigationWrapper.module.css';

export default function NavigationWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  
  // Do not show navigation on auth pages
  if (pathname === '/login' || pathname === '/otp' || pathname === '/signup') {
    return <>{children}</>;
  }

  const navItems = [
    { label: 'Dashboard', icon: LayoutDashboard, href: '/dashboard' },
    { label: 'Insights', icon: Lightbulb, href: '/insights' },
    { label: 'Goals', icon: Target, href: '/goals' },
    { label: 'Investments', icon: TrendingUp, href: '/investments' },
    { label: 'Transactions', icon: List, href: '/transactions' },
    { label: 'Profile', icon: User, href: '/profile' },
  ];

  return (
    <div className={styles.layoutContainer}>
      {/* Desktop Sidebar */}
      <nav className={`${styles.sidebar} glass-panel`}>
        <div className={styles.brand}>
          <h2>LIFEOS</h2>
          <span className={styles.brandSubtitle}>AI-Powered Partner</span>
        </div>
        <ul className={styles.navList}>
          {navItems.map((item) => {
            const isActive = pathname.startsWith(item.href);
            return (
              <li key={item.href}>
                <Link href={item.href} className={`${styles.navItem} ${isActive ? styles.active : ''}`}>
                  <item.icon size={20} />
                  <span>{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Main Content Area */}
      <main className={styles.mainContent}>
        <div className={styles.contentInner}>
          {children}
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <nav className={`${styles.bottomNav} glass-panel`}>
        {navItems.slice(0, 5).map((item) => {
          const isActive = pathname.startsWith(item.href);
          return (
            <Link key={item.href} href={item.href} className={`${styles.bottomNavItem} ${isActive ? styles.active : ''}`}>
              <item.icon size={24} />
              <span className={styles.bottomNavLabel}>{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
