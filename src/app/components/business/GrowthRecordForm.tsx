import React from 'react';
import { Form, Input, Button, DatePicker, Select, InputNumber } from 'antd';

const { Option } = Select;
const { TextArea } = Input;

interface GrowthRecordFormProps {
  onSubmit: (values: any) => void;
  onCancel: () => void;
}

const GrowthRecordForm: React.FC<GrowthRecordFormProps> = ({ onSubmit, onCancel }) => {
  const [form] = Form.useForm();

  const handleSubmit = (values: any) => {
    // Transform values to match GrowthNode structure
    const record = {
      age: values.age,
      phase: values.phase || '通用',
      content: {
        title: values.title,
        description: values.description,
        type: values.type,
        category: values.category || 'general',
        milestones: [],
        attachments: [],
        culturalElements: [],
        smartTags: [],
      },
      metadata: {
        importance: values.importance || 5,
        culturalDensity: 0.5,
      }
    };
    onSubmit(record);
  };

  return (
    <Form
      form={form}
      layout="vertical"
      onFinish={handleSubmit}
      initialValues={{ age: 8, importance: 5, type: 'perception' }}
    >
      <Form.Item name="title" label="标题" rules={[{ required: true }]}>
        <Input />
      </Form.Item>
      
      <Form.Item name="age" label="年龄" rules={[{ required: true }]}>
        <InputNumber min={0} max={21} />
      </Form.Item>

      <Form.Item name="type" label="类型" rules={[{ required: true }]}>
        <Select>
          <Option value="perception">感知启蒙</Option>
          <Option value="health">健康守护</Option>
          <Option value="social">社交发展</Option>
          <Option value="academic">学业成长</Option>
          <Option value="cultural">文化浸润</Option>
        </Select>
      </Form.Item>

      <Form.Item name="description" label="描述">
        <TextArea rows={4} />
      </Form.Item>

      <Form.Item name="importance" label="重要性 (1-10)">
        <InputNumber min={1} max={10} />
      </Form.Item>

      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
        <Button onClick={onCancel}>取消</Button>
        <Button type="primary" htmlType="submit">保存</Button>
      </div>
    </Form>
  );
};

export default GrowthRecordForm;
