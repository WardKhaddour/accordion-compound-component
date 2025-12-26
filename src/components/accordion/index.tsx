import clsx from 'clsx';
import { ChevronDown } from 'lucide-react';
import { useCallback, useMemo, useState } from 'react';
import { renderChildren, type Children } from '../../utils/render-children';
import {
  AccordionContext,
  AccordionItemContext,
  useAccordion,
  useAccordionItem,
} from './store';

type Props = {
  defaultValue?: string[];
  allowMultiple?: boolean;
  children: React.ReactNode;
};

const getInitialValue = (defaultValue?: string | string[]): string[] => {
  if (!defaultValue) return [];
  if (Array.isArray(defaultValue)) return defaultValue;

  return [defaultValue];
};

function Accordion({ children, allowMultiple, defaultValue }: Props) {
  const [activeItems, setActiveItems] = useState<Set<string>>(
    () => new Set(getInitialValue(defaultValue))
  );

  const toggleItem = useCallback(
    (itemId: string) => {
      if (allowMultiple) {
        setActiveItems(prev => {
          const newItems = new Set(prev);
          if (newItems.has(itemId)) {
            newItems.delete(itemId);
          } else {
            newItems.add(itemId);
          }
          return newItems;
        });

        return;
      }
      setActiveItems(prev =>
        prev.has(itemId) ? new Set([]) : new Set([itemId])
      );
    },
    [allowMultiple]
  );

  const value = useMemo(
    () => ({ allowMultiple, activeItems, toggleItem }),
    [allowMultiple, activeItems, toggleItem]
  );

  return (
    <AccordionContext.Provider value={value}>
      <div role="presentation">{children}</div>
    </AccordionContext.Provider>
  );
}

type ItemProps = {
  children: Children<{ isActive: boolean }>;
  itemId: string;
};
function AccordionItem({ children, itemId }: ItemProps) {
  const { activeItems } = useAccordion();

  const isActive = activeItems.has(itemId);

  const { element } = renderChildren(children, { isActive });

  return (
    <AccordionItemContext.Provider value={{ id: itemId, isActive }}>
      {element}
    </AccordionItemContext.Provider>
  );
}

type HeaderProps = {
  children: Children<{ isActive: boolean; onClick: () => void }>;
  className?: string;
};

function AccordionHeader({ children, className }: HeaderProps) {
  const { isActive, id } = useAccordionItem();
  const { toggleItem } = useAccordion();
  const handleToggle = useCallback(() => toggleItem(id), [id, toggleItem]);
  const { element, isRenderProp } = renderChildren(children, {
    isActive,
    onClick: handleToggle,
  });
  if (isRenderProp) return element;

  return (
    <button
      onClick={handleToggle}
      type="button"
      aria-expanded={isActive}
      aria-controls={`panel-${id}`}
      id={`button-${id}`}
      className={clsx(
        'flex items-center justify-between w-full cursor-pointer px-3 py-2',
        !isActive && 'border-b border-gray-400',
        className
      )}
    >
      {element}

      <ChevronDown
        className={clsx('transition-all  h-5 w-5', isActive && 'rotate-180')}
      />
    </button>
  );
}

type BodyProps = {
  children: Children<{ isActive: boolean }>;
};
function AccordionBody({ children }: BodyProps) {
  const { isActive, id } = useAccordionItem();
  const { element } = renderChildren(children, { isActive });

  return (
    <div
      id={`panel-${id}`}
      aria-labelledby={`button-${id}`}
      className={clsx(
        'overflow-hidden',
        isActive ? 'h-fit border-b border-gray-400' : 'h-0'
      )}
    >
      {element}
    </div>
  );
}

Accordion.Item = AccordionItem;
Accordion.Header = AccordionHeader;
Accordion.Body = AccordionBody;

export { Accordion };
