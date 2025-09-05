import React from 'react'
import { Card, Row, Col, Statistic, Progress, Table, Tag } from 'antd'
import {
  UserOutlined,
  ShoppingCartOutlined,
  DollarOutlined,
  EyeOutlined,
} from '@ant-design/icons'
import './index.less'

const Dashboard: React.FC = () => {
  // 统计数据
  const statistics = [
    {
      title: '总用户数',
      value: 1128,
      icon: <UserOutlined />,
      color: '#1890ff',
      trend: '+12%',
    },
    {
      title: '订单数量',
      value: 234,
      icon: <ShoppingCartOutlined />,
      color: '#52c41a',
      trend: '+8%',
    },
    {
      title: '总收入',
      value: 45678,
      icon: <DollarOutlined />,
      color: '#faad14',
      trend: '+15%',
      prefix: '¥',
    },
    {
      title: '访问量',
      value: 9876,
      icon: <EyeOutlined />,
      color: '#f5222d',
      trend: '+5%',
    },
  ]

  // 最近订单数据
  const orderColumns = [
    {
      title: '订单号',
      dataIndex: 'orderNo',
      key: 'orderNo',
    },
    {
      title: '客户',
      dataIndex: 'customer',
      key: 'customer',
    },
    {
      title: '金额',
      dataIndex: 'amount',
      key: 'amount',
      render: (value: number) => `¥${value.toLocaleString()}`,
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => {
        const statusMap: Record<string, { color: string; text: string }> = {
          pending: { color: 'orange', text: '待处理' },
          processing: { color: 'blue', text: '处理中' },
          completed: { color: 'green', text: '已完成' },
          cancelled: { color: 'red', text: '已取消' },
        }
        const config = statusMap[status] || { color: 'default', text: status }
        return <Tag color={config.color}>{config.text}</Tag>
      },
    },
  ]

  const orderData = [
    {
      key: '1',
      orderNo: 'ORD-2024-001',
      customer: '张三',
      amount: 1299,
      status: 'completed',
    },
    {
      key: '2',
      orderNo: 'ORD-2024-002',
      customer: '李四',
      amount: 899,
      status: 'processing',
    },
    {
      key: '3',
      orderNo: 'ORD-2024-003',
      customer: '王五',
      amount: 599,
      status: 'pending',
    },
    {
      key: '4',
      orderNo: 'ORD-2024-004',
      customer: '赵六',
      amount: 1999,
      status: 'completed',
    },
  ]

  return (
    <div className="dashboard">
      <h1 className="dashboard-title">仪表盘</h1>
      
      {/* 统计卡片 */}
      <Row gutter={[16, 16]} className="dashboard-stats">
        {statistics.map((stat, index) => (
          <Col xs={24} sm={12} lg={6} key={index}>
            <Card className="stat-card">
              <div className="stat-content">
                <div className="stat-icon" style={{ color: stat.color }}>
                  {stat.icon}
                </div>
                <div className="stat-info">
                  <Statistic
                    title={stat.title}
                    value={stat.value}
                    prefix={stat.prefix}
                    valueStyle={{ color: stat.color }}
                  />
                  <div className="stat-trend" style={{ color: stat.color }}>
                    {stat.trend}
                  </div>
                </div>
              </div>
            </Card>
          </Col>
        ))}
      </Row>

      <Row gutter={[16, 16]} className="dashboard-content">
        {/* 销售进度 */}
        <Col xs={24} lg={12}>
          <Card title="销售进度" className="dashboard-card">
            <div className="progress-item">
              <div className="progress-label">本月目标</div>
              <Progress percent={75} strokeColor="#1890ff" />
            </div>
            <div className="progress-item">
              <div className="progress-label">季度目标</div>
              <Progress percent={60} strokeColor="#52c41a" />
            </div>
            <div className="progress-item">
              <div className="progress-label">年度目标</div>
              <Progress percent={45} strokeColor="#faad14" />
            </div>
          </Card>
        </Col>

        {/* 最近订单 */}
        <Col xs={24} lg={12}>
          <Card title="最近订单" className="dashboard-card">
            <Table
              columns={orderColumns}
              dataSource={orderData}
              pagination={false}
              size="small"
            />
          </Card>
        </Col>
      </Row>
    </div>
  )
}

export default Dashboard
