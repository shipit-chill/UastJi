"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";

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

  const handleSelect = useCallback((id: string) => {
    setSelectedIdArr((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  }, []);
  const handleRemoveSelect = useCallback(
    (id?: string, isAllSelectRemove?: boolean) => {
      if (id)
        setSelectedIdArr((prev) =>
          prev.includes(id) ? prev.filter((item) => item !== id) : prev,
        );
      else if (isAllSelectRemove) setSelectedIdArr([]);
    },
    [],
  );
  const handleErrorListSelected = useCallback((arr: string[]) => {
    setErrorListSelectedId(arr);
  }, []);

  const value = useMemo(
    () => ({
      selectedIdArr,
      errorListSelectedId,
      handleErrorListSelected,
      handleSelect,
      handleRemoveSelect,
    }),
    [
      selectedIdArr,
      errorListSelectedId,
      handleErrorListSelected,
      handleSelect,
      handleRemoveSelect,
    ],
  );

  return (
    <SelectionContext.Provider value={value}>
      {children}
    </SelectionContext.Provider>
  );
};
