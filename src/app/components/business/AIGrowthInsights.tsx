import React from 'react';
import { Card, List, Tag } from 'antd';
import { BulbOutlined } from '@ant-design/icons';

interface AIGrowthInsightsProps {
  insights: any;
}

const AIGrowthInsights: React.FC<AIGrowthInsightsProps> = ({ insights }) => {
  if (!insights) return null;

  return (
    <Card 
      title={<span><BulbOutlined /> AI 成长洞察</span>} 
      style={{ marginBottom: 24, borderRadius: 16 }}
    >
      <p>{insights.summary}</p>
      
      {insights.trends && (
        <div style={{ marginTop: 16 }}>
          <h4>成长趋势</h4>
          {insights.trends.map((trend: any, index: number) => (
            <Tag key={index} color={trend.trend === '上升' ? 'green' : 'blue'}>
              {trend.area}: {trend.trend}
            </Tag>
          ))}
        </div>
      )}

      {insights.recommendations && (
        <div style={{ marginTop: 16 }}>
          <h4>建议</h4>
          <List
            dataSource={insights.recommendations}
            renderItem={(item: any) => (
              <List.Item>
                <List.Item.Meta
                  title={item.action}
                  description={item.reason}
                />
              </List.Item>
            )}
          />
        </div>
      )}
    </Card>
  );
};

export default AIGrowthInsights;
