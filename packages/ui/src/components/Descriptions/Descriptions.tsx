import type { ReactNode } from 'react';
import './Descriptions.css';

export type DescriptionItem = {
  key?: string;
  label: ReactNode;
  value: ReactNode;
};

export type DescriptionsProps = {
  items: DescriptionItem[];
  columns?: 1 | 2;
};

export function Descriptions({ items, columns = 2 }: DescriptionsProps) {
  return (
    <dl className="ds-descriptions" data-columns={columns}>
      {items.map((item, index) => (
        <div className="ds-descriptions__item" key={item.key ?? index}>
          <dt className="ds-descriptions__label">{item.label}</dt>
          <dd className="ds-descriptions__value">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}
