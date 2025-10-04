import { createContext } from 'react';
import type { ReactNode } from 'react';

interface TransitionContextType {
  isTransitioning: boolean;
}

 export const TransitionContext = createContext<TransitionContextType | null>(null);

interface TransitionProviderProps {
  children: ReactNode;
  value: TransitionContextType;
}

export const TransitionProvider = ({ children, value }: TransitionProviderProps) => {
  return (
    <TransitionContext.Provider value={value}>
      {children}
    </TransitionContext.Provider>
  );
};

