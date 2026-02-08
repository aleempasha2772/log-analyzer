import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import React, { useMemo, useState } from 'react';
import { Input, Button, Tooltip } from 'antd';
import { SearchOutlined, ClearOutlined } from '@ant-design/icons';
import useLogStore from '@stores/logStore';
import { debounce } from '@utils/formatters';
import '../styles/log-search.css';
export const LogSearch = () => {
    const { setSearchQuery, searchQuery, applyFilters, rawLogs } = useLogStore();
    const [inputValue, setInputValue] = useState(searchQuery);
    const [isRegex, setIsRegex] = useState(false);
    const handleSearch = React.useMemo(() => debounce((value) => {
        setSearchQuery(value);
        applyFilters();
    }, 300), [setSearchQuery, applyFilters]);
    const handleInputChange = (e) => {
        const value = e.target.value;
        setInputValue(value);
        handleSearch(value);
    };
    const handleClear = () => {
        setInputValue('');
        setSearchQuery('');
        applyFilters();
    };
    const handleRegexToggle = () => {
        setIsRegex(!isRegex);
    };
    const resultCount = useMemo(() => {
        if (!searchQuery)
            return rawLogs.length;
        const q = searchQuery.toLowerCase();
        return rawLogs.filter((log) => log.message.toLowerCase().includes(q) ||
            log.userId.toLowerCase().includes(q) ||
            log.source?.toLowerCase().includes(q)).length;
    }, [rawLogs, searchQuery]);
    return (_jsxs("div", { className: 'log-search-container', children: [_jsxs("div", { className: 'log-search-header', children: [_jsx("label", { className: 'log-search-label', children: "Search Logs" }), _jsxs("span", { className: 'log-search-result-count', children: [resultCount, " results"] })] }), _jsxs("div", { className: 'log-search-input-group', children: [_jsx(Input, { placeholder: 'Search by message, user, or source...', value: inputValue, onChange: handleInputChange, prefix: _jsx(SearchOutlined, {}), allowClear: false, className: 'log-search-input' }), _jsx(Button, { type: 'text', icon: _jsx(ClearOutlined, {}), onClick: handleClear, className: 'log-search-clear-btn', title: 'Clear search' })] }), _jsx("div", { className: 'log-search-options', children: _jsx(Tooltip, { title: 'Support regex patterns like /pattern/i', children: _jsx(Button, { size: 'small', type: isRegex ? 'primary' : 'default', onClick: handleRegexToggle, className: 'log-search-regex-btn', children: "Regex" }) }) })] }));
};
export default LogSearch;
//# sourceMappingURL=LogSearch.js.map