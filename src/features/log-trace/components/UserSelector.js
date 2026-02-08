import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useMemo, useCallback, useState } from 'react';
import { Select, Empty, Button } from 'antd';
import useLogStore from '@stores/logStore';
import LogService from '@services/logService';
import { debounce } from '@utils/formatters';
import '../styles/user-selector.css';
export const UserSelector = () => {
    const { rawLogs, selectedUserId, setSelectedUserId, applyFilters } = useLogStore();
    const [searchValue, setSearchValue] = useState('');
    const uniqueUsers = useMemo(() => {
        // Use LogService to get filtered user IDs (excludes unknown/invalid users)
        const users = LogService.getUniqueUsers(rawLogs);
        console.log(`📊 UserSelector - Raw logs: ${rawLogs.length}, Unique valid users: ${users.length}`, users);
        return users.filter((user) => !searchValue || user.toLowerCase().includes(searchValue.toLowerCase()));
    }, [rawLogs, searchValue]);
    const handleSearch = useCallback(debounce((value) => {
        setSearchValue(value);
    }, 300), []);
    const handleChange = useCallback((value) => {
        setSelectedUserId(value);
        applyFilters();
    }, [setSelectedUserId, applyFilters]);
    const handleClear = useCallback(() => {
        setSelectedUserId(null);
        setSearchValue('');
        applyFilters();
    }, [setSelectedUserId, applyFilters]);
    return (_jsxs("div", { className: 'user-selector-container', children: [_jsx("label", { className: 'user-selector-label', children: "Filter by User ID" }), _jsx("div", { className: 'user-selector-input', children: _jsx(Select, { placeholder: 'Select User ID or search...', allowClear: true, showSearch: true, onSearch: handleSearch, onChange: handleChange, value: selectedUserId, style: { width: '100%' }, options: uniqueUsers.map((user) => ({
                        label: user,
                        value: user,
                    })), notFoundContent: _jsx(Empty, { description: 'No users found', style: { margin: '8px 0' } }), filterOption: false }) }), selectedUserId && (_jsx(Button, { type: 'text', danger: true, size: 'small', onClick: handleClear, className: 'user-selector-clear', children: "Clear Filter" }))] }));
};
export default UserSelector;
//# sourceMappingURL=UserSelector.js.map