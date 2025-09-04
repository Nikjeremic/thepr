import React from 'react';
import { Layout as AntLayout, Menu, Avatar, Dropdown, Space, Typography } from 'antd';
import { UserOutlined, LogoutOutlined } from '@ant-design/icons';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate, useLocation } from 'react-router-dom';

const { Header, Sider, Content } = AntLayout;
const { Text } = Typography;

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const getMenuItems = (role: string) => {
    const baseItems = [
      { key: '/dashboard', label: 'Dashboard', icon: '📊' },
    ];

    switch (role) {
      case 'admin':
        return [
          ...baseItems,
          { key: '/logistics', label: 'Logistics', icon: '🚛' },
          { key: '/procurement', label: 'Procurement', icon: '🛒' },
          { key: '/maintenance', label: 'Maintenance', icon: '🔧' },
          { key: '/warehouse', label: 'Warehouse', icon: '🏪' },
          { key: '/director', label: 'Director', icon: '👔' },
          { key: '/admin', label: 'Admin', icon: '⚙️' },
        ];
      case 'director':
        return [
          ...baseItems,
          { key: '/director', label: 'Director', icon: '👔' },
        ];
      case 'logistics':
        return [
          ...baseItems,
          { key: '/logistics', label: 'Logistics', icon: '🚛' },
        ];
      case 'procurement':
        return [
          ...baseItems,
          { key: '/procurement', label: 'Procurement', icon: '🛒' },
        ];
      case 'maintenance':
        return [
          ...baseItems,
          { key: '/maintenance', label: 'Maintenance', icon: '🔧' },
          { key: '/warehouse', label: 'Warehouse', icon: '🏪' },
        ];
      case 'warehouse':
        return [
          ...baseItems,
          { key: '/warehouse', label: 'Warehouse', icon: '🏪' },
        ];
      default:
        return baseItems;
    }
  };

  const menuItems = user ? getMenuItems(user.role) : [];

  const userMenuItems = [
    {
      key: 'logout',
      label: 'Logout',
      icon: <LogoutOutlined />,
      onClick: logout,
    },
  ];

  return (
    <AntLayout style={{ minHeight: '100vh' }}>
      <Sider
        width={250}
        style={{
          background: '#fff',
          boxShadow: '2px 0 8px 0 rgba(29,35,41,.05)',
        }}
      >
        <div style={{ 
          padding: '16px', 
          borderBottom: '1px solid #f0f0f0',
          textAlign: 'center' 
        }}>
          <Text strong style={{ fontSize: '18px', color: '#1890ff' }}>
            ERP System
          </Text>
        </div>
        <Menu
          mode="inline"
          selectedKeys={[location.pathname]}
          items={menuItems.map(item => ({
            key: item.key,
            label: item.label,
            icon: <span style={{ fontSize: '16px' }}>{item.icon}</span>,
            onClick: () => navigate(item.key),
          }))}
          style={{ border: 'none' }}
        />
      </Sider>
      
      <AntLayout>
        <Header style={{ 
          background: '#fff', 
          padding: '0 24px',
          boxShadow: '0 2px 8px 0 rgba(29,35,41,.05)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <Text strong style={{ fontSize: '20px' }}>
            {user?.department} Department
          </Text>
          <Dropdown
            menu={{ items: userMenuItems }}
            placement="bottomRight"
            arrow
          >
            <Space style={{ cursor: 'pointer' }}>
              <Avatar icon={<UserOutlined />} />
              <Text>{user?.username}</Text>
            </Space>
          </Dropdown>
        </Header>
        
        <Content style={{ 
          margin: '24px',
          padding: '24px',
          background: '#fff',
          borderRadius: '8px',
          minHeight: 'calc(100vh - 112px)'
        }}>
          {children}
        </Content>
      </AntLayout>
    </AntLayout>
  );
};
