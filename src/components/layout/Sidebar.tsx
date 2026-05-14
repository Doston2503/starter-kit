import { Layout, Menu } from 'antd';
import { LayoutDashboard, Users, Package, ShoppingCart, BarChart3 } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { env } from '@/config/env';

const { Sider } = Layout;

interface SidebarProps {
  collapsed: boolean;
}

const ICON_SIZE = 18;

interface MenuItem {
  key: string;
  icon: React.ReactNode;
  label: string;
  badge?: string | number;
  disabled?: boolean;
}

interface MenuGroup {
  label: string;
  items: MenuItem[];
}

export default function Sidebar({ collapsed }: SidebarProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const { t } = useTranslation();

  const selectedKey = location.pathname.split('/')[1] || 'dashboard';

  const groups: MenuGroup[] = [
    {
      label: t('menu.groupMain'),
      items: [
        { key: 'dashboard', icon: <LayoutDashboard size={ICON_SIZE} />, label: t('menu.dashboard') },
        { key: 'analytics', icon: <BarChart3 size={ICON_SIZE} />, label: t('menu.analytics') },
      ],
    },
    {
      label: t('menu.groupManagement'),
      items: [
        { key: 'users', icon: <Users size={ICON_SIZE} />, label: t('menu.users'), badge: 47 },
        { key: 'products', icon: <Package size={ICON_SIZE} />, label: t('menu.products') },
        { key: 'orders', icon: <ShoppingCart size={ICON_SIZE} />, label: t('menu.orders'), badge: 12 },
      ],
    },
  ];

  const menuItems = groups.flatMap((g) => [
    {
      key: `group-${g.label}`,
      type: 'group' as const,
      label: !collapsed ? <span className="sb-group-label">{g.label}</span> : null,
    },
    ...g.items.map((it) => ({
      key: it.key,
      icon: it.icon,
      disabled: it.disabled,
      label: (
        <span style={{ display: 'flex', alignItems: 'center', width: '100%' }}>
          <span style={{ flex: 1, overflow: 'hidden', textOverflow: 'ellipsis' }}>{it.label}</span>
          {it.badge != null && !collapsed && <span className="sb-badge">{it.badge}</span>}
        </span>
      ),
    })),
  ]);

  return (
    <Sider
      collapsible
      collapsed={collapsed}
      trigger={null}
      width={240}
      theme="dark"
      style={{ height: '100vh', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}
    >
      <div className="sb-brand" style={{ justifyContent: collapsed ? 'center' : 'flex-start' }}>
        <span className="mark">
          <div /><div /><div /><div />
        </span>
        {!collapsed && <span>{env.appName}</span>}
      </div>

      <div style={{ flex: 1, overflowY: 'auto', overflowX: 'hidden' }}>
        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={[selectedKey]}
          items={menuItems}
          onClick={({ key }) => navigate(`/${key}`)}
          style={{ background: 'transparent', borderInlineEnd: 'none' }}
        />
      </div>
    </Sider>
  );
}
