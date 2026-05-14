import { Form, Input, Row, Col, Button, Space, Card } from 'antd';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslation } from 'react-i18next';
import { userFormSchema, type UserFormValues } from '../schemas/userSchema';

interface UserFormProps {
  defaultValues?: Partial<UserFormValues>;
  submitting?: boolean;
  submitText?: string;
  onSubmit: (values: UserFormValues) => void;
  onCancel?: () => void;
}

const empty: UserFormValues = {
  name: '',
  username: '',
  email: '',
  phone: '',
  website: '',
  company: '',
  city: '',
};

export default function UserForm({
  defaultValues,
  submitting,
  submitText,
  onSubmit,
  onCancel,
}: UserFormProps) {
  const { t } = useTranslation();
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<UserFormValues>({
    resolver: zodResolver(userFormSchema),
    defaultValues: { ...empty, ...defaultValues },
  });

  return (
    <Card>
      <Form layout="vertical" onFinish={handleSubmit(onSubmit)}>
        <Row gutter={16}>
          <Col xs={24} sm={12}>
            <Form.Item
              label={t('users.name')}
              required
              validateStatus={errors.name ? 'error' : undefined}
              help={errors.name?.message}
            >
              <Controller name="name" control={control} render={({ field }) => <Input {...field} />} />
            </Form.Item>
          </Col>
          <Col xs={24} sm={12}>
            <Form.Item
              label={t('users.username')}
              required
              validateStatus={errors.username ? 'error' : undefined}
              help={errors.username?.message}
            >
              <Controller
                name="username"
                control={control}
                render={({ field }) => <Input {...field} />}
              />
            </Form.Item>
          </Col>
          <Col xs={24} sm={12}>
            <Form.Item
              label={t('users.email')}
              required
              validateStatus={errors.email ? 'error' : undefined}
              help={errors.email?.message}
            >
              <Controller
                name="email"
                control={control}
                render={({ field }) => <Input {...field} type="email" />}
              />
            </Form.Item>
          </Col>
          <Col xs={24} sm={12}>
            <Form.Item
              label={t('users.phone')}
              required
              validateStatus={errors.phone ? 'error' : undefined}
              help={errors.phone?.message}
            >
              <Controller
                name="phone"
                control={control}
                render={({ field }) => <Input {...field} />}
              />
            </Form.Item>
          </Col>
          <Col xs={24} sm={12}>
            <Form.Item label={t('users.website')}>
              <Controller
                name="website"
                control={control}
                render={({ field }) => <Input {...field} placeholder="example.com" />}
              />
            </Form.Item>
          </Col>
          <Col xs={24} sm={12}>
            <Form.Item label={t('users.company')}>
              <Controller
                name="company"
                control={control}
                render={({ field }) => <Input {...field} />}
              />
            </Form.Item>
          </Col>
          <Col xs={24} sm={12}>
            <Form.Item label={t('users.city')}>
              <Controller
                name="city"
                control={control}
                render={({ field }) => <Input {...field} />}
              />
            </Form.Item>
          </Col>
        </Row>

        <Space style={{ marginTop: 8 }}>
          <Button type="primary" htmlType="submit" loading={submitting}>
            {submitText ?? t('common.save')}
          </Button>
          {onCancel && <Button onClick={onCancel}>{t('common.cancel')}</Button>}
        </Space>
      </Form>
    </Card>
  );
}
