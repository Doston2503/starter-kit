import { useMemo, useState } from 'react';
import { Button, Input, Space, Tag, Tooltip, Select } from 'antd';
import { Plus, Pencil, Trash2, Search, RefreshCw } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import type { ColumnsType } from 'antd/es/table';
import PageHeader from '@/components/common/PageHeader';
import DataTable from '@/components/common/DataTable';
import ConfirmModal from '@/components/common/ConfirmModal';
import { useDebounce } from '@/hooks/useDebounce';
import { useUsersQuery, useDeleteUser } from './hooks/useUsers';
import type { User } from '@/types/user';

export default function UsersPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { data: users = [], isLoading, refetch, isFetching } = useUsersQuery();
  const deleteMut = useDeleteUser();

  const [search, setSearch] = useState('');
  const [cityFilter, setCityFilter] = useState<string | undefined>();
  const [toDelete, setToDelete] = useState<User | null>(null);

  const debouncedSearch = useDebounce(search, 300);

  const cityOptions = useMemo(() => {
    const set = new Set(users.map((u) => u.address?.city).filter(Boolean) as string[]);
    return Array.from(set).map((c) => ({ value: c, label: c }));
  }, [users]);

  const filtered = useMemo(() => {
    const term = debouncedSearch.trim().toLowerCase();
    return users.filter((u) => {
      if (cityFilter && u.address?.city !== cityFilter) return false;
      if (!term) return true;
      return (
        u.name.toLowerCase().includes(term) ||
        u.username.toLowerCase().includes(term) ||
        u.email.toLowerCase().includes(term) ||
        u.phone.toLowerCase().includes(term)
      );
    });
  }, [users, debouncedSearch, cityFilter]);

  const columns: ColumnsType<User> = [
    { title: 'ID', dataIndex: 'id', width: 70, sorter: (a, b) => a.id - b.id },
    {
      title: t('users.name'),
      dataIndex: 'name',
      sorter: (a, b) => a.name.localeCompare(b.name),
    },
    { title: t('users.username'), dataIndex: 'username' },
    {
      title: t('users.email'),
      dataIndex: 'email',
      render: (v: string) => <a href={`mailto:${v}`}>{v}</a>,
    },
    { title: t('users.phone'), dataIndex: 'phone' },
    {
      title: t('users.city'),
      dataIndex: ['address', 'city'],
      render: (v?: string) => (v ? <Tag color="blue">{v}</Tag> : '-'),
    },
    {
      title: t('common.actions'),
      key: 'actions',
      width: 130,
      align: 'center',
      render: (_, record) => (
        <Space>
          <Tooltip title={t('common.edit')}>
            <Button
              type="text"
              icon={<Pencil size={16} />}
              onClick={() => navigate(`/users/${record.id}/edit`)}
            />
          </Tooltip>
          <Tooltip title={t('common.delete')}>
            <Button
              type="text"
              danger
              icon={<Trash2 size={16} />}
              onClick={() => setToDelete(record)}
            />
          </Tooltip>
        </Space>
      ),
    },
  ];

  return (
    <>
      <PageHeader
        title={t('users.title')}
        subtitle={t('users.subtitle')}
        extra={
          <>
            <Button
              icon={<RefreshCw size={16} />}
              loading={isFetching}
              onClick={() => refetch()}
            />
            <Button
              type="primary"
              icon={<Plus size={16} />}
              onClick={() => navigate('/users/create')}
            >
              {t('users.create')}
            </Button>
          </>
        }
      />

      <Space style={{ marginBottom: 16 }} wrap>
        <Input
          allowClear
          prefix={<Search size={16} />}
          placeholder={t('common.search')}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ width: 260 }}
        />
        <Select
          allowClear
          placeholder={t('users.city')}
          value={cityFilter}
          onChange={setCityFilter}
          options={cityOptions}
          style={{ width: 200 }}
        />
        {(search || cityFilter) && (
          <Button
            onClick={() => {
              setSearch('');
              setCityFilter(undefined);
            }}
          >
            {t('common.reset')}
          </Button>
        )}
      </Space>

      <DataTable<User> columns={columns} dataSource={filtered} loading={isLoading} />

      <ConfirmModal
        open={!!toDelete}
        title={t('users.delete')}
        description={toDelete ? `${t('users.deleteConfirm')} (${toDelete.name})` : ''}
        loading={deleteMut.isPending}
        onConfirm={() => {
          if (toDelete) {
            deleteMut.mutate(toDelete.id, { onSuccess: () => setToDelete(null) });
          }
        }}
        onCancel={() => setToDelete(null)}
      />
    </>
  );
}
