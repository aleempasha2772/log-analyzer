import React, { useMemo } from 'react'
import { Table, Empty, Card } from 'antd'
import useLogStore from '@stores/logStore'
import type { ColumnsType } from 'antd/es/table'
import '../styles/user-stats-table.css'

interface UserStatsRow {
  key: string
  id: number
  userId: string
  occurrences: number
}

export const UserStatsTable: React.FC = () => {
  const { userStats } = useLogStore()

  const tableData = useMemo(() => {
    return userStats
      .filter((stat) => stat.userId !== 'unknown') // Filter out unknown users
      .map((stat, index) => ({
        key: stat.userId,
        id: index + 1,
        userId: stat.userId,
        occurrences: stat.totalLogs,
      }))
      .sort((a, b) => b.occurrences - a.occurrences) // Sort by occurrences descending
  }, [userStats])

  const columns: ColumnsType<UserStatsRow> = [
    {
      title: '#',
      dataIndex: 'id',
      key: 'id',
      width: 60,
      align: 'center',
      sorter: (a, b) => a.id - b.id,
    },
    {
      title: 'User ID',
      dataIndex: 'userId',
      key: 'userId',
      width: 150,
      sorter: (a, b) => a.userId.localeCompare(b.userId),
      render: (text) => <span className='user-id-text'>{text}</span>,
    },
    {
      title: 'No. of Occurrences',
      dataIndex: 'occurrences',
      key: 'occurrences',
      width: 180,
      align: 'center',
      sorter: (a, b) => a.occurrences - b.occurrences,
      render: (count) => (
        <span className='occurrence-badge'>
          {new Intl.NumberFormat('en-US').format(count)}
        </span>
      ),
    },
  ]

  if (userStats.length === 0) {
    return (
      <Card className='user-stats-card'>
        <Empty
          description='No logs uploaded yet'
          style={{
            marginTop: '48px',
            marginBottom: '48px',
          }}
        />
      </Card>
    )
  }

  return (
    <Card className='user-stats-card'>
      <h2 className='stats-title'>User Log Statistics</h2>
      <Table
        columns={columns}
        dataSource={tableData}
        pagination={{
          pageSize: 10,
          showSizeChanger: true,
          showTotal: (total) => `Total Users: ${total}`,
        }}
        scroll={{ x: 800 }}
        className='user-stats-table'
      />
    </Card>
  )
}

export default UserStatsTable
