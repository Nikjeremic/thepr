import React, { useState } from 'react';
import { 
  Card, 
  Table, 
  Button, 
  Space, 
  Tag, 
  Modal, 
  Form, 
  Input, 
  Select, 
  InputNumber,
  Typography, 
  Row, 
  Col,
  Alert,
  Statistic
} from 'antd';
import { PlusOutlined, ExclamationCircleOutlined, CheckCircleOutlined } from '@ant-design/icons';
import { Product, ProductCategory } from '../types';

const { Title, Text } = Typography;
const { Option } = Select;

export const Warehouse: React.FC = () => {
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [form] = Form.useForm();
  
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [products, setProducts] = useState<Product[]>([
    {
      _id: '1',
      name: 'M6 Screws',
      description: 'Stainless steel M6 screws',
      sku: 'SCREW-M6-001',
      category: 'fast_moving',
      currentStock: 50,
      minStock: 100,
      maxStock: 500,
      reorderPoint: 150,
      unit: 'pieces',
      cost: 0.15,
      supplier: 'Hardware Supply Co.',
      location: 'A1-B2',
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      _id: '2',
      name: 'Hydraulic Pump',
      description: 'High-pressure hydraulic pump for Machine #M-003',
      sku: 'PUMP-HYD-003',
      category: 'critical',
      currentStock: 1,
      minStock: 2,
      maxStock: 5,
      reorderPoint: 2,
      unit: 'pieces',
      cost: 2500.00,
      supplier: 'Hydraulic Systems Inc.',
      location: 'C3-D4',
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      _id: '3',
      name: 'Safety Gloves',
      description: 'Industrial safety gloves',
      sku: 'GLOVES-SAF-001',
      category: 'medium_moving',
      currentStock: 25,
      minStock: 30,
      maxStock: 100,
      reorderPoint: 40,
      unit: 'pairs',
      cost: 12.50,
      supplier: 'Safety First Ltd.',
      location: 'B2-C3',
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  ]);

  const getStockStatus = (product: Product) => {
    if (product.currentStock <= product.reorderPoint) {
      return { color: 'error', text: 'Reorder Now', icon: <ExclamationCircleOutlined /> };
    } else if (product.currentStock <= product.minStock) {
      return { color: 'warning', text: 'Low Stock', icon: <ExclamationCircleOutlined /> };
    } else {
      return { color: 'success', text: 'In Stock', icon: <CheckCircleOutlined /> };
    }
  };

  const getCategoryColor = (category: ProductCategory) => {
    switch (category) {
      case 'fast_moving': return 'blue';
      case 'medium_moving': return 'yellow';
      case 'slow_moving': return 'purple';
      case 'critical': return 'red';
      default: return 'default';
    }
  };

  const getReorderQuantity = (product: Product) => {
    return product.maxStock - product.currentStock;
  };

  const lowStockProducts = products.filter(p => p.currentStock <= p.reorderPoint);
  const totalValue = products.reduce((sum, p) => sum + (p.currentStock * p.cost), 0);

  const columns = [
    {
      title: 'Product',
      key: 'product',
      render: (record: Product) => (
        <Space direction="vertical" size={0}>
          <Text strong>{record.name}</Text>
          <Text type="secondary" style={{ fontSize: '12px' }}>{record.description}</Text>
        </Space>
      ),
    },
    {
      title: 'SKU',
      dataIndex: 'sku',
      key: 'sku',
      render: (text: string) => <Text code>{text}</Text>,
    },
    {
      title: 'Category',
      dataIndex: 'category',
      key: 'category',
      render: (category: ProductCategory) => (
        <Tag color={getCategoryColor(category)}>
          {category.replace('_', ' ').toUpperCase()}
        </Tag>
      ),
    },
    {
      title: 'Current Stock',
      dataIndex: 'currentStock',
      key: 'currentStock',
      render: (stock: number, record: Product) => (
        <Text strong>{stock} {record.unit}</Text>
      ),
    },
    {
      title: 'Min Stock',
      dataIndex: 'minStock',
      key: 'minStock',
      render: (min: number, record: Product) => `${min} ${record.unit}`,
    },
    {
      title: 'Reorder Point',
      dataIndex: 'reorderPoint',
      key: 'reorderPoint',
      render: (point: number, record: Product) => `${point} ${record.unit}`,
    },
    {
      title: 'Status',
      key: 'status',
      render: (record: Product) => {
        const status = getStockStatus(record);
        return (
          <Tag color={status.color} icon={status.icon}>
            {status.text}
          </Tag>
        );
      },
    },
    {
      title: 'Reorder Qty',
      key: 'reorderQty',
      render: (record: Product) => {
        if (record.currentStock <= record.reorderPoint) {
          const qty = getReorderQuantity(record);
          return <Text type="danger" strong>{qty} {record.unit}</Text>;
        }
        return '-';
      },
    },
    {
      title: 'Location',
      dataIndex: 'location',
      key: 'location',
      render: (location: string) => <Text code>{location}</Text>,
    },
    {
      title: 'Actions',
      key: 'actions',
      render: () => (
        <Button type="link" size="small">
          Adjust
        </Button>
      ),
    },
  ];

  const handleModalOk = () => {
    form.validateFields().then((values) => {
      console.log('Form values:', values);
      setIsModalVisible(false);
      form.resetFields();
    });
  };

  return (
    <Space direction="vertical" size="large" style={{ width: '100%' }}>
      <Row justify="space-between" align="middle">
        <Col>
          <Title level={2} style={{ color: '#1890ff', marginBottom: 8 }}>
            Warehouse Management
          </Title>
          <Text type="secondary">
            Inventory tracking and stock management
          </Text>
        </Col>
        <Col>
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={() => setIsModalVisible(true)}
          >
            Add Product
          </Button>
        </Col>
      </Row>

      {/* Summary Stats */}
      <Row gutter={[16, 16]}>
        <Col xs={24} sm={8}>
          <Card>
            <Statistic
              title="Total Products"
              value={products.length}
            />
          </Card>
        </Col>
        <Col xs={24} sm={8}>
          <Card>
            <Statistic
              title="Low Stock Items"
              value={lowStockProducts.length}
              valueStyle={{ color: '#ff4d4f' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={8}>
          <Card>
            <Statistic
              title="Total Value"
              value={totalValue}
              prefix="$"
              precision={2}
            />
          </Card>
        </Col>
      </Row>

      {/* Low Stock Alert */}
      {lowStockProducts.length > 0 && (
        <Alert
          message={`${lowStockProducts.length} items need immediate reordering!`}
          type="warning"
          showIcon
        />
      )}

      {/* Inventory Table */}
      <Card title="Inventory Status">
        <Table
          columns={columns}
          dataSource={products}
          rowKey="_id"
          pagination={{ pageSize: 10 }}
        />
      </Card>

      {/* Add Product Modal */}
      <Modal
        title="Add New Product"
        open={isModalVisible}
        onOk={handleModalOk}
        onCancel={() => {
          setIsModalVisible(false);
          form.resetFields();
        }}
        width={600}
      >
        <Form
          form={form}
          layout="vertical"
        >
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="name"
                label="Product Name"
                rules={[{ required: true, message: 'Please input product name!' }]}
              >
                <Input placeholder="Enter product name" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="sku"
                label="SKU"
                rules={[{ required: true, message: 'Please input SKU!' }]}
              >
                <Input placeholder="Product SKU" />
              </Form.Item>
            </Col>
          </Row>

          <Form.Item
            name="description"
            label="Description"
          >
            <Input.TextArea placeholder="Product description" />
          </Form.Item>

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="category"
                label="Category"
                rules={[{ required: true, message: 'Please select category!' }]}
              >
                <Select placeholder="Select category">
                  <Option value="fast_moving">Fast Moving</Option>
                  <Option value="medium_moving">Medium Moving</Option>
                  <Option value="slow_moving">Slow Moving</Option>
                  <Option value="critical">Critical</Option>
                </Select>
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="unit"
                label="Unit"
                rules={[{ required: true, message: 'Please input unit!' }]}
              >
                <Input placeholder="pieces, kg, liters, etc." />
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={16}>
            <Col span={8}>
              <Form.Item
                name="currentStock"
                label="Current Stock"
                rules={[{ required: true, message: 'Please input current stock!' }]}
              >
                <InputNumber min={0} style={{ width: '100%' }} />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item
                name="minStock"
                label="Min Stock"
                rules={[{ required: true, message: 'Please input min stock!' }]}
              >
                <InputNumber min={0} style={{ width: '100%' }} />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item
                name="reorderPoint"
                label="Reorder Point"
                rules={[{ required: true, message: 'Please input reorder point!' }]}
              >
                <InputNumber min={0} style={{ width: '100%' }} />
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="cost"
                label="Cost per Unit"
                rules={[{ required: true, message: 'Please input cost!' }]}
              >
                <InputNumber min={0} precision={2} style={{ width: '100%' }} />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="location"
                label="Location"
              >
                <Input placeholder="Warehouse location" />
              </Form.Item>
            </Col>
          </Row>
        </Form>
      </Modal>
    </Space>
  );
};
