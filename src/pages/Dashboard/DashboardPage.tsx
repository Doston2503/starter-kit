import { Button, Col, Row } from 'antd';
import { Users, CheckCircle2, TrendingUp, BarChart3, Calendar, Plus } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import PageHeader from '@/components/common/PageHeader';
import KpiCard from '@/components/common/KpiCard';

const seed = (n: number) =>
  Array.from({ length: 14 }, (_, i) => Math.sin(i * 0.6 + n) * 4 + n + i * 0.4 + Math.random() * 1.4);

export default function DashboardPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();

  return (
    <>
      <PageHeader
        title={t('menu.dashboard')}
        subtitle={t('dashboard.subtitle')}
        extra={
          <>
            <Button icon={<Calendar size={14} />}>{t('common.today')}</Button>
            <Button type="primary" icon={<Plus size={14} />} onClick={() => navigate('/users/create')}>
              {t('users.create')}
            </Button>
          </>
        }
      />

      <Row gutter={[16, 16]}>
        <Col xs={24} sm={12} xl={6}>
          <KpiCard
            label={t('dashboard.totalUsers')}
            icon={<Users size={13} />}
            value="1 280"
            delta="+12.4%"
            deltaDir="up"
            vs={t('dashboard.vsLastMonth')}
            spark={seed(8)}
          />
        </Col>
        <Col xs={24} sm={12} xl={6}>
          <KpiCard
            label={t('dashboard.activeNow')}
            icon={<CheckCircle2 size={13} />}
            value="347"
            delta="+3.1%"
            deltaDir="up"
            vs={t('dashboard.in24h')}
            spark={seed(12)}
            sparkColor="var(--lp-success)"
          />
        </Col>
        <Col xs={24} sm={12} xl={6}>
          <KpiCard
            label={t('dashboard.revenue')}
            icon={<TrendingUp size={13} />}
            value="$48 230"
            delta="-2.6%"
            deltaDir="down"
            vs={t('dashboard.vsLastMonth')}
            spark={[5, 7, 8, 6, 9, 8, 11, 9, 12, 10, 9, 11, 10, 8]}
            sparkColor="var(--lp-explorer)"
          />
        </Col>
        <Col xs={24} sm={12} xl={6}>
          <KpiCard
            label={t('dashboard.conversion')}
            icon={<BarChart3 size={13} />}
            value="4.86%"
            delta="+0.4pp"
            deltaDir="up"
            vs={t('dashboard.thisWeek')}
            spark={seed(5)}
            sparkColor="var(--lp-diplomat)"
          />
        </Col>
      </Row>
    </>
  );
}
