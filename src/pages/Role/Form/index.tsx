import React from 'react'
import { Form, Input, Button, Card, Switch, message, Space } from 'antd'
import { useNavigate, useParams } from 'react-router-dom'

const RoleForm: React.FC = () => {
  const [form] = Form.useForm()
  const navigate = useNavigate()
  const { id } = useParams()
  const isEdit = !!id

  const handleSubmit = async (values: any) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 1000))
      message.success(isEdit ? '更新成功' : '创建成功')
      navigate('/role/list')
    } catch (error) {
      message.error(isEdit ? '更新失败' : '创建失败')
    }
  }

  return (
    <Card title={isEdit ? '编辑角色' : '添加角色'}>
      <Form
        form={form}
        layout="vertical"
        onFinish={handleSubmit}
        initialValues={{
          status: 1,
        }}
      >
        <Form.Item
          name="name"
          label="角色名称"
          rules={[{ required: true, message: '请输入角色名称' }]}
        >
          <Input placeholder="请输入角色名称" />
        </Form.Item>

        <Form.Item
          name="code"
          label="角色代码"
          rules={[{ required: true, message: '请输入角色代码' }]}
        >
          <Input placeholder="请输入角色代码" />
        </Form.Item>

        <Form.Item
          name="description"
          label="描述"
        >
          <Input.TextArea placeholder="请输入描述" rows={4} />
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
            <Button onClick={() => navigate('/role/list')}>
              取消
            </Button>
          </Space>
        </Form.Item>
      </Form>
    </Card>
  )
}

export default RoleForm
