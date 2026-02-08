import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useMemo } from 'react';
import { Table, Empty, Card } from 'antd';
import useLogStore from '@stores/logStore';
import '../styles/user-stats-table.css';
export const UserStatsTable = () => {
    const { userStats } = useLogStore();
    const tableData = useMemo(() => {
        return userStats
            .filter((stat) => stat.userId !== 'unknown') // Filter out unknown users
            .map((stat, index) => ({
            key: stat.userId,
            id: index + 1,
            userId: stat.userId,
            occurrences: stat.totalLogs,
        }))
            .sort((a, b) => b.occurrences - a.occurrences); // Sort by occurrences descending
    }, [userStats]);
    const columns = [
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
            render: (text) => _jsx("span", { className: 'user-id-text', children: text }),
        },
        {
            title: 'No. of Occurrences',
            dataIndex: 'occurrences',
            key: 'occurrences',
            width: 180,
            align: 'center',
            sorter: (a, b) => a.occurrences - b.occurrences,
            render: (count) => (_jsx("span", { className: 'occurrence-badge', children: new Intl.NumberFormat('en-US').format(count) })),
        },
    ];
    if (userStats.length === 0) {
        return (_jsx(Card, { className: 'user-stats-card', children: _jsx(Empty, { description: 'No logs uploaded yet', style: {
                    marginTop: '48px',
                    marginBottom: '48px',
                } }) }));
    }
    return (_jsxs(Card, { className: 'user-stats-card', children: [_jsx("h2", { className: 'stats-title', children: "User Log Statistics" }), _jsx(Table, { columns: columns, dataSource: tableData, pagination: {
                    pageSize: 10,
                    showSizeChanger: true,
                    showTotal: (total) => `Total Users: ${total}`,
                }, scroll: { x: 800 }, className: 'user-stats-table' })] }));
};
export default UserStatsTable;
//# sourceMappingURL=UserStatsTable.js.map