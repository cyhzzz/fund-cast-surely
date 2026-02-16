import React, { createContext, useContext, useState } from 'react';

type StyleMode = 'modern' | 'legacy';

interface StyleContextType {
  styleMode: StyleMode;
  toggleStyleMode: () => void;
}

const StyleContext = createContext<StyleContextType | undefined>(undefined);

export const StyleProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [styleMode, setStyleMode] = useState<StyleMode>('modern');
  const toggleStyleMode = () => {
    setStyleMode(prev => prev === 'modern' ? 'legacy' : 'modern');
  };
  return (
    <StyleContext.Provider value={{ styleMode, toggleStyleMode }}>
      {children}
    </StyleContext.Provider>
  );
};
export const useStyle = () => {
  const context = useContext(StyleContext);
  if (context === undefined) {
    throw new Error('useStyle must be used within a StyleProvider');
  }
  return context;
};
