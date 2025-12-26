import { createContext, useContext } from 'react';

type AccordionContextValue = {
  allowMultiple?: boolean;
  activeItems: Set<string>;
  toggleItem: (id: string) => void;
};

export const AccordionContext = createContext<AccordionContextValue | null>(
  null
);

export const useAccordion = () => {
  const accordionContext = useContext(AccordionContext);
  if (!accordionContext) {
    throw new Error('useAccordion was used outside AccordionContext');
  }

  return accordionContext;
};

type AccordionItemContextValue = {
  id: string;
  isActive: boolean;
};

export const AccordionItemContext =
  createContext<AccordionItemContextValue | null>(null);

export const useAccordionItem = () => {
  const accordionItemContext = useContext(AccordionItemContext);
  if (!accordionItemContext) {
    throw new Error('useAccordionItem was used outside AccordionItemContext');
  }

  return accordionItemContext;
};
