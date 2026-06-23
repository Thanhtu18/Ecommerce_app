import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';

export interface LayoutRect {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface FlyingItem {
  id: string;
  uri: string;
  start: LayoutRect;
}

interface AnimationContextType {
  cartTarget: LayoutRect | null;
  setCartTarget: (rect: LayoutRect) => void;
  flyingItems: FlyingItem[];
  triggerFlyAnimation: (uri: string, start: LayoutRect) => void;
  removeFlyingItem: (id: string) => void;
}

const AnimationContext = createContext<AnimationContextType | undefined>(undefined);

export const AnimationProvider = ({ children }: { children: ReactNode }) => {
  const [cartTarget, setCartTarget] = useState<LayoutRect | null>(null);
  const [flyingItems, setFlyingItems] = useState<FlyingItem[]>([]);

  const triggerFlyAnimation = useCallback((uri: string, start: LayoutRect) => {
    const id = Date.now().toString() + Math.random().toString();
    setFlyingItems((prev) => [...prev, { id, uri, start }]);
  }, []);

  const removeFlyingItem = useCallback((id: string) => {
    setFlyingItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  return (
    <AnimationContext.Provider
      value={{
        cartTarget,
        setCartTarget,
        flyingItems,
        triggerFlyAnimation,
        removeFlyingItem,
      }}
    >
      {children}
    </AnimationContext.Provider>
  );
};

export const useAnimationContext = () => {
  const context = useContext(AnimationContext);
  if (context === undefined) {
    throw new Error('useAnimationContext must be used within an AnimationProvider');
  }
  return context;
};
