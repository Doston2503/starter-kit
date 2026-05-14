import { Layout, Button, Dropdown, Avatar, Tooltip } from 'antd';
import {
  PanelLeftClose,
  PanelLeftOpen,
  Sun,
  Moon,
  User,
  LogOut,
  Globe,
  Bell,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { useThemeStore } from '@/store/themeStore';
import { useLangStore, type AppLang } from '@/store/langStore';
import { useAuthStore } from '@/store/authStore';

const { Header: AntHeader } = Layout;

interface HeaderProps {
  collapsed: boolean;
  onToggle: () => void;
}

const LANGS: { code: AppLang; label: string }[] = [
  { code: 'uz', label: "O'zbekcha" },
  { code: 'ru', label: 'Русский' },
  { code: 'en', label: 'English' },
];

export default function Header({ collapsed, onToggle }: HeaderProps) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const mode = useThemeStore((s) => s.mode);
  const toggleTheme = useThemeStore((s) => s.toggle);
  const lang = useLangStore((s) => s.lang);
  const setLang = useLangStore((s) => s.setLang);
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  const userInitials = (user?.name ?? 'AU')
    .split(' ')
    .map((p) => p[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  return (
    <AntHeader
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 16,
        padding: '0 16px 0 12px',
        borderBottom: '1px solid var(--app-border)',
      }}
    >
      <Button
        type="text"
        icon={collapsed ? <PanelLeftOpen size={18} /> : <PanelLeftClose size={18} />}
        onClick={onToggle}
      />

      <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginLeft: 'auto' }}>
        <Dropdown
          menu={{
            items: LANGS.map((l) => ({
              key: l.code,
              label: `${l.label}${lang === l.code ? '  ✓' : ''}`,
              onClick: () => setLang(l.code),
            })),
          }}
          placement="bottomRight"
        >
          <Tooltip title={t('common.language')}>
            <Button type="text" icon={<Globe size={18} />} />
          </Tooltip>
        </Dropdown>

        <Tooltip title={t('common.theme')}>
          <Button
            type="text"
            icon={mode === 'light' ? <Moon size={18} /> : <Sun size={18} />}
            onClick={toggleTheme}
          />
        </Tooltip>

        <Tooltip title={t('common.notifications')}>
          <Button type="text" icon={<Bell size={18} />} style={{ position: 'relative' }}>
            <span
              style={{
                position: 'absolute',
                top: 9,
                right: 9,
                width: 7,
                height: 7,
                borderRadius: '50%',
                background: 'var(--lp-danger)',
                border: '2px solid var(--app-surface)',
              }}
            />
          </Button>
        </Tooltip>

        <span
          style={{
            width: 1,
            height: 24,
            background: 'var(--app-border)',
            margin: '0 6px',
          }}
        />

        <Dropdown
          menu={{
            items: [
              { key: 'profile', icon: <User size={14} />, label: user?.email ?? 'Profile', disabled: true },
              { type: 'divider' },
              {
                key: 'logout',
                icon: <LogOut size={14} />,
                label: t('common.logout'),
                onClick: handleLogout,
                danger: true,
              },
            ],
          }}
          placement="bottomRight"
        >
          <Avatar
            style={{
              cursor: 'pointer',
              background: 'linear-gradient(135deg, #5B5FEF, #7C6FE8)',
              fontWeight: 700,
              fontSize: 12,
            }}
          >
            {userInitials}
          </Avatar>
        </Dropdown>
      </div>
    </AntHeader>
  );
}
