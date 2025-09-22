import React, { useEffect, useState, createContext } from 'react';
import { Layout, Menu, Typography, Breadcrumb } from 'antd';
import Link from 'next/link';
import { useRouter } from 'next/router';

const { Header, Content, Footer, Sider } = Layout;


export const StudentsContext = createContext();

const AppLayout = ({ children }) => {
  const [students, setStudents] = useState([]);
  const [collapsed, setCollapsed] = useState(false);
  const router = useRouter();


  useEffect(() => {
    try {
      const raw = localStorage.getItem('students');
      if (raw) setStudents(JSON.parse(raw));
    } catch (e) {
      console.error(e);
    }
  }, []);

  // Save students to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('students', JSON.stringify(students));
    } catch (e) {
      console.error(e);
    }
  }, [students]);

  const addStudent = (student) => {
    setStudents((prev) => [...prev, student]);
  };

  const selectedKey = router.pathname === '/' ? '/' : router.pathname;

  const breadcrumbMap = {
    '/': ['Home', 'Dashboard'],
    '/students': ['Home', 'Student List'],
    '/register': ['Home', 'Register'],
  };

  const crumbs = breadcrumbMap[router.pathname] || ['Home'];

  return (
    <StudentsContext.Provider value={{ students, addStudent }}>
      <Layout style={{ minHeight: '100vh' }}>
        <Sider collapsible collapsed={collapsed} onCollapse={setCollapsed}>
          <div
            style={{
              height: 64,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
            }}
          >
            <Typography.Title level={4} style={{ color: 'white', margin: 0 }}>
              simple student register
            </Typography.Title>
          </div>
          <Menu theme="dark" mode="inline" selectedKeys={[selectedKey]}>
            <Menu.Item key="/">
              <Link href="/">Dashboard</Link>
            </Menu.Item>
            <Menu.Item key="/students">
              <Link href="/students">Student List</Link>
            </Menu.Item>
            <Menu.Item key="/register">
              <Link href="/register">Registration</Link>
            </Menu.Item>
          </Menu>
        </Sider>
        <Layout>
          <Header
            style={{
              padding: '0 20px',
              background: '#fff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <Typography.Title level={4} style={{ margin: 0 }}>
              Student Management Dashboard
            </Typography.Title>
          </Header>
          <Content style={{ margin: '16px' }}>
            <Breadcrumb style={{ margin: '8px 0' }}>
              {crumbs.map((c, i) => (
                <Breadcrumb.Item key={i}>{c}</Breadcrumb.Item>
              ))}
            </Breadcrumb>
            <div style={{ padding: 24, minHeight: 360, background: '#fff' }}>
              {children}
            </div>
          </Content>
          <Footer style={{ textAlign: 'center' }}>
            © {new Date().getFullYear()}Student Dashboard
          </Footer>
        </Layout>
      </Layout>
    </StudentsContext.Provider>
  );
};

export default AppLayout;
