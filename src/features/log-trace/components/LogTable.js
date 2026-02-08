import { jsxs as _jsxs, jsx as _jsx } from "react/jsx-runtime";
import { Table, Empty, Tag, Button, Tooltip } from 'antd';
import { EyeOutlined } from '@ant-design/icons';
import useLogStore from '@stores/logStore';
import useUIStore from '@stores/uiStore';
import { formatDate } from '@utils/formatters';
import '../styles/log-table.css';
const levelColorMap = {
    DEBUG: '#6b7280',
    INFO: '#3b82f6',
    WARNING: '#f59e0b',
    ERROR: '#ef4444',
    CRITICAL: '#dc2626',
};
export const LogTable = () => {
    const { filteredLogs } = useLogStore();
    const { logsPerPage, setSelectedLogId, setLogDetailPanelVisible } = useUIStore();
    const columns = [
        {
            title: 'ID',
            dataIndex: 'id',
            key: 'id',
            width: 150,
            render: (id) => _jsxs("span", { className: 'log-id', title: id, children: [id.substring(0, 12), "..."] }),
        },
        {
            title: 'Timestamp',
            dataIndex: 'timestamp',
            key: 'timestamp',
            width: 180,
            render: (timestamp) => formatDate(timestamp, 'short'),
            sorter: (a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime(),
        },
        {
            title: 'Level',
            dataIndex: 'level',
            key: 'level',
            width: 100,
            render: (level) => (_jsx(Tag, { color: levelColorMap[level], style: {
                    color: 'white',
                    fontWeight: 500,
                    fontSize: '12px',
                }, children: level })),
            filters: [
                { text: 'DEBUG', value: 'DEBUG' },
                { text: 'INFO', value: 'INFO' },
                { text: 'WARNING', value: 'WARNING' },
                { text: 'ERROR', value: 'ERROR' },
                { text: 'CRITICAL', value: 'CRITICAL' },
            ],
            onFilter: (value, record) => record.level === value,
        },
        {
            title: 'User ID',
            dataIndex: 'userId',
            key: 'userId',
            width: 120,
            render: (userId) => _jsx("code", { className: 'user-id-cell', children: userId }),
        },
        {
            title: 'Message',
            dataIndex: 'message',
            key: 'message',
            ellipsis: true,
            render: (message) => (_jsx("span", { className: 'log-message', title: message, children: message })),
        },
        {
            title: 'Source',
            dataIndex: 'source',
            key: 'source',
            width: 120,
            render: (source) => _jsx("span", { className: 'log-source', children: source }),
        },
        {
            title: 'Actions',
            key: 'actions',
            width: 80,
            fixed: 'right',
            render: (_, record) => (_jsx(Tooltip, { title: 'View details', children: _jsx(Button, { type: 'text', size: 'small', icon: _jsx(EyeOutlined, {}), onClick: () => {
                        setSelectedLogId(record.id);
                        setLogDetailPanelVisible(true);
                    }, className: 'log-action-btn' }) })),
        },
    ];
    const paginationConfig = {
        pageSize: logsPerPage,
        showSizeChanger: true,
        showTotal: (total) => `Total ${total} logs`,
        pageSizeOptions: ['50', '100', '200', '500'],
    };
    if (filteredLogs.length === 0) {
        return (_jsx("div", { className: 'log-table-container', children: _jsx(Empty, { description: 'No logs available. Upload a log file to get started.' }) }));
    }
    return (_jsx("div", { className: 'log-table-container', children: _jsx(Table, { columns: columns, dataSource: filteredLogs.map((log, index) => ({
                ...log,
                key: log.id,
            })), pagination: paginationConfig, scroll: { x: 1200 }, size: 'small', bordered: false, className: 'logs-table' }) }));
};
export default LogTable;
//# sourceMappingURL=LogTable.js.map