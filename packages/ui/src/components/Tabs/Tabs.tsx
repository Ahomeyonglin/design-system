import {
  Children,
  Fragment,
  isValidElement,
  useId,
  useRef,
  type KeyboardEvent,
  type ReactNode,
} from 'react';
import { Tab } from '../Tab/Tab.js';
import { TabGroupContext, type TabGroup } from '../../lib/tab-group/tab-group.js';
import './Tabs.css';

export type TabsProps = {
  value: string;
  onChange: (value: string) => void;
  children: ReactNode;
};

type TabRecord = {
  value: string;
  label: ReactNode;
  disabled: boolean;
};

function collectTabs(children: ReactNode): TabRecord[] {
  return Children.toArray(children).flatMap((child) => {
    if (!isValidElement(child)) {
      return [];
    }
    if (child.type === Fragment) {
      return collectTabs((child.props as { children?: ReactNode }).children);
    }
    if (child.type !== Tab) {
      return [];
    }
    const { value, label, disabled = false } = child.props as {
      value: string;
      label: ReactNode;
      disabled?: boolean;
    };
    return [{ value, label, disabled }];
  });
}

export function Tabs({ value, onChange, children }: TabsProps) {
  const baseId = useId();
  const listRef = useRef<HTMLDivElement>(null);
  const tabs = collectTabs(children);
  const firstEnabled = tabs.find((tab) => !tab.disabled);
  const hasSelected = tabs.some((tab) => tab.value === value && !tab.disabled);

  const indexOf = (tabValue: string) => tabs.findIndex((tab) => tab.value === tabValue);
  const group: TabGroup = {
    value,
    isSelected: (tabValue) => tabValue === value,
    tabId: (tabValue) => `${baseId}-tab-${indexOf(tabValue)}`,
    panelId: (tabValue) => `${baseId}-panel-${indexOf(tabValue)}`,
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const keys = ['ArrowLeft', 'ArrowRight', 'Home', 'End'];
    if (!keys.includes(event.key)) {
      return;
    }
    const nodes = Array.from(
      listRef.current?.querySelectorAll<HTMLButtonElement>('[role="tab"]:not(:disabled)') ?? [],
    );
    if (nodes.length === 0) {
      return;
    }
    const activeIndex = nodes.findIndex((node) => node === document.activeElement);
    let nextIndex: number;
    if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = nodes.length - 1;
    } else if (event.key === 'ArrowLeft') {
      nextIndex = activeIndex <= 0 ? nodes.length - 1 : activeIndex - 1;
    } else {
      nextIndex = activeIndex < 0 || activeIndex === nodes.length - 1 ? 0 : activeIndex + 1;
    }
    event.preventDefault();
    const next = nodes[nextIndex];
    next.focus();
    const nextValue = next.dataset.value;
    if (nextValue !== undefined) {
      onChange(nextValue);
    }
  };

  return (
    <TabGroupContext.Provider value={group}>
      <div className="ds-tabs">
        <div className="ds-tabs__list" role="tablist" ref={listRef} onKeyDown={handleKeyDown}>
          {tabs.map((tab) => {
            const selected = tab.value === value;
            const focusable = selected || (!hasSelected && tab === firstEnabled);
            return (
              <button
                key={tab.value}
                className="ds-tabs__tab"
                type="button"
                role="tab"
                id={group.tabId(tab.value)}
                data-value={tab.value}
                aria-selected={selected}
                aria-controls={group.panelId(tab.value)}
                tabIndex={focusable ? 0 : -1}
                disabled={tab.disabled}
                onClick={() => onChange(tab.value)}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
        <div className="ds-tabs__panels">{children}</div>
      </div>
    </TabGroupContext.Provider>
  );
}
