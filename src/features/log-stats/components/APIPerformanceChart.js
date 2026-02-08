import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Card, Empty } from 'antd';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import useLogStore from '@stores/logStore';
import AnalyticsService from '@services/analyticsService';
import '../styles/charts.css';
export const APIPerformanceChart = () => {
    const { filteredLogs } = useLogStore();
    if (filteredLogs.length === 0) {
        return (_jsx(Card, { className: 'chart-card', children: _jsx(Empty, { description: 'No data' }) }));
    }
    const trendData = AnalyticsService.calculateHourlyTrends(filteredLogs);
    return (_jsxs(Card, { className: 'chart-card', children: [_jsx("h3", { className: 'chart-title', children: "Log Frequency Trend (Hourly)" }), _jsx(ResponsiveContainer, { width: '100%', height: 300, children: _jsxs(AreaChart, { data: trendData, children: [_jsxs("defs", { children: [_jsxs("linearGradient", { id: 'colorCount', x1: '0', y1: '0', x2: '0', y2: '1', children: [_jsx("stop", { offset: '5%', stopColor: '#3b82f6', stopOpacity: 0.8 }), _jsx("stop", { offset: '95%', stopColor: '#3b82f6', stopOpacity: 0 })] }), _jsxs("linearGradient", { id: 'colorErrors', x1: '0', y1: '0', x2: '0', y2: '1', children: [_jsx("stop", { offset: '5%', stopColor: '#ef4444', stopOpacity: 0.8 }), _jsx("stop", { offset: '95%', stopColor: '#ef4444', stopOpacity: 0 })] })] }), _jsx(CartesianGrid, { strokeDasharray: '3 3', stroke: '#374151' }), _jsx(XAxis, { dataKey: 'hour', stroke: '#9ca3af', style: { fontSize: '12px' }, tickFormatter: (value) => value.substring(11, 16) }), _jsx(YAxis, { stroke: '#9ca3af', style: { fontSize: '12px' } }), _jsx(Tooltip, { contentStyle: {
                                backgroundColor: '#ffffff',
                                border: '1px solid #e5e7eb',
                                borderRadius: '4px',
                                color: '#1f2937',
                                padding: '8px 12px',
                                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
                            }, cursor: { fill: 'rgba(0, 0, 0, 0.08)' } }), _jsx(Legend, {}), _jsx(Area, { type: 'monotone', dataKey: 'count', stroke: '#3b82f6', fillOpacity: 1, fill: 'url(#colorCount)', name: 'Total Logs' }), _jsx(Area, { type: 'monotone', dataKey: 'errors', stroke: '#ef4444', fillOpacity: 1, fill: 'url(#colorErrors)', name: 'Errors' })] }) })] }));
};
export default APIPerformanceChart;
//# sourceMappingURL=APIPerformanceChart.js.map