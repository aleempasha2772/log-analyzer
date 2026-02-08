import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Layout, Tabs, Button, Modal, Card, Row, Col } from 'antd';
import { UploadOutlined, BarChartOutlined, BugOutlined, RobotOutlined } from '@ant-design/icons';
import useUIStore from '@stores/uiStore';
import useLogStore from '@stores/logStore';
import FileDropzone from '@features/file-upload/components/FileDropzone';
import UserSelector from '@features/log-trace/components/UserSelector';
import LogSearch from '@features/log-trace/components/LogSearch';
import LogTable from '@features/log-trace/components/LogTable';
import MetricsDashboard from '@features/log-stats/components/MetricsDashboard';
import SuccessRateChart from '@features/log-stats/components/SuccessRateChart';
import APIPerformanceChart from '@features/log-stats/components/APIPerformanceChart';
import UserStatsTable from '@features/log-stats/components/UserStatsTable';
import ChatInterface from '@features/log-assistant/components/ChatInterface';
import './App.css';
const { Header, Content, Footer } = Layout;
export const App = () => {
    const { activeTab, setActiveTab, isFileUploadModalVisible, setFileUploadModalVisible } = useUIStore();
    const { rawLogs } = useLogStore();
    const tabItems = [
        {
            key: 'trace',
            label: (_jsxs("span", { children: [_jsx(BugOutlined, {}), "Log Trace"] })),
            children: (_jsxs("div", { className: 'tab-content', children: [_jsxs(Row, { gutter: [16, 16], children: [_jsx(Col, { xs: 24, md: 6, children: _jsx(UserSelector, {}) }), _jsx(Col, { xs: 24, md: 18, children: _jsx(LogSearch, {}) })] }), _jsx("div", { style: { marginTop: '16px' }, children: _jsx(LogTable, {}) })] })),
        },
        {
            key: 'stats',
            label: (_jsxs("span", { children: [_jsx(BarChartOutlined, {}), "Statistics"] })),
            children: (_jsxs("div", { className: 'tab-content', children: [_jsx(MetricsDashboard, {}), _jsxs(Row, { gutter: [16, 16], style: { marginTop: '16px' }, children: [_jsx(Col, { xs: 24, lg: 12, children: _jsx(SuccessRateChart, {}) }), _jsx(Col, { xs: 24, lg: 12, children: _jsx(APIPerformanceChart, {}) })] }), _jsx(Row, { gutter: [16, 16], style: { marginTop: '16px' }, children: _jsx(Col, { xs: 24, children: _jsx(UserStatsTable, {}) }) })] })),
        },
        {
            key: 'assistant',
            label: (_jsxs("span", { children: [_jsx(RobotOutlined, {}), "Log Assistant"] })),
            children: (_jsx("div", { className: 'tab-content', children: _jsx(ChatInterface, {}) })),
        },
    ];
    return (_jsxs(Layout, { className: 'app-layout', children: [_jsx(Header, { className: 'app-header', children: _jsxs("div", { className: 'header-content', children: [_jsx("div", { className: 'header-title', children: _jsx("h1", { children: "Log Analytics Dashboard" }) }), _jsx(Button, { type: 'primary', icon: _jsx(UploadOutlined, {}), onClick: () => setFileUploadModalVisible(true), className: 'upload-btn', children: "Upload Log File" })] }) }), _jsx(Content, { className: 'app-content', children: _jsx("div", { className: 'content-wrapper', children: rawLogs.length === 0 ? (_jsx(Card, { className: 'welcome-card', children: _jsxs("div", { className: 'welcome-content', children: [_jsx("h2", { children: "Welcome to Log Analytics Dashboard" }), _jsx("p", { children: "Get started by uploading a log file to analyze and visualize your logs." }), _jsx(Button, { type: 'primary', size: 'large', icon: _jsx(UploadOutlined, {}), onClick: () => setFileUploadModalVisible(true), children: "Upload First Log File" })] }) })) : (_jsx(Tabs, { activeKey: activeTab, onChange: setActiveTab, items: tabItems, className: 'main-tabs' })) }) }), _jsx(Footer, { className: 'app-footer', children: _jsx("p", { children: "\u00A9 2024 Log Analytics Dashboard. All rights reserved." }) }), _jsx(Modal, { title: 'Upload Log File', open: isFileUploadModalVisible, onCancel: () => setFileUploadModalVisible(false), footer: null, width: 500, className: 'upload-modal', children: _jsx(FileDropzone, {}) })] }));
};
export default App;
//# sourceMappingURL=App.js.map