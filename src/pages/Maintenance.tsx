import React from 'react';
import { Card, Row, Col, Statistic, Button, Space, Typography, List, Tag } from 'antd';
import { 
  ToolOutlined, 
  ShopOutlined, 
  FileTextOutlined, 
  BuildOutlined,
  CheckCircleOutlined
} from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';

const { Title, Text } = Typography;

export const Maintenance: React.FC = () => {
  const navigate = useNavigate();

  const maintenanceStats = [
    {
      title: 'Active Work Orders',
      value: 12,
      icon: <FileTextOutlined style={{ color: '#1890ff' }} />,
      change: '+2',
      changeType: 'increase' as const,
    },
    {
      title: 'Completed This Month',
      value: 28,
      icon: <CheckCircleOutlined style={{ color: '#52c41a' }} />,
      change: '+5',
      changeType: 'increase' as const,
    },
    {
      title: 'Pending Parts',
      value: 8,
      icon: <BuildOutlined style={{ color: '#fa8c16' }} />,
      change: '-2',
      changeType: 'decrease' as const,
    },
    {
      title: 'Critical Issues',
      value: 2,
      icon: <BuildOutlined style={{ color: '#ff4d4f' }} />,
      change: '0',
      changeType: 'increase' as const,
    },
  ];

  const recentActivities = [
    {
      title: 'Work Order #WO-2024-001 completed',
      time: '2 hours ago',
      status: 'completed',
    },
    {
      title: 'Parts requested for Machine #M-003',
      time: '4 hours ago',
      status: 'pending',
    },
    {
      title: 'Preventive maintenance scheduled',
      time: '1 day ago',
      status: 'scheduled',
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'success';
      case 'pending': return 'processing';
      case 'scheduled': return 'default';
      default: return 'default';
    }
  };

  return (
    <Space direction="vertical" size="large" style={{ width: '100%' }}>
      <div>
        <Title level={2} style={{ color: '#1890ff', marginBottom: 8 }}>
          Maintenance Department
        </Title>
        <Text type="secondary">
          Equipment maintenance and warehouse access
        </Text>
      </div>

      {/* Quick Stats */}
      <Row gutter={[16, 16]}>
        {maintenanceStats.map((stat, index) => (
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

      {/* Quick Actions */}
      <Card title="Quick Actions">
        <Space wrap>
          <Button
            type="default"
            icon={<ShopOutlined />}
            onClick={() => navigate('/warehouse')}
          >
            Access Warehouse
          </Button>
          <Button type="default" icon={<FileTextOutlined />}>
            View Work Orders
          </Button>
          <Button type="default" icon={<ToolOutlined />}>
            Create Work Order
          </Button>
          <Button type="default" icon={<BuildOutlined />}>
            Request Parts
          </Button>
        </Space>
      </Card>

      {/* Recent Activity */}
      <Card title="Recent Activity">
        <List
          dataSource={recentActivities}
          renderItem={(item) => (
            <List.Item>
              <List.Item.Meta
                title={item.title}
                description={
                  <Space>
                    <Text type="secondary">{item.time}</Text>
                    <Tag color={getStatusColor(item.status)}>
                      {item.status.toUpperCase()}
                    </Tag>
                  </Space>
                }
              />
            </List.Item>
          )}
        />
      </Card>
    </Space>
  );
};
