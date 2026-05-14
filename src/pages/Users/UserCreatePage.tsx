import { Button, Space } from 'antd';
import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import PageHeader from '@/components/common/PageHeader';
import UserForm from './components/UserForm';
import { useCreateUser } from './hooks/useUsers';
import type { UserFormValues } from './schemas/userSchema';

export default function UserCreatePage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const createMut = useCreateUser();

  const handleSubmit = (values: UserFormValues) => {
    createMut.mutate(
      {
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
        title={t('users.create')}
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
        submitting={createMut.isPending}
        onSubmit={handleSubmit}
        onCancel={() => navigate('/users')}
      />
    </>
  );
}
