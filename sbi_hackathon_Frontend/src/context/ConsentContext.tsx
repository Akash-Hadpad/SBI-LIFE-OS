"use client";

import React, { createContext, useContext, useState, ReactNode } from 'react';

interface ConsentState {
  lifeEventTracking: boolean;
  financialAnalysis: boolean;
  familyPlanning: boolean;
  securityMonitoring: boolean;
}

interface ConsentContextType {
  consents: ConsentState;
  toggleConsent: (key: keyof ConsentState) => void;
}

const defaultConsents: ConsentState = {
  lifeEventTracking: true,
  financialAnalysis: true,
  familyPlanning: false,
  securityMonitoring: true,
};

const ConsentContext = createContext<ConsentContextType | undefined>(undefined);

export const ConsentProvider = ({ children }: { children: ReactNode }) => {
  const [consents, setConsents] = useState<ConsentState>(defaultConsents);

  const toggleConsent = (key: keyof ConsentState) => {
    setConsents((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  return (
    <ConsentContext.Provider value={{ consents, toggleConsent }}>
      {children}
    </ConsentContext.Provider>
  );
};

export const useConsent = () => {
  const context = useContext(ConsentContext);
  if (!context) {
    throw new Error('useConsent must be used within a ConsentProvider');
  }
  return context;
};
