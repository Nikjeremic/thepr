import React from 'react';
import { Card, Empty, Typography, Space } from 'antd';
import { TruckOutlined } from '@ant-design/icons';

const { Title, Text } = Typography;

export const Logistics: React.FC = () => {
  return (
    <Space direction="vertical" size="large" style={{ width: '100%' }}>
      <div>
        <Title level={2} style={{ color: '#1890ff', marginBottom: 8 }}>
          Logistics Department
        </Title>
        <Text type="secondary">
          Material tracking and logistics management
        </Text>
      </div>

      <Card>
        <Empty
          image={<TruckOutlined style={{ fontSize: 64, color: '#d9d9d9' }} />}
          description={
            <Space direction="vertical" size="small">
              <Text strong style={{ fontSize: '16px' }}>Material Tracking</Text>
              <Text type="secondary">
                This section is under development. Material tracking functionality will be implemented here.
              </Text>
            </Space>
          }
        />
      </Card>
    </Space>
  );
};
