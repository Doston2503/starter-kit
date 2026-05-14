import { Table } from 'antd';
import type { TableProps } from 'antd';
import { DEFAULT_PAGE_SIZE, PAGE_SIZE_OPTIONS } from '@/constants';

export interface DataTableProps<T> extends Omit<TableProps<T>, 'pagination'> {
  pageSize?: number;
  showPagination?: boolean;
}

export default function DataTable<T extends object>({
  pageSize = DEFAULT_PAGE_SIZE,
  showPagination = true,
  rowKey = 'id',
  ...rest
}: DataTableProps<T>) {
  return (
    <Table<T>
      rowKey={rowKey}
      bordered={false}
      size="middle"
      scroll={{ x: 'max-content' }}
      pagination={
        showPagination
          ? {
              defaultPageSize: pageSize,
              showSizeChanger: true,
              pageSizeOptions: PAGE_SIZE_OPTIONS,
              showTotal: (total) => `Total: ${total}`,
            }
          : false
      }
      {...rest}
    />
  );
}
