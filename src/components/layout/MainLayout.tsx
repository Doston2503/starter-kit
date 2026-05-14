import { useState, type PropsWithChildren } from 'react';
import { Layout } from 'antd';
import Sidebar from './Sidebar';
import Header from './Header';

const { Content } = Layout;

export default function MainLayout({ children }: PropsWithChildren) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <Layout style={{ height: '100vh', overflow: 'hidden' }}>
      <Sidebar collapsed={collapsed} />
      <Layout style={{ height: '100vh', overflow: 'hidden' }}>
        <Header collapsed={collapsed} onToggle={() => setCollapsed((v) => !v)} />
        <Content style={{ flex: 1, overflow: 'auto', padding: 24 }}>{children}</Content>
      </Layout>
    </Layout>
  );
}
