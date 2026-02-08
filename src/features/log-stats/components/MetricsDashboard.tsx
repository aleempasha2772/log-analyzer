import React, { useMemo } from 'react'
import { Card, Row, Col, Statistic, Empty } from 'antd'
import { UserOutlined, FileTextOutlined, BugOutlined, ExclamationOutlined } from '@ant-design/icons'
import useLogStore from '@stores/logStore'
import { formatPercentage } from '@utils/formatters'
import '../styles/metrics-dashboard.css'

export const MetricsDashboard: React.FC = () => {
  const { metrics, rawLogs } = useLogStore()

  if (!metrics || rawLogs.length === 0) {
    return (
      <Card className='metrics-card'>
        <Empty description='No metrics available. Upload a log file to see statistics.' />
      </Card>
    )
  }

  const statCards = [
    {
      title: 'Total Logs',
      value: metrics.totalLogs,
      icon: <FileTextOutlined />,
      color: '#3b82f6',
    },
    {
      title: 'Unique Users',
      value: metrics.uniqueUsers,
      icon: <UserOutlined />,
      color: '#10b981',
    },
    {
      title: 'Error Rate',
      value: formatPercentage(metrics.errorRate / 100, 1),
      icon: <ExclamationOutlined />,
      color: '#ef4444',
    },
    {
      title: 'Success Rate',
      value: formatPercentage(metrics.successRate / 100, 1),
      icon: <BugOutlined />,
      color: '#10b981',
    },
  ]

  return (
    <div className='metrics-dashboard'>
      <Row gutter={16}>
        {statCards.map((card, index) => (
          <Col key={index} xs={24} sm={12} lg={6}>
            <Card className='stat-card'>
              <div className='stat-content'>
                <div className='stat-icon' style={{ color: card.color }}>
                  {card.icon}
                </div>
                <div className='stat-info'>
                  <div className='stat-label'>{card.title}</div>
                  <Statistic value={card.value} className='stat-value' />
                </div>
              </div>
            </Card>
          </Col>
        ))}
      </Row>

      <Row gutter={16} style={{ marginTop: '16px' }}>
        <Col xs={24} sm={12} lg={6}>
          <Card className='metrics-card'>
            <div className='metric-item'>
              <span className='metric-label'>Warning Rate</span>
              <span className='metric-value'>{formatPercentage(metrics.warningRate / 100, 1)}</span>
            </div>
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card className='metrics-card'>
            <div className='metric-item'>
              <span className='metric-label'>Debug Rate</span>
              <span className='metric-value'>{formatPercentage(metrics.debugRate / 100, 1)}</span>
            </div>
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card className='metrics-card'>
            <div className='metric-item'>
              <span className='metric-label'>Avg Response Time</span>
              <span className='metric-value'>{metrics.avgResponseTime}ms</span>
            </div>
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card className='metrics-card'>
            <div className='metric-item'>
              <span className='metric-label'>Time Range</span>
              <span className='metric-value'>24h</span>
            </div>
          </Card>
        </Col>
      </Row>
    </div>
  )
}

export default MetricsDashboard
