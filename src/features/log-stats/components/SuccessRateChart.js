import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Card, Empty } from 'antd';
import { PieChart, Pie, Cell, Legend, Tooltip, ResponsiveContainer } from 'recharts';
import useLogStore from '@stores/logStore';
import AnalyticsService from '@services/analyticsService';
import '../styles/charts.css';
const COLORS = {
    success: '#10b981',
    failure: '#ef4444',
    warning: '#f59e0b',
};
export const SuccessRateChart = () => {
    const { filteredLogs } = useLogStore();
    if (filteredLogs.length === 0) {
        return (_jsx(Card, { className: 'chart-card', children: _jsx(Empty, { description: 'No data' }) }));
    }
    const rateData = AnalyticsService.calculateSuccessRate(filteredLogs);
    const chartData = [
        { name: 'Success', value: rateData.success, fill: COLORS.success },
        { name: 'Warning', value: rateData.warning, fill: COLORS.warning },
        { name: 'Failure', value: rateData.failure, fill: COLORS.failure },
    ].filter((item) => item.value > 0);
    return (_jsxs(Card, { className: 'chart-card', children: [_jsx("h3", { className: 'chart-title', children: "Success Rate Distribution" }), _jsx(ResponsiveContainer, { width: '100%', height: 300, children: _jsxs(PieChart, { children: [_jsx(Pie, { data: chartData, cx: '50%', cy: '50%', innerRadius: 60, outerRadius: 100, paddingAngle: 2, dataKey: 'value', children: chartData.map((entry, index) => (_jsx(Cell, { fill: entry.fill }, `cell-${index}`))) }), _jsx(Tooltip, { contentStyle: {
                                backgroundColor: '#ffffff',
                                border: '1px solid #e5e7eb',
                                borderRadius: '4px',
                                color: '#1f2937',
                                padding: '8px 12px',
                                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
                            }, cursor: { fill: 'rgba(0, 0, 0, 0.08)' } }), _jsx(Legend, { wrapperStyle: {
                                paddingTop: '20px',
                            } })] }) })] }));
};
export default SuccessRateChart;
//# sourceMappingURL=SuccessRateChart.js.map