'use client';

import React, { createContext, useContext } from 'react';

interface SimulatorContextType {
  onTryIt: (code: string) => void;
}

export const SimulatorContext = createContext<SimulatorContextType | null>(null);

export function useSimulator() {
  const context = useContext(SimulatorContext);
  if (!context) {
    throw new Error('useSimulator must be used within a SimulatorProvider');
  }
  return context;
}
