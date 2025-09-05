import React from 'react'
import { Form, Input, Button, Card, Switch, Select, message, Space } from 'antd'
import { useNavigate, useParams } from 'react-router-dom'

const MenuForm: React.FC = () => {
  const [form] = Form.useForm()
  const navigate = useNavigate()
  const { id } = useParams()
  const isEdit = !!id

  const handleSubmit = async (values: any) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 1000))
      message.success(isEdit ? '更新成功' : '创建成功')
      navigate('/menu/list')
    } catch (error) {
      message.error(isEdit ? '更新失败' : '创建失败')
    }
  }

  return (
    <Card title={isEdit ? '编辑菜单' : '添加菜单'}>
      <Form
        form={form}
        layout="vertical"
        onFinish={handleSubmit}
        initialValues={{
          status: 1,
          sort: 0,
        }}
      >
        <Form.Item
          name="title"
          label="菜单名称"
          rules={[{ required: true, message: '请输入菜单名称' }]}
        >
          <Input placeholder="请输入菜单名称" />
        </Form.Item>

        <Form.Item
          name="path"
          label="路径"
          rules={[{ required: true, message: '请输入路径' }]}
        >
          <Input placeholder="请输入路径" />
        </Form.Item>

        <Form.Item
          name="icon"
          label="图标"
        >
          <Select placeholder="请选择图标">
            <Select.Option value="DashboardOutlined">仪表盘</Select.Option>
            <Select.Option value="UserOutlined">用户</Select.Option>
            <Select.Option value="TeamOutlined">团队</Select.Option>
            <Select.Option value="MenuOutlined">菜单</Select.Option>
            <Select.Option value="SafetyOutlined">安全</Select.Option>
          </Select>
        </Form.Item>

        <Form.Item
          name="sort"
          label="排序"
          rules={[{ required: true, message: '请输入排序' }]}
        >
          <Input type="number" placeholder="请输入排序" />
        </Form.Item>

        <Form.Item
          name="status"
          label="状态"
          valuePropName="checked"
        >
          <Switch checkedChildren="启用" unCheckedChildren="禁用" />
        </Form.Item>

        <Form.Item>
          <Space>
            <Button type="primary" htmlType="submit">
              {isEdit ? '更新' : '创建'}
            </Button>
            <Button onClick={() => navigate('/menu/list')}>
              取消
            </Button>
          </Space>
        </Form.Item>
      </Form>
    </Card>
  )
}

export default MenuForm
