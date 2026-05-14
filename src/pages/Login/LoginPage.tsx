import { useState } from 'react';
import { Card, Form, Input, Button, Typography, App as AntApp, Space, Select } from 'antd';
import { Lock, Mail, Globe } from 'lucide-react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useTranslation } from 'react-i18next';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '@/store/authStore';
import { useLangStore, type AppLang } from '@/store/langStore';
import { env } from '@/config/env';

const DEMO_EMAIL = 'admin@demo.uz';
const DEMO_PASSWORD = 'admin123';

const schema = z.object({
  email: z.string().min(1).email(),
  password: z.string().min(6),
});

type LoginValues = z.infer<typeof schema>;

export default function LoginPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();
  const { message } = AntApp.useApp();
  const login = useAuthStore((s) => s.login);
  const lang = useLangStore((s) => s.lang);
  const setLang = useLangStore((s) => s.setLang);
  const [loading, setLoading] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginValues>({
    resolver: zodResolver(schema),
    defaultValues: { email: DEMO_EMAIL, password: DEMO_PASSWORD },
  });

  const onSubmit = async (values: LoginValues) => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 600));
    setLoading(false);

    if (values.email === DEMO_EMAIL && values.password === DEMO_PASSWORD) {
      login(
        { id: 1, name: 'Demo Admin', email: values.email, role: 'admin' },
        'demo-token-' + Date.now(),
      );
      message.success(t('auth.loginSuccess'));
      const from =
        (location.state as { from?: { pathname: string } } | null)?.from?.pathname ?? '/dashboard';
      navigate(from, { replace: true });
    } else {
      message.error(t('auth.loginError'));
    }
  };

  return (
    <div
      className="full-center"
      style={{ background: 'linear-gradient(135deg,#1677ff20,#722ed120)', position: 'relative' }}
    >
      <div style={{ position: 'absolute', top: 16, right: 16 }}>
        <Select<AppLang>
          size="small"
          value={lang}
          onChange={setLang}
          suffixIcon={<Globe size={14} />}
          style={{ width: 90 }}
          options={[
            { value: 'uz', label: 'UZ' },
            { value: 'ru', label: 'RU' },
            { value: 'en', label: 'EN' },
          ]}
        />
      </div>

      <Card style={{ width: 380 }}>
        <Space
          direction="vertical"
          size="small"
          style={{ width: '100%', textAlign: 'center', marginBottom: 16 }}
        >
          <Typography.Title level={3} style={{ margin: 0 }}>
            {env.appName}
          </Typography.Title>
          <Typography.Text type="secondary">{t('auth.loginTitle')}</Typography.Text>
        </Space>

        <Form layout="vertical" onFinish={handleSubmit(onSubmit)}>
          <Form.Item
            label={t('auth.email')}
            validateStatus={errors.email ? 'error' : undefined}
            help={errors.email?.message}
          >
            <Controller
              name="email"
              control={control}
              render={({ field }) => (
                <Input
                  {...field}
                  prefix={<Mail size={16} />}
                  placeholder="admin@demo.uz"
                  autoComplete="email"
                />
              )}
            />
          </Form.Item>

          <Form.Item
            label={t('auth.password')}
            validateStatus={errors.password ? 'error' : undefined}
            help={errors.password?.message}
          >
            <Controller
              name="password"
              control={control}
              render={({ field }) => (
                <Input.Password
                  {...field}
                  prefix={<Lock size={16} />}
                  autoComplete="current-password"
                />
              )}
            />
          </Form.Item>

          <Button type="primary" htmlType="submit" loading={loading} block>
            {t('auth.login')}
          </Button>

          <Typography.Paragraph
            type="secondary"
            style={{ textAlign: 'center', marginTop: 16, marginBottom: 0, fontSize: 12 }}
          >
            {t('auth.demoHint')}
          </Typography.Paragraph>
        </Form>
      </Card>
    </div>
  );
}
