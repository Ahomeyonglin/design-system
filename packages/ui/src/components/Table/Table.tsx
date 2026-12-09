import type { ReactNode } from 'react';
import { Empty } from '../Empty/Empty.js';
import { Skeleton } from '../Skeleton/Skeleton.js';
import './Table.css';

export type TableRow = Record<string, unknown>;

export type TableColumn = {
  key: string;
  header: ReactNode;
  render?: (row: TableRow) => ReactNode;
  align?: 'start' | 'center' | 'end';
};

export type TableProps = {
  columns: TableColumn[];
  data: TableRow[];
  rowKey: (row: TableRow) => string;
  loading?: boolean;
  empty?: ReactNode;
};

export function Table({ columns, data, rowKey, loading = false, empty }: TableProps) {
  const colSpan = Math.max(1, columns.length);

  return (
    <div className="ds-table__scroll">
      <table className="ds-table">
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column.key} scope="col" data-align={column.align ?? 'start'}>
                {column.header}
              </th>
            ))}
          </tr>
        </thead>
        {loading ? (
          <tbody>
            <tr>
              <td className="ds-table__placeholder" colSpan={colSpan}>
                <Skeleton lines={3} />
              </td>
            </tr>
          </tbody>
        ) : data.length === 0 ? (
          <tbody>
            <tr>
              <td className="ds-table__placeholder" colSpan={colSpan}>
                {empty ?? <Empty />}
              </td>
            </tr>
          </tbody>
        ) : (
          <tbody>
            {data.map((row) => (
              <tr key={rowKey(row)}>
                {columns.map((column) => (
                  <td key={column.key} data-align={column.align ?? 'start'}>
                    {column.render ? column.render(row) : (row[column.key] as ReactNode)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        )}
      </table>
    </div>
  );
}
