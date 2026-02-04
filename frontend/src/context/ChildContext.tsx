import { createContext, ReactNode, useContext, useMemo, useState } from 'react';
import { ChildProfile, listChildren } from '../api/children.api';

export type ChildState = {
  activeChild: ChildProfile | null;
  children: ChildProfile[];
  status: 'idle' | 'loading';
};

type ChildContextValue = {
  state: ChildState;
  refreshChildren: () => Promise<void>;
  selectChild: (child: ChildProfile) => void;
};

const ChildContext = createContext<ChildContextValue | undefined>(undefined);

export const ChildProvider = ({ children }: { children: ReactNode }) => {
  const [state, setState] = useState<ChildState>({
    activeChild: null,
    children: [],
    status: 'idle'
  });

  const refreshChildren = async () => {
    setState((prev) => ({ ...prev, status: 'loading' }));
    const data = await listChildren();
    setState((prev) => ({ ...prev, children: data, status: 'idle' }));
  };

  const selectChild = (child: ChildProfile) => {
    setState((prev) => ({ ...prev, activeChild: child }));
  };

  const value = useMemo(() => ({ state, refreshChildren, selectChild }), [state]);

  return <ChildContext.Provider value={value}>{children}</ChildContext.Provider>;
};

export const useChild = () => {
  const context = useContext(ChildContext);
  if (!context) {
    throw new Error('useChild must be used within ChildProvider');
  }
  return context;
};
