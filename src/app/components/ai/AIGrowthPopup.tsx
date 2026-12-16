import React, { useState, useEffect } from 'react';
import { Modal, Button, Tabs, Tag, Space, message } from 'antd';
import { 
  RobotOutlined, BulbOutlined, FireOutlined, 
  TrophyOutlined, CalendarOutlined, CloseOutlined 
} from '@ant-design/icons';
import { growthAI } from '../../../services/ai/aiPopupIntegration';
import './AIGrowthPopup.css';

const { TabPane } = Tabs;

interface AIGrowthPopupProps {
  visible: boolean;
  onClose: () => void;
  type?: 'summary' | 'analysis' | 'suggestions' | 'report' | 'question';
  initialData?: any;
}

const AIGrowthPopup: React.FC<AIGrowthPopupProps> = ({
  visible,
  onClose,
  type = 'summary',
  initialData
}) => {
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('summary');
  const [summary, setSummary] = useState('');
  const [trends, setTrends] = useState<any>(null);
  const [suggestions, setSuggestions] = useState<any[]>([]);
  const [aiAnalysis, setAiAnalysis] = useState<any>(null);

  useEffect(() => {
    if (visible) {
      loadAIData();
    }
  }, [visible, type]);

  const loadAIData = async () => {
    setLoading(true);
    try {
      switch (type) {
        case 'summary':
          const summaryData = await growthAI.getGrowthSummary();
          setSummary(summaryData);
          break;
          
        case 'analysis':
          const trendsData = await growthAI.analyzeRecentTrends();
          setTrends(trendsData);
          break;
          
        case 'suggestions':
          const suggestionsData = await growthAI.getCulturalSuggestions();
          setSuggestions(suggestionsData);
          break;
          
        case 'report':
          const reportData = await growthAI.generateGrowthReport({
            reportType: 'monthly',
            includeAI: true,
            culturalFocus: true,
          });
          setAiAnalysis(reportData);
          break;
      }
    } catch (error) {
      message.error('加载AI数据失败');
    } finally {
      setLoading(false);
    }
  };

  const renderSummaryTab = () => (
    <div className="summary-tab">
      <div className="ai-avatar">
        <RobotOutlined style={{ fontSize: 48, color: '#722ed1' }} />
      </div>
      <div className="summary-content">
        <h3>成长摘要</h3>
        <p>{summary || '正在生成成长摘要...'}</p>
      </div>
    </div>
  );

  const renderAnalysisTab = () => (
    <div className="analysis-tab">
      <h3>成长趋势分析</h3>
      {trends ? (
        <div className="trends-content">
          <div className="trends-stats">
            <Space size="large">
              <div className="stat-item">
                <div className="stat-label">近期记录</div>
                <div className="stat-value">{trends.recordCount}条</div>
              </div>
              <div className="stat-item">
                <div className="stat-label">文化密度</div>
                <div className="stat-value">
                  {(trends.culturalDensity * 100).toFixed(1)}%
                </div>
              </div>
            </Space>
          </div>
          
          <div className="type-distribution">
            <h4>记录类型分布</h4>
            {Object.entries(trends.byType || {}).map(([type, count]) => (
              <div key={type} className="type-item">
                <span className="type-name">{type}</span>
                <span className="type-count">{count}条</span>
              </div>
            ))}
          </div>
          
          {trends.aiInsights && trends.aiInsights.length > 0 && (
            <div className="ai-insights">
              <h4>
                <BulbOutlined /> AI洞察
              </h4>
              {trends.aiInsights.map((insight: any, index: number) => (
                <div key={index} className="insight-item">
                  <div className="insight-header">
                    <Tag color="blue">{insight.type}</Tag>
                    <span className="confidence">
                      置信度: {(insight.confidence * 100).toFixed(0)}%
                    </span>
                  </div>
                  <p className="insight-description">{insight.description}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      ) : (
        <p>正在分析成长趋势...</p>
      )}
    </div>
  );

  const renderSuggestionsTab = () => (
    <div className="suggestions-tab">
      <h3>
        <FireOutlined /> 文化推荐
      </h3>
      {suggestions.length > 0 ? (
        <div className="suggestions-list">
          {suggestions.slice(0, 5).map((suggestion, index) => (
            <div key={index} className="suggestion-item">
              <div className="suggestion-header">
                <h4>{suggestion.name}</h4>
                <Space>
                  <Tag color="purple">文化价值: {suggestion.culturalValue}/5</Tag>
                  <Tag color="green">教育价值: {suggestion.educationalValue}/5</Tag>
                </Space>
              </div>
              <p className="suggestion-description">{suggestion.description}</p>
              <p className="suggestion-tips">
                <strong>实施建议:</strong> {suggestion.implementationTips}
              </p>
            </div>
          ))}
        </div>
      ) : (
        <p>正在生成文化推荐...</p>
      )}
    </div>
  );

  const renderReportTab = () => (
    <div className="report-tab">
      <h3>
        <CalendarOutlined /> 成长报告
      </h3>
      {aiAnalysis ? (
        <div className="report-content">
          <div className="report-summary">
            <Space size="large">
              <div className="summary-item">
                <div className="summary-label">报告周期</div>
                <div className="summary-value">{aiAnalysis.period}</div>
              </div>
              <div className="summary-item">
                <div className="summary-label">总记录数</div>
                <div className="summary-value">{aiAnalysis.totalRecords}</div>
              </div>
              <div className="summary-item">
                <div className="summary-label">里程碑</div>
                <div className="summary-value">{aiAnalysis.milestones}</div>
              </div>
            </Space>
          </div>
          
          <div className="growth-areas">
            <h4>成长领域分布</h4>
            {aiAnalysis.growthAreas?.map((area: any, index: number) => (
              <div key={index} className="area-item">
                <span className="area-name">{area.area}</span>
                <div className="area-progress">
                  <div 
                    className="area-bar" 
                    style={{ width: `${area.percentage}%` }}
                  />
                </div>
                <span className="area-percentage">{area.percentage}%</span>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <p>正在生成成长报告...</p>
      )}
    </div>
  );

  const handleRecordEvent = async () => {
    try {
      await growthAI.recordAIEvent({
        type: '主动记录',
        description: '通过AI弹窗主动记录了成长事件',
        confidence: 0.8,
        suggestions: ['继续保持记录习惯', '分享给家人'],
      });
      message.success('已记录成长事件');
    } catch (error) {
      message.error('记录失败');
    }
  };

  return (
    <Modal
      title={
        <Space>
          <RobotOutlined style={{ color: '#722ed1' }} />
          <span>沫语成长AI助手</span>
        </Space>
      }
      open={visible}
      onCancel={onClose}
      footer={null}
      width={800}
      className="ai-growth-popup"
      closeIcon={<CloseOutlined />}
    >
      <Tabs 
        activeKey={activeTab}
        onChange={setActiveTab}
        className="ai-tabs"
      >
        <TabPane 
          tab={
            <span>
              <RobotOutlined />
              成长摘要
            </span>
          } 
          key="summary"
        >
          {renderSummaryTab()}
        </TabPane>
        
        <TabPane 
          tab={
            <span>
              <BulbOutlined />
              趋势分析
            </span>
          } 
          key="analysis"
        >
          {renderAnalysisTab()}
        </TabPane>
        
        <TabPane 
          tab={
            <span>
              <FireOutlined />
              文化推荐
            </span>
          } 
          key="suggestions"
        >
          {renderSuggestionsTab()}
        </TabPane>
        
        <TabPane 
          tab={
            <span>
              <CalendarOutlined />
              成长报告
            </span>
          } 
          key="report"
        >
          {renderReportTab()}
        </TabPane>
      </Tabs>
      
      <div className="popup-actions">
        <Space>
          <Button 
            type="primary" 
            onClick={handleRecordEvent}
            icon={<TrophyOutlined />}
          >
            记录成长事件
          </Button>
          <Button onClick={onClose}>
            关闭
          </Button>
        </Space>
      </div>
    </Modal>
  );
};

export default AIGrowthPopup;
