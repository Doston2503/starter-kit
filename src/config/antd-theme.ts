import { theme, type ThemeConfig } from 'antd';

const fontFamily = `'Inter Variable', 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif`;

const sharedTokens = {
  fontFamily,
  fontSize: 14,
  borderRadius: 10,
  borderRadiusLG: 14,
  borderRadiusSM: 8,
  colorPrimary: '#5B5FEF',
  colorInfo: '#3D8BD8',
  colorSuccess: '#1F9D6B',
  colorWarning: '#D98A1C',
  colorError: '#D84040',
  wireframe: false,
};

export const lightTheme: ThemeConfig = {
  algorithm: theme.defaultAlgorithm,
  token: {
    ...sharedTokens,
    colorBgLayout: '#F7F8FC',
    colorBgContainer: '#FFFFFF',
    colorBorder: '#E0E3EE',
    colorBorderSecondary: '#EFF1F7',
    colorText: '#0E1020',
    colorTextSecondary: '#2F334A',
    colorTextTertiary: '#6C7088',
    colorTextQuaternary: '#9196AE',
    boxShadow: '0 2px 6px rgba(14, 16, 32, 0.06)',
    boxShadowSecondary: '0 6px 18px rgba(14, 16, 32, 0.08)',
  },
  components: {
    Layout: {
      headerBg: '#FFFFFF',
      headerHeight: 60,
      headerPadding: '0 24px',
      siderBg: '#0F1024',
      bodyBg: '#F7F8FC',
    },
    Menu: {
      darkItemBg: '#0F1024',
      darkSubMenuItemBg: '#0B0D1F',
      darkItemColor: 'rgba(232,233,244,0.78)',
      darkItemHoverBg: 'rgba(255,255,255,0.06)',
      darkItemSelectedBg: '#5B5FEF',
      darkItemSelectedColor: '#FFFFFF',
      itemBorderRadius: 10,
      itemHeight: 38,
      itemPaddingInline: 12,
    },
    Button: {
      primaryShadow: '0 10px 30px rgba(91, 95, 239, 0.22)',
      controlHeight: 36,
      controlHeightSM: 30,
      controlHeightLG: 40,
      fontWeight: 600,
    },
    Input: {
      controlHeight: 36,
      paddingInline: 12,
    },
    Card: {
      borderRadiusLG: 14,
    },
    Table: {
      headerBg: '#F7F8FC',
      headerColor: '#6C7088',
      headerBorderRadius: 10,
      rowHoverBg: '#F7F8FC',
      cellPaddingBlock: 12,
      cellPaddingInline: 16,
    },
    Modal: {
      borderRadiusLG: 14,
    },
    Statistic: {
      titleFontSize: 12,
      contentFontSize: 28,
    },
    Tag: {
      borderRadiusSM: 6,
    },
  },
};

export const darkTheme: ThemeConfig = {
  algorithm: theme.darkAlgorithm,
  token: {
    ...sharedTokens,
    colorBgLayout: '#0B0D1A',
    colorBgContainer: '#141729',
    colorBorder: '#262A44',
    colorBorderSecondary: '#1F2238',
    colorText: '#EEF0FB',
    colorTextSecondary: '#C9CCE2',
    colorTextTertiary: '#8A8FA9',
    colorTextQuaternary: '#5E6280',
  },
  components: {
    Layout: {
      headerBg: '#141729',
      headerHeight: 60,
      headerPadding: '0 24px',
      siderBg: '#07091A',
      bodyBg: '#0B0D1A',
    },
    Menu: {
      darkItemBg: '#07091A',
      darkSubMenuItemBg: '#040514',
      darkItemColor: 'rgba(232,233,244,0.78)',
      darkItemHoverBg: 'rgba(255,255,255,0.05)',
      darkItemSelectedBg: '#5B5FEF',
      darkItemSelectedColor: '#FFFFFF',
      itemBorderRadius: 10,
      itemHeight: 38,
    },
    Button: {
      primaryShadow: '0 10px 30px rgba(91, 95, 239, 0.32)',
      controlHeight: 36,
      fontWeight: 600,
    },
    Card: {
      borderRadiusLG: 14,
    },
    Table: {
      headerBg: '#11132A',
      headerColor: '#8A8FA9',
      rowHoverBg: '#1A1D34',
    },
  },
};
