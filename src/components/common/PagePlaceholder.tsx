import { Card, Empty } from 'antd';
import { useTranslation } from 'react-i18next';
import PageHeader from './PageHeader';

interface PagePlaceholderProps {
  title: string;
  subtitle?: string;
}

export default function PagePlaceholder({ title, subtitle }: PagePlaceholderProps) {
  const { t } = useTranslation();
  return (
    <>
      <PageHeader title={title} subtitle={subtitle} />
      <Card>
        <Empty description={t('common.soon')} style={{ padding: '32px 0' }} />
      </Card>
    </>
  );
}
