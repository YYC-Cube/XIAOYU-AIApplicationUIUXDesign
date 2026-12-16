import React, { useState } from 'react';
import { Button } from 'antd';
import { RobotOutlined } from '@ant-design/icons';

export const AIFloatWindow: React.FC = () => {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="fixed bottom-24 right-4 z-50">
      <Button
        type="primary"
        shape="circle"
        size="large"
        icon={<RobotOutlined />}
        style={{ width: 60, height: 60, boxShadow: '0 4px 12px rgba(0,0,0,0.15)' }}
        className="bg-gradient-to-r from-purple-500 to-pink-500 border-none"
        onClick={() => setExpanded(!expanded)}
      />
    </div>
  );
};
