import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Card, Row, Col, Statistic, Empty } from 'antd';
import { UserOutlined, FileTextOutlined, BugOutlined, ExclamationOutlined } from '@ant-design/icons';
import useLogStore from '@stores/logStore';
import { formatPercentage } from '@utils/formatters';
import '../styles/metrics-dashboard.css';
export const MetricsDashboard = () => {
    const { metrics, rawLogs } = useLogStore();
    if (!metrics || rawLogs.length === 0) {
        return (_jsx(Card, { className: 'metrics-card', children: _jsx(Empty, { description: 'No metrics available. Upload a log file to see statistics.' }) }));
    }
    const statCards = [
        {
            title: 'Total Logs',
            value: metrics.totalLogs,
            icon: _jsx(FileTextOutlined, {}),
            color: '#3b82f6',
        },
        {
            title: 'Unique Users',
            value: metrics.uniqueUsers,
            icon: _jsx(UserOutlined, {}),
            color: '#10b981',
        },
        {
            title: 'Error Rate',
            value: formatPercentage(metrics.errorRate / 100, 1),
            icon: _jsx(ExclamationOutlined, {}),
            color: '#ef4444',
        },
        {
            title: 'Success Rate',
            value: formatPercentage(metrics.successRate / 100, 1),
            icon: _jsx(BugOutlined, {}),
            color: '#10b981',
        },
    ];
    return (_jsxs("div", { className: 'metrics-dashboard', children: [_jsx(Row, { gutter: 16, children: statCards.map((card, index) => (_jsx(Col, { xs: 24, sm: 12, lg: 6, children: _jsx(Card, { className: 'stat-card', children: _jsxs("div", { className: 'stat-content', children: [_jsx("div", { className: 'stat-icon', style: { color: card.color }, children: card.icon }), _jsxs("div", { className: 'stat-info', children: [_jsx("div", { className: 'stat-label', children: card.title }), _jsx(Statistic, { value: card.value, className: 'stat-value' })] })] }) }) }, index))) }), _jsxs(Row, { gutter: 16, style: { marginTop: '16px' }, children: [_jsx(Col, { xs: 24, sm: 12, lg: 6, children: _jsx(Card, { className: 'metrics-card', children: _jsxs("div", { className: 'metric-item', children: [_jsx("span", { className: 'metric-label', children: "Warning Rate" }), _jsx("span", { className: 'metric-value', children: formatPercentage(metrics.warningRate / 100, 1) })] }) }) }), _jsx(Col, { xs: 24, sm: 12, lg: 6, children: _jsx(Card, { className: 'metrics-card', children: _jsxs("div", { className: 'metric-item', children: [_jsx("span", { className: 'metric-label', children: "Debug Rate" }), _jsx("span", { className: 'metric-value', children: formatPercentage(metrics.debugRate / 100, 1) })] }) }) }), _jsx(Col, { xs: 24, sm: 12, lg: 6, children: _jsx(Card, { className: 'metrics-card', children: _jsxs("div", { className: 'metric-item', children: [_jsx("span", { className: 'metric-label', children: "Avg Response Time" }), _jsxs("span", { className: 'metric-value', children: [metrics.avgResponseTime, "ms"] })] }) }) }), _jsx(Col, { xs: 24, sm: 12, lg: 6, children: _jsx(Card, { className: 'metrics-card', children: _jsxs("div", { className: 'metric-item', children: [_jsx("span", { className: 'metric-label', children: "Time Range" }), _jsx("span", { className: 'metric-value', children: "24h" })] }) }) })] })] }));
};
export default MetricsDashboard;
//# sourceMappingURL=MetricsDashboard.js.map