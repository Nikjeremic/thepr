import React, { useState } from 'react';
import { 
  Card, 
  Button, 
  Space, 
  Tag, 
  Modal, 
  Form, 
  Input, 
  Select, 
  DatePicker,
  Typography, 
  Row, 
  Col,
  Progress,
  List,
  Statistic
} from 'antd';
import { 
  PlusOutlined, 
  UserOutlined, 
  CalendarOutlined, 
  CheckCircleOutlined, 
  ClockCircleOutlined,
  TeamOutlined,
  FileTextOutlined
} from '@ant-design/icons';
import { Project, Priority, ProjectStatus, TaskStatus } from '../types';

const { Title, Text } = Typography;
const { Option } = Select;
const { TextArea } = Input;

export const Director: React.FC = () => {
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [form] = Form.useForm();
  
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [projects, setProjects] = useState<Project[]>([
    {
      _id: '1',
      title: 'Q1 Equipment Upgrade',
      description: 'Upgrade critical manufacturing equipment',
      assignedTo: ['John Doe', 'Jane Smith'],
      department: 'Maintenance',
      priority: 'high',
      status: 'in_progress',
      startDate: new Date('2024-01-01'),
      dueDate: new Date('2024-03-31'),
      progress: 65,
      tasks: [
        {
          _id: '1-1',
          title: 'Equipment Assessment',
          description: 'Evaluate current equipment condition',
          assignedTo: 'John Doe',
          status: 'completed',
          priority: 'high',
          dueDate: new Date('2024-01-15'),
          completedDate: new Date('2024-01-14'),
          estimatedHours: 40,
          actualHours: 38,
          projectId: '1',
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          _id: '1-2',
          title: 'Procurement Planning',
          description: 'Plan and order new equipment',
          assignedTo: 'Jane Smith',
          status: 'in_progress',
          priority: 'high',
          dueDate: new Date('2024-02-15'),
          estimatedHours: 60,
          projectId: '1',
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ],
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      _id: '2',
      title: 'Inventory Optimization',
      description: 'Optimize warehouse inventory management',
      assignedTo: ['Mike Johnson', 'Sarah Wilson'],
      department: 'Warehouse',
      priority: 'medium',
      status: 'planning',
      startDate: new Date('2024-02-01'),
      dueDate: new Date('2024-04-30'),
      progress: 20,
      tasks: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  ]);

  const getPriorityColor = (priority: Priority) => {
    switch (priority) {
      case 'low': return 'green';
      case 'medium': return 'blue';
      case 'high': return 'orange';
      case 'urgent': return 'red';
      default: return 'default';
    }
  };

  const getStatusColor = (status: ProjectStatus) => {
    switch (status) {
      case 'planning': return 'blue';
      case 'in_progress': return 'processing';
      case 'on_hold': return 'warning';
      case 'completed': return 'success';
      case 'cancelled': return 'error';
      default: return 'default';
    }
  };

  const getTaskStatusColor = (status: TaskStatus) => {
    switch (status) {
      case 'todo': return 'default';
      case 'in_progress': return 'processing';
      case 'review': return 'warning';
      case 'completed': return 'success';
      default: return 'default';
    }
  };

  const totalTasks = projects.reduce((sum, project) => sum + project.tasks.length, 0);
  const completedTasks = projects.reduce(
    (sum, project) => sum + project.tasks.filter(task => task.status === 'completed').length,
    0
  );
  const overdueTasks = projects.reduce(
    (sum, project) => sum + project.tasks.filter(
      task => task.status !== 'completed' && new Date(task.dueDate) < new Date()
    ).length,
    0
  );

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
            Project Management
          </Title>
          <Text type="secondary">
            Track projects, tasks, and team performance
          </Text>
        </Col>
        <Col>
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={() => setIsModalVisible(true)}
          >
            New Project
          </Button>
        </Col>
      </Row>

      {/* Summary Stats */}
      <Row gutter={[16, 16]}>
        <Col xs={24} sm={6}>
          <Card>
            <Statistic
              title="Active Projects"
              value={projects.length}
              prefix={<UserOutlined style={{ color: '#1890ff' }} />}
            />
          </Card>
        </Col>
        <Col xs={24} sm={6}>
          <Card>
            <Statistic
              title="Total Tasks"
              value={totalTasks}
              prefix={<FileTextOutlined style={{ color: '#52c41a' }} />}
            />
          </Card>
        </Col>
        <Col xs={24} sm={6}>
          <Card>
            <Statistic
              title="Completed"
              value={completedTasks}
              valueStyle={{ color: '#52c41a' }}
              prefix={<CheckCircleOutlined />}
            />
          </Card>
        </Col>
        <Col xs={24} sm={6}>
          <Card>
            <Statistic
              title="Overdue"
              value={overdueTasks}
              valueStyle={{ color: '#ff4d4f' }}
              prefix={<ClockCircleOutlined />}
            />
          </Card>
        </Col>
      </Row>

      {/* Projects List */}
      <Space direction="vertical" size="large" style={{ width: '100%' }}>
        {projects.map((project) => (
          <Card key={project._id} title={project.title}>
            <Space direction="vertical" size="middle" style={{ width: '100%' }}>
              <Row justify="space-between" align="top">
                <Col span={16}>
                  <Space direction="vertical" size="small">
                    <Text>{project.description}</Text>
                    <Space>
                      <Tag color={getPriorityColor(project.priority)}>
                        {project.priority.toUpperCase()}
                      </Tag>
                      <Tag color={getStatusColor(project.status)}>
                        {project.status.replace('_', ' ').toUpperCase()}
                      </Tag>
                    </Space>
                  </Space>
                </Col>
                <Col span={8} style={{ textAlign: 'right' }}>
                  <Space direction="vertical" size="small">
                    <Space>
                      <TeamOutlined />
                      <Text>{project.assignedTo.join(', ')}</Text>
                    </Space>
                    <Space>
                      <CalendarOutlined />
                      <Text>Due: {project.dueDate.toLocaleDateString()}</Text>
                    </Space>
                  </Space>
                </Col>
              </Row>

              <div>
                <Row justify="space-between" align="middle" style={{ marginBottom: 8 }}>
                  <Col>
                    <Text strong>Progress</Text>
                  </Col>
                  <Col>
                    <Text>{project.progress}%</Text>
                  </Col>
                </Row>
                <Progress percent={project.progress} status="active" />
              </div>

              {project.tasks.length > 0 && (
                <div>
                  <Text strong style={{ marginBottom: 8, display: 'block' }}>Tasks</Text>
                  <List
                    size="small"
                    dataSource={project.tasks}
                    renderItem={(task) => (
                      <List.Item>
                        <List.Item.Meta
                          title={
                            <Space>
                              <Text>{task.title}</Text>
                              <Tag color={getTaskStatusColor(task.status)}>
                                {task.status.replace('_', ' ').toUpperCase()}
                              </Tag>
                              <Tag color={getPriorityColor(task.priority)}>
                                {task.priority.toUpperCase()}
                              </Tag>
                            </Space>
                          }
                          description={
                            <Space>
                              <Text type="secondary">{task.assignedTo}</Text>
                              <Text type="secondary">•</Text>
                              <Text type="secondary">{task.estimatedHours}h estimated</Text>
                            </Space>
                          }
                        />
                      </List.Item>
                    )}
                  />
                </div>
              )}
            </Space>
          </Card>
        ))}
      </Space>

      {/* New Project Modal */}
      <Modal
        title="Create New Project"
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
          <Form.Item
            name="title"
            label="Project Title"
            rules={[{ required: true, message: 'Please input project title!' }]}
          >
            <Input placeholder="Enter project title" />
          </Form.Item>
          
          <Form.Item
            name="description"
            label="Description"
          >
            <TextArea placeholder="Project description" />
          </Form.Item>
          
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="department"
                label="Department"
                rules={[{ required: true, message: 'Please select department!' }]}
              >
                <Select placeholder="Select department">
                  <Option value="maintenance">Maintenance</Option>
                  <Option value="warehouse">Warehouse</Option>
                  <Option value="logistics">Logistics</Option>
                  <Option value="procurement">Procurement</Option>
                </Select>
              </Form.Item>
            </Col>
            
            <Col span={12}>
              <Form.Item
                name="priority"
                label="Priority"
                rules={[{ required: true, message: 'Please select priority!' }]}
              >
                <Select placeholder="Select priority">
                  <Option value="low">Low</Option>
                  <Option value="medium">Medium</Option>
                  <Option value="high">High</Option>
                  <Option value="urgent">Urgent</Option>
                </Select>
              </Form.Item>
            </Col>
          </Row>
          
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="startDate"
                label="Start Date"
                rules={[{ required: true, message: 'Please select start date!' }]}
              >
                <DatePicker style={{ width: '100%' }} />
              </Form.Item>
            </Col>
            
            <Col span={12}>
              <Form.Item
                name="dueDate"
                label="Due Date"
                rules={[{ required: true, message: 'Please select due date!' }]}
              >
                <DatePicker style={{ width: '100%' }} />
              </Form.Item>
            </Col>
          </Row>
        </Form>
      </Modal>
    </Space>
  );
};
