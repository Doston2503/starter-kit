import { ConfigProvider } from 'antd';
import { useEffect, type PropsWithChildren } from 'react';
import { useThemeStore } from '@/store/themeStore';
import { darkTheme, lightTheme } from '@/config/antd-theme';

export default function ThemeProvider({ children }: PropsWithChildren) {
  const mode = useThemeStore((s) => s.mode);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', mode);
  }, [mode]);

  return <ConfigProvider theme={mode === 'dark' ? darkTheme : lightTheme}>{children}</ConfigProvider>;
}
