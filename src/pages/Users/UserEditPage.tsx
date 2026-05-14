import { useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Button, Result, Space } from 'antd';
import { ArrowLeft } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import PageHeader from '@/components/common/PageHeader';
import PageLoader from '@/components/common/PageLoader';
import UserForm from './components/UserForm';
import { useUpdateUser } from './hooks/useUsers';
import { usersService } from '@/services/users.service';
import { QUERY_KEYS } from '@/constants';
import type { UserFormValues } from './schemas/userSchema';

export default function UserEditPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const numericId = Number(id);

  const { data: user, isLoading, isError } = useQuery({
    queryKey: [QUERY_KEYS.user, numericId],
    queryFn: () => usersService.getById(numericId),
    enabled: Number.isFinite(numericId),
  });

  const updateMut = useUpdateUser();

  useEffect(() => {
    if (!Number.isFinite(numericId)) navigate('/users', { replace: true });
  }, [numericId, navigate]);

  if (isLoading) return <PageLoader />;
  if (isError || !user) {
    return (
      <Result
        status="404"
        title={t('errors.notFound')}
        extra={<Button onClick={() => navigate('/users')}>{t('common.back')}</Button>}
      />
    );
  }

  const handleSubmit = (values: UserFormValues) => {
    updateMut.mutate(
      {
        id: user.id,
        name: values.name,
        username: values.username,
        email: values.email,
        phone: values.phone,
        website: values.website ?? '',
        company: values.company ? { name: values.company } : undefined,
        address: values.city ? { street: '', city: values.city } : undefined,
      },
      { onSuccess: () => navigate('/users') },
    );
  };

  return (
    <>
      <PageHeader
        title={`${t('users.edit')} — ${user.name}`}
        subtitle={t('users.title')}
        extra={
          <Space>
            <Button icon={<ArrowLeft size={16} />} onClick={() => navigate('/users')}>
              {t('common.back')}
            </Button>
          </Space>
        }
      />
      <UserForm
        defaultValues={{
          name: user.name,
          username: user.username,
          email: user.email,
          phone: user.phone,
          website: user.website ?? '',
          company: user.company?.name ?? '',
          city: user.address?.city ?? '',
        }}
        submitting={updateMut.isPending}
        onSubmit={handleSubmit}
        onCancel={() => navigate('/users')}
      />
    </>
  );
}
