import React from 'react'
import { Card, Empty } from 'antd'
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import useLogStore from '@stores/logStore'
import AnalyticsService from '@services/analyticsService'
import '../styles/charts.css'

export const APIPerformanceChart: React.FC = () => {
  const { filteredLogs } = useLogStore()

  if (filteredLogs.length === 0) {
    return (
      <Card className='chart-card'>
        <Empty description='No data' />
      </Card>
    )
  }

  const trendData = AnalyticsService.calculateHourlyTrends(filteredLogs)

  return (
    <Card className='chart-card'>
      <h3 className='chart-title'>Log Frequency Trend (Hourly)</h3>
      <ResponsiveContainer width='100%' height={300}>
        <AreaChart data={trendData}>
          <defs>
            <linearGradient id='colorCount' x1='0' y1='0' x2='0' y2='1'>
              <stop offset='5%' stopColor='#3b82f6' stopOpacity={0.8} />
              <stop offset='95%' stopColor='#3b82f6' stopOpacity={0} />
            </linearGradient>
            <linearGradient id='colorErrors' x1='0' y1='0' x2='0' y2='1'>
              <stop offset='5%' stopColor='#ef4444' stopOpacity={0.8} />
              <stop offset='95%' stopColor='#ef4444' stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray='3 3' stroke='#374151' />
          <XAxis
            dataKey='hour'
            stroke='#9ca3af'
            style={{ fontSize: '12px' }}
            tickFormatter={(value: string) => value.substring(11, 16)}
          />
          <YAxis stroke='#9ca3af' style={{ fontSize: '12px' }} />
          <Tooltip
            contentStyle={{
              backgroundColor: '#ffffff',
              border: '1px solid #e5e7eb',
              borderRadius: '4px',
              color: '#1f2937',
              padding: '8px 12px',
              boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
            }}
            cursor={{ fill: 'rgba(0, 0, 0, 0.08)' }}
          />
          <Legend />
          <Area type='monotone' dataKey='count' stroke='#3b82f6' fillOpacity={1} fill='url(#colorCount)' name='Total Logs' />
          <Area
            type='monotone'
            dataKey='errors'
            stroke='#ef4444'
            fillOpacity={1}
            fill='url(#colorErrors)'
            name='Errors'
          />
        </AreaChart>
      </ResponsiveContainer>
    </Card>
  )
}

export default APIPerformanceChart
