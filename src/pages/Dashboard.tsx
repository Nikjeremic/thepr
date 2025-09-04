import React from 'react';
import { Row, Col, Card, Statistic, Typography, Space, Progress } from 'antd';
import { ArrowUpOutlined, ArrowDownOutlined } from '@ant-design/icons';
import { useAuth } from '../contexts/AuthContext';

const { Title, Text } = Typography;

export const Dashboard: React.FC = () => {
  const { user } = useAuth();

  const getDashboardContent = () => {
    if (!user) return null;

    switch (user.role) {
      case 'admin':
        return (
          <Row gutter={[16, 16]}>
            <Col xs={24} sm={12} lg={6}>
              <Card>
                <Statistic
                  title="Total Users"
                  value={24}
                  prefix={<ArrowUpOutlined />}
                  valueStyle={{ color: '#3f8600' }}
                  suffix="+2 this month"
                />
              </Card>
            </Col>
            <Col xs={24} sm={12} lg={6}>
              <Card>
                <Statistic
                  title="Active Projects"
                  value={12}
                  prefix={<ArrowUpOutlined />}
                  valueStyle={{ color: '#3f8600' }}
                  suffix="+3 this week"
                />
              </Card>
            </Col>
            <Col xs={24} sm={12} lg={6}>
              <Card>
                <Statistic
                  title="Pending Orders"
                  value={8}
                  prefix={<ArrowDownOutlined />}
                  valueStyle={{ color: '#cf1322' }}
                  suffix="-2 completed today"
                />
              </Card>
            </Col>
            <Col xs={24} sm={12} lg={6}>
              <Card>
                <Statistic
                  title="Inventory Items"
                  value={156}
                  prefix={<ArrowUpOutlined />}
                  valueStyle={{ color: '#3f8600' }}
                  suffix="+5 new items"
                />
              </Card>
            </Col>
          </Row>
        );

      case 'director':
        return (
          <Row gutter={[16, 16]}>
            <Col span={24}>
              <Card title="Project Overview">
                <Row gutter={[16, 16]}>
                  <Col xs={24} sm={8}>
                    <Statistic
                      title="Active Projects"
                      value={8}
                      valueStyle={{ color: '#1890ff', fontSize: '24px' }}
                    />
                  </Col>
                  <Col xs={24} sm={8}>
                    <Statistic
                      title="Completed This Month"
                      value={12}
                      valueStyle={{ color: '#52c41a', fontSize: '24px' }}
                    />
                  </Col>
                  <Col xs={24} sm={8}>
                    <Statistic
                      title="Overdue Tasks"
                      value={3}
                      valueStyle={{ color: '#ff4d4f', fontSize: '24px' }}
                    />
                  </Col>
                </Row>
                <div style={{ marginTop: 24 }}>
                  <Text strong>Project Progress</Text>
                  <Progress percent={65} status="active" />
                </div>
              </Card>
            </Col>
          </Row>
        );

      case 'warehouse':
        return (
          <Row gutter={[16, 16]}>
            <Col span={24}>
              <Card title="Inventory Status">
                <Row gutter={[16, 16]}>
                  <Col xs={24} sm={6}>
                    <Statistic
                      title="Total Items"
                      value={156}
                      valueStyle={{ fontSize: '24px' }}
                    />
                  </Col>
                  <Col xs={24} sm={6}>
                    <Statistic
                      title="Low Stock"
                      value={12}
                      valueStyle={{ color: '#ff4d4f', fontSize: '24px' }}
                    />
                  </Col>
                  <Col xs={24} sm={6}>
                    <Statistic
                      title="Out of Stock"
                      value={3}
                      valueStyle={{ color: '#ff4d4f', fontSize: '24px' }}
                    />
                  </Col>
                  <Col xs={24} sm={6}>
                    <Statistic
                      title="Reorder Needed"
                      value={8}
                      valueStyle={{ color: '#fa8c16', fontSize: '24px' }}
                    />
                  </Col>
                </Row>
              </Card>
            </Col>
          </Row>
        );

      default:
        return (
          <Card>
            <Space direction="vertical" size="large" style={{ width: '100%', textAlign: 'center' }}>
              <Title level={3}>Welcome to {user.department} Dashboard</Title>
              <Text type="secondary">
                Use the sidebar to navigate to your department's features.
              </Text>
            </Space>
          </Card>
        );
    }
  };

  return (
    <Space direction="vertical" size="large" style={{ width: '100%' }}>
      <div>
        <Title level={2} style={{ color: '#1890ff', marginBottom: 8 }}>
          Welcome back, {user?.username}!
        </Title>
        <Text type="secondary">
          Here's what's happening in your {user?.department} department.
        </Text>
      </div>

      {getDashboardContent()}
    </Space>
  );
};
