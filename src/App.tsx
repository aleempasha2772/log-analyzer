import React, { useState } from 'react'
import { Layout, Tabs, Button, Modal, Card, Row, Col } from 'antd'
import { UploadOutlined, BarChartOutlined, BugOutlined, RobotOutlined } from '@ant-design/icons'
import useUIStore from '@stores/uiStore'
import useLogStore from '@stores/logStore'
import FileDropzone from '@features/file-upload/components/FileDropzone'
import UserSelector from '@features/log-trace/components/UserSelector'
import LogSearch from '@features/log-trace/components/LogSearch'
import LogTable from '@features/log-trace/components/LogTable'
import MetricsDashboard from '@features/log-stats/components/MetricsDashboard'
import SuccessRateChart from '@features/log-stats/components/SuccessRateChart'
import APIPerformanceChart from '@features/log-stats/components/APIPerformanceChart'
import UserStatsTable from '@features/log-stats/components/UserStatsTable'
import ChatInterface from '@features/log-assistant/components/ChatInterface'
import './App.css'

const { Header, Content, Footer } = Layout

export const App: React.FC = () => {
  const { activeTab, setActiveTab, isFileUploadModalVisible, setFileUploadModalVisible } = useUIStore()
  const { rawLogs } = useLogStore()

  const tabItems = [
    {
      key: 'trace',
      label: (
        <span>
          <BugOutlined />
          Log Trace
        </span>
      ),
      children: (
        <div className='tab-content'>
          <Row gutter={[16, 16]}>
            <Col xs={24} md={6}>
              <UserSelector />
            </Col>
            <Col xs={24} md={18}>
              <LogSearch />
            </Col>
          </Row>
          <div style={{ marginTop: '16px' }}>
            <LogTable />
          </div>
        </div>
      ),
    },
    {
      key: 'stats',
      label: (
        <span>
          <BarChartOutlined />
          Statistics
        </span>
      ),
      children: (
        <div className='tab-content'>
          <MetricsDashboard />
          <Row gutter={[16, 16]} style={{ marginTop: '16px' }}>
            <Col xs={24} lg={12}>
              <SuccessRateChart />
            </Col>
            <Col xs={24} lg={12}>
              <APIPerformanceChart />
            </Col>
          </Row>
          <Row gutter={[16, 16]} style={{ marginTop: '16px' }}>
            <Col xs={24}>
              <UserStatsTable />
            </Col>
          </Row>
        </div>
      ),
    },
    {
      key: 'assistant',
      label: (
        <span>
          <RobotOutlined />
          Log Assistant
        </span>
      ),
      children: (
        <div className='tab-content'>
          <ChatInterface />
        </div>
      ),
    },
  ]

  return (
    <Layout className='app-layout'>
      <Header className='app-header'>
        <div className='header-content'>
          <div className='header-title'>
            <h1>Log Analytics Dashboard</h1>
          </div>
          <Button
            type='primary'
            icon={<UploadOutlined />}
            onClick={() => setFileUploadModalVisible(true)}
            className='upload-btn'
          >
            Upload Log File
          </Button>
        </div>
      </Header>

      <Content className='app-content'>
        <div className='content-wrapper'>
          {rawLogs.length === 0 ? (
            <Card className='welcome-card'>
              <div className='welcome-content'>
                <h2>Welcome to Log Analytics Dashboard</h2>
                <p>Get started by uploading a log file to analyze and visualize your logs.</p>
                <Button
                  type='primary'
                  size='large'
                  icon={<UploadOutlined />}
                  onClick={() => setFileUploadModalVisible(true)}
                >
                  Upload First Log File
                </Button>
              </div>
            </Card>
          ) : (
            <Tabs
              activeKey={activeTab}
              onChange={setActiveTab}
              items={tabItems}
              className='main-tabs'
            />
          )}
        </div>
      </Content>

      <Footer className='app-footer'>
        <p>&copy; 2024 Log Analytics Dashboard. All rights reserved.</p>
      </Footer>

      <Modal
        title='Upload Log File'
        open={isFileUploadModalVisible}
        onCancel={() => setFileUploadModalVisible(false)}
        footer={null}
        width={500}
        className='upload-modal'
      >
        <FileDropzone />
      </Modal>
    </Layout>
  )
}

export default App
