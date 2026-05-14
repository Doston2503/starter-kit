import { useTranslation } from 'react-i18next';
import PagePlaceholder from '@/components/common/PagePlaceholder';

export default function OrdersPage() {
  const { t } = useTranslation();
  return <PagePlaceholder title={t('menu.orders')} />;
}
