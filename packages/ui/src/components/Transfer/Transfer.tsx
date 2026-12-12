import { useState, type ReactNode } from 'react';
import { Icon } from '../Icon/Icon.js';
import './Transfer.css';

export type TransferItem = {
  key: string;
  label: ReactNode;
};

export type TransferProps = {
  label: string;
  items: TransferItem[];
  sourceTitle: string;
  targetTitle: string;
  targetKeys: string[];
  onChange: (keys: string[]) => void;
  disabled?: boolean;
};

export function Transfer({
  label,
  items,
  sourceTitle,
  targetTitle,
  targetKeys,
  onChange,
  disabled = false,
}: TransferProps) {
  const [selectedSource, setSelectedSource] = useState<string[]>([]);
  const [selectedTarget, setSelectedTarget] = useState<string[]>([]);

  const sourceItems = items.filter((item) => !targetKeys.includes(item.key));
  const targetItems = items.filter((item) => targetKeys.includes(item.key));

  const toggle = (key: string, side: 'source' | 'target') => {
    const [current, update] =
      side === 'source' ? [selectedSource, setSelectedSource] : [selectedTarget, setSelectedTarget];
    update(current.includes(key) ? current.filter((item) => item !== key) : [...current, key]);
  };

  const moveToTarget = () => {
    if (selectedSource.length === 0) {
      return;
    }
    onChange([...targetKeys, ...selectedSource]);
    setSelectedSource([]);
  };

  const moveToSource = () => {
    if (selectedTarget.length === 0) {
      return;
    }
    onChange(targetKeys.filter((key) => !selectedTarget.includes(key)));
    setSelectedTarget([]);
  };

  const renderColumn = (
    side: 'source' | 'target',
    title: string,
    columnItems: TransferItem[],
    selected: string[],
  ) => (
    <div className="ds-transfer__column">
      <span className="ds-transfer__title">{title}</span>
      <div className="ds-transfer__list" role="listbox" aria-label={title} aria-multiselectable="true">
        {columnItems.map((item) => (
          <button
            key={item.key}
            className="ds-transfer__item"
            type="button"
            role="option"
            aria-selected={selected.includes(item.key)}
            disabled={disabled}
            onClick={() => toggle(item.key, side)}
          >
            {item.label}
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <div className="ds-transfer" role="group" aria-label={label}>
      {renderColumn('source', sourceTitle, sourceItems, selectedSource)}
      <div className="ds-transfer__actions">
        <button
          className="ds-transfer__action"
          type="button"
          aria-label={targetTitle}
          disabled={disabled || selectedSource.length === 0}
          onClick={moveToTarget}
        >
          <Icon name="chevron-right" />
        </button>
        <button
          className="ds-transfer__action"
          type="button"
          aria-label={sourceTitle}
          disabled={disabled || selectedTarget.length === 0}
          onClick={moveToSource}
        >
          <Icon name="chevron-left" />
        </button>
      </div>
      {renderColumn('target', targetTitle, targetItems, selectedTarget)}
    </div>
  );
}
