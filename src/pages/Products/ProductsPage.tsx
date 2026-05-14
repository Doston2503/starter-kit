import { useTranslation } from 'react-i18next';
import PagePlaceholder from '@/components/common/PagePlaceholder';

export default function ProductsPage() {
  const { t } = useTranslation();
  return <PagePlaceholder title={t('menu.products')} />;
}
