import React from 'react';
import { 
  Card, 
  Row, 
  Col, 
  Statistic, 
  Table, 
  Tag, 
  Button, 
  Space, 
  Typography,
  Tabs,
  Switch,
  Divider
} from 'antd';
import { 
  UserOutlined, 
  BarChartOutlined, 
  DatabaseOutlined, 
  SafetyOutlined,
  SettingOutlined,
  CloudDownloadOutlined,
  ReloadOutlined,
  DeleteOutlined
} from '@ant-design/icons';

const { Title, Text } = Typography;
const { TabPane } = Tabs;

export const Admin: React.FC = () => {
  const systemStats = [
    {
      title: 'Total Users',
      value: 24,
      change: '+2',
      changeType: 'increase' as const,
      icon: <UserOutlined style={{ color: '#1890ff' }} />,
    },
    {
      title: 'Active Sessions',
      value: 12,
      change: '+1',
      changeType: 'increase' as const,
      icon: <BarChartOutlined style={{ color: '#52c41a' }} />,
    },
    {
      title: 'Database Size',
      value: '2.4 GB',
      change: '+0.1',
      changeType: 'increase' as const,
      icon: <DatabaseOutlined style={{ color: '#fa8c16' }} />,
    },
    {
      title: 'System Uptime',
      value: '99.9%',
      change: '0',
      changeType: 'increase' as const,
      icon: <SafetyOutlined style={{ color: '#52c41a' }} />,
    },
  ];

  const recentUsers = [
    { 
      id: '1', 
      username: 'admin', 
      email: 'admin@company.com', 
      role: 'admin', 
      lastLogin: '2024-01-15 10:30' 
    },
    { 
      id: '2', 
      username: 'director', 
      email: 'director@company.com', 
      role: 'director', 
      lastLogin: '2024-01-15 09:15' 
    },
    { 
      id: '3', 
      username: 'warehouse_manager', 
      email: 'warehouse@company.com', 
      role: 'warehouse', 
      lastLogin: '2024-01-15 08:45' 
    },
    { 
      id: '4', 
      username: 'maintenance_lead', 
      email: 'maintenance@company.com', 
      role: 'maintenance', 
      lastLogin: '2024-01-14 16:20' 
    },
  ];

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'admin': return 'red';
      case 'director': return 'purple';
      case 'logistics': return 'blue';
      case 'procurement': return 'green';
      case 'maintenance': return 'orange';
      case 'warehouse': return 'yellow';
      default: return 'default';
    }
  };

  const userColumns = [
    {
      title: 'Username',
      dataIndex: 'username',
      key: 'username',
      render: (text: string) => <Text strong>{text}</Text>,
    },
    {
      title: 'Email',
      dataIndex: 'email',
      key: 'email',
    },
    {
      title: 'Role',
      dataIndex: 'role',
      key: 'role',
      render: (role: string) => (
        <Tag color={getRoleColor(role)}>
          {role.toUpperCase()}
        </Tag>
      ),
    },
    {
      title: 'Last Login',
      dataIndex: 'lastLogin',
      key: 'lastLogin',
    },
    {
      title: 'Actions',
      key: 'actions',
      render: () => (
        <Space>
          <Button type="link" size="small">
            Edit
          </Button>
          <Button type="link" size="small" danger>
            Delete
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <Space direction="vertical" size="large" style={{ width: '100%' }}>
      <div>
        <Title level={2} style={{ color: '#1890ff', marginBottom: 8 }}>
          System Administration
        </Title>
        <Text type="secondary">
          Manage users, system settings, and monitor performance
        </Text>
      </div>

      {/* System Overview */}
      <Row gutter={[16, 16]}>
        {systemStats.map((stat, index) => (
          <Col xs={24} sm={12} lg={6} key={index}>
            <Card>
              <Statistic
                title={stat.title}
                value={stat.value}
                prefix={stat.icon}
                suffix={
                  <Text type={stat.changeType === 'increase' ? 'success' : 'secondary'}>
                    {stat.change}
                  </Text>
                }
              />
            </Card>
          </Col>
        ))}
      </Row>

      {/* Admin Tabs */}
      <Card>
        <Tabs defaultActiveKey="users">
          <TabPane tab="User Management" key="users">
            <Space direction="vertical" size="middle" style={{ width: '100%' }}>
              <Row justify="space-between" align="middle">
                <Col>
                  <Title level={4}>User Management</Title>
                </Col>
                <Col>
                  <Button type="primary" icon={<UserOutlined />}>
                    Add User
                  </Button>
                </Col>
              </Row>
              
              <Table
                columns={userColumns}
                dataSource={recentUsers}
                rowKey="id"
                pagination={{ pageSize: 10 }}
              />
            </Space>
          </TabPane>

          <TabPane tab="System Settings" key="settings">
            <Space direction="vertical" size="large" style={{ width: '100%' }}>
              <Title level={4}>System Settings</Title>
              
              <Row gutter={[24, 24]}>
                <Col xs={24} lg={12}>
                  <Card title="Application Settings" size="small">
                    <Space direction="vertical" style={{ width: '100%' }}>
                      <Row justify="space-between" align="middle">
                        <Col>
                          <Text>Maintenance Mode</Text>
                        </Col>
                        <Col>
                          <Switch />
                        </Col>
                      </Row>
                      <Divider style={{ margin: '12px 0' }} />
                      <Row justify="space-between" align="middle">
                        <Col>
                          <Text>Debug Mode</Text>
                        </Col>
                        <Col>
                          <Switch />
                        </Col>
                      </Row>
                      <Divider style={{ margin: '12px 0' }} />
                      <Row justify="space-between" align="middle">
                        <Col>
                          <Text>Email Notifications</Text>
                        </Col>
                        <Col>
                          <Button type="link" icon={<SettingOutlined />}>
                            Configure
                          </Button>
                        </Col>
                      </Row>
                    </Space>
                  </Card>
                </Col>

                <Col xs={24} lg={12}>
                  <Card title="Security Settings" size="small">
                    <Space direction="vertical" style={{ width: '100%' }}>
                      <Row justify="space-between" align="middle">
                        <Col>
                          <Text>Password Policy</Text>
                        </Col>
                        <Col>
                          <Button type="link" icon={<SettingOutlined />}>
                            Configure
                          </Button>
                        </Col>
                      </Row>
                      <Divider style={{ margin: '12px 0' }} />
                      <Row justify="space-between" align="middle">
                        <Col>
                          <Text>Session Timeout</Text>
                        </Col>
                        <Col>
                          <Button type="link" icon={<SettingOutlined />}>
                            Configure
                          </Button>
                        </Col>
                      </Row>
                      <Divider style={{ margin: '12px 0' }} />
                      <Row justify="space-between" align="middle">
                        <Col>
                          <Text>Two-Factor Auth</Text>
                        </Col>
                        <Col>
                          <Button type="link" icon={<SettingOutlined />}>
                            Configure
                          </Button>
                        </Col>
                      </Row>
                    </Space>
                  </Card>
                </Col>
              </Row>
            </Space>
          </TabPane>

          <TabPane tab="Database" key="database">
            <Space direction="vertical" size="large" style={{ width: '100%' }}>
              <Title level={4}>Database Management</Title>
              
              <Row gutter={[16, 16]}>
                <Col xs={24} sm={8}>
                  <Card 
                    hoverable
                    style={{ textAlign: 'center' }}
                    actions={[
                      <Button type="primary" icon={<CloudDownloadOutlined />}>
                        Backup Now
                      </Button>
                    ]}
                  >
                    <DatabaseOutlined style={{ fontSize: '48px', color: '#1890ff', marginBottom: '16px' }} />
                    <Title level={4}>Backup Database</Title>
                    <Text type="secondary">Create a full backup</Text>
                  </Card>
                </Col>

                <Col xs={24} sm={8}>
                  <Card 
                    hoverable
                    style={{ textAlign: 'center' }}
                    actions={[
                      <Button type="default" icon={<ReloadOutlined />}>
                        Optimize
                      </Button>
                    ]}
                  >
                    <BarChartOutlined style={{ fontSize: '48px', color: '#52c41a', marginBottom: '16px' }} />
                    <Title level={4}>Optimize Database</Title>
                    <Text type="secondary">Improve performance</Text>
                  </Card>
                </Col>

                <Col xs={24} sm={8}>
                  <Card 
                    hoverable
                    style={{ textAlign: 'center' }}
                    actions={[
                      <Button type="primary" danger icon={<DeleteOutlined />}>
                        Reset
                      </Button>
                    ]}
                  >
                    <SafetyOutlined style={{ fontSize: '48px', color: '#ff4d4f', marginBottom: '16px' }} />
                    <Title level={4}>Reset Database</Title>
                    <Text type="secondary">Dangerous operation</Text>
                  </Card>
                </Col>
              </Row>
            </Space>
          </TabPane>

          <TabPane tab="Logs" key="logs">
            <Space direction="vertical" size="large" style={{ width: '100%' }}>
              <Title level={4}>System Logs</Title>
              
              <Card>
                <div style={{ 
                  background: '#f5f5f5', 
                  padding: '16px', 
                  borderRadius: '6px',
                  fontFamily: 'monospace',
                  fontSize: '12px',
                  maxHeight: '400px',
                  overflow: 'auto'
                }}>
                  <div>[2024-01-15 10:30:15] INFO: User admin logged in</div>
                  <div>[2024-01-15 10:25:42] INFO: Database backup completed successfully</div>
                  <div>[2024-01-15 10:20:18] WARN: Low disk space on server</div>
                  <div>[2024-01-15 10:15:33] INFO: New purchase order created: PO-2024-001</div>
                  <div>[2024-01-15 10:10:07] ERROR: Failed to connect to external API</div>
                  <div>[2024-01-15 10:05:21] INFO: System maintenance completed</div>
                </div>
              </Card>
            </Space>
          </TabPane>
        </Tabs>
      </Card>
    </Space>
  );
};
