import React, { createContext, useContext, useState, ReactNode } from 'react';

interface SelectionContextType {
  selectedComponentId: string | null;
  setSelectedComponentId: (id: string | null) => void;
  selectedRequirementId: string | null;
  setSelectedRequirementId: (id: string | null) => void;
}

const SelectionContext = createContext<SelectionContextType | undefined>(undefined);

export const SelectionProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [selectedComponentId, setSelectedComponentId] = useState<string | null>(null);
  const [selectedRequirementId, setSelectedRequirementId] = useState<string | null>(null);

  return (
    <SelectionContext.Provider
      value={{
        selectedComponentId,
        setSelectedComponentId,
        selectedRequirementId,
        setSelectedRequirementId,
      }}
    >
      {children}
    </SelectionContext.Provider>
  );
};

export const useSelection = () => {
  const context = useContext(SelectionContext);
  if (!context) {
    throw new Error('useSelection must be used within a SelectionProvider');
  }
  return context;
};
