import React from 'react'
import { Table, Empty, Tag, Button, Tooltip } from 'antd'
import { EyeOutlined } from '@ant-design/icons'
import useLogStore from '@stores/logStore'
import useUIStore from '@stores/uiStore'
import { formatDate } from '@utils/formatters'
import type { LogLevel } from 'src/types/log.types'
import '../styles/log-table.css'

const levelColorMap: Record<LogLevel, string> = {
  DEBUG: '#6b7280',
  INFO: '#3b82f6',
  WARNING: '#f59e0b',
  ERROR: '#ef4444',
  CRITICAL: '#dc2626',
}

export const LogTable: React.FC = () => {
  const { filteredLogs } = useLogStore()
  const { logsPerPage, setSelectedLogId, setLogDetailPanelVisible } = useUIStore()

  const columns = [
    {
      title: 'ID',
      dataIndex: 'id',
      key: 'id',
      width: 150,
      render: (id: string) => <span className='log-id' title={id}>{id.substring(0, 12)}...</span>,
    },
    {
      title: 'Timestamp',
      dataIndex: 'timestamp',
      key: 'timestamp',
      width: 180,
      render: (timestamp: Date) => formatDate(timestamp, 'short'),
      sorter: (a: any, b: any) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime(),
    },
    {
      title: 'Level',
      dataIndex: 'level',
      key: 'level',
      width: 100,
      render: (level: LogLevel) => (
        <Tag
          color={levelColorMap[level]}
          style={{
            color: 'white',
            fontWeight: 500,
            fontSize: '12px',
          }}
        >
          {level}
        </Tag>
      ),
      filters: [
        { text: 'DEBUG', value: 'DEBUG' },
        { text: 'INFO', value: 'INFO' },
        { text: 'WARNING', value: 'WARNING' },
        { text: 'ERROR', value: 'ERROR' },
        { text: 'CRITICAL', value: 'CRITICAL' },
      ],
      onFilter: (value: any, record: any) => record.level === value,
    },
    {
      title: 'User ID',
      dataIndex: 'userId',
      key: 'userId',
      width: 120,
      render: (userId: string) => <code className='user-id-cell'>{userId}</code>,
    },
    {
      title: 'Message',
      dataIndex: 'message',
      key: 'message',
      ellipsis: true,
      render: (message: string) => (
        <span className='log-message' title={message}>
          {message}
        </span>
      ),
    },
    {
      title: 'Source',
      dataIndex: 'source',
      key: 'source',
      width: 120,
      render: (source: string) => <span className='log-source'>{source}</span>,
    },
    {
      title: 'Actions',
      key: 'actions',
      width: 80,
      fixed: 'right' as const,
      render: (_: any, record: any) => (
        <Tooltip title='View details'>
          <Button
            type='text'
            size='small'
            icon={<EyeOutlined />}
            onClick={() => {
              setSelectedLogId(record.id)
              setLogDetailPanelVisible(true)
            }}
            className='log-action-btn'
          />
        </Tooltip>
      ),
    },
  ]

  const paginationConfig = {
    pageSize: logsPerPage,
    showSizeChanger: true,
    showTotal: (total: number) => `Total ${total} logs`,
    pageSizeOptions: ['50', '100', '200', '500'],
  }

  if (filteredLogs.length === 0) {
    return (
      <div className='log-table-container'>
        <Empty description='No logs available. Upload a log file to get started.' />
      </div>
    )
  }

  return (
    <div className='log-table-container'>
      <Table
        columns={columns}
        dataSource={filteredLogs.map((log, index) => ({
          ...log,
          key: log.id,
        }))}
        pagination={paginationConfig}
        scroll={{ x: 1200 }}
        size='small'
        bordered={false}
        className='logs-table'
      />
    </div>
  )
}

export default LogTable
