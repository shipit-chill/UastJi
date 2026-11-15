"use client";

import React, { createContext, useContext, useState } from "react";

interface SelectionContextType {
  selectedIdArr: string[];
  errorListSelectedId: string[];
  handleErrorListSelected: (arr: string[]) => void;
  handleSelect: (id: string) => void;
  handleRemoveSelect: (id?: string, isAllSelectRemove?: boolean) => void;
}

const SelectionContext = createContext<SelectionContextType | null>(null);

export const useSelection = () => {
  const context = useContext(SelectionContext);
  if (!context) {
    throw new Error(
      "useSelection должен использоваться внутри SelectionProvider",
    );
  }
  return context;
};

export const SelectionProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [selectedIdArr, setSelectedIdArr] = useState<string[]>([]);
  const [errorListSelectedId, setErrorListSelectedId] = useState<string[]>([]);

  const handleSelect = (id: string) => {
    setSelectedIdArr((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };
  const handleRemoveSelect = (id?: string, isAllSelectRemove?: boolean) => {
    if (id)
      setSelectedIdArr((prev) =>
        prev.includes(id) ? prev.filter((item) => item !== id) : prev,
      );
    else if (isAllSelectRemove && selectedIdArr.length !== 0)
      setSelectedIdArr([]);
  };
  const handleErrorListSelected = (arr: string[]) => {
    setErrorListSelectedId(arr);
  };

  return (
    <SelectionContext.Provider
      value={{
        selectedIdArr,
        errorListSelectedId,
        handleErrorListSelected,
        handleSelect,
        handleRemoveSelect,
      }}
    >
      {children}
    </SelectionContext.Provider>
  );
};
