import { Button, Result } from 'antd';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export default function NotFoundPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  return (
    <div className="full-center">
      <Result
        status="404"
        title="404"
        subTitle={t('errors.notFoundDesc')}
        extra={
          <Button type="primary" onClick={() => navigate('/')}>
            {t('errors.goHome')}
          </Button>
        }
      />
    </div>
  );
}
