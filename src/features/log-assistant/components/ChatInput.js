import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useCallback } from 'react';
import { Input, Button, message } from 'antd';
import { SendOutlined, ClearOutlined } from '@ant-design/icons';
import useChatStore from '@stores/chatStore';
import useLogStore from '@stores/logStore';
import { generateId } from '@utils/formatters';
import '../styles/chat-input.css';
export const ChatInput = () => {
    const [inputValue, setInputValue] = useState('');
    const { addMessage, clearMessages, setLoading } = useChatStore();
    const { rawLogs, userStats, metrics } = useLogStore();
    const handleSendMessage = useCallback(async () => {
        if (!inputValue.trim()) {
            message.warning('Please enter a message');
            return;
        }
        if (rawLogs.length === 0) {
            message.error('Please upload a log file first');
            return;
        }
        // Add user message
        const userMessage = {
            id: generateId('msg_'),
            role: 'user',
            content: inputValue,
            timestamp: new Date(),
        };
        addMessage(userMessage);
        setInputValue('');
        setLoading(true);
        // Simulate AI response (in real implementation, this would call an API)
        setTimeout(() => {
            const response = generateAssistantResponse(inputValue, { rawLogs, userStats, metrics });
            const assistantMessage = {
                id: generateId('msg_'),
                role: 'assistant',
                content: response,
                timestamp: new Date(),
            };
            addMessage(assistantMessage);
            setLoading(false);
        }, 500);
    }, [inputValue, addMessage, setLoading, rawLogs, userStats, metrics]);
    const handleClearChat = useCallback(() => {
        clearMessages();
        setInputValue('');
        message.success('Chat cleared');
    }, [clearMessages]);
    const handleKeyPress = useCallback((e) => {
        if (e.key === 'Enter' && e.ctrlKey) {
            handleSendMessage();
        }
    }, [handleSendMessage]);
    return (_jsxs("div", { className: 'chat-input-container', children: [_jsx("div", { className: 'chat-input-wrapper', children: _jsx(Input.TextArea, { value: inputValue, onChange: (e) => setInputValue(e.target.value), onKeyPress: handleKeyPress, placeholder: 'Ask about your logs... (Ctrl+Enter to send)', rows: 3, className: 'chat-textarea' }) }), _jsxs("div", { className: 'chat-actions', children: [_jsx(Button, { type: 'primary', icon: _jsx(SendOutlined, {}), onClick: handleSendMessage, disabled: !inputValue.trim(), className: 'send-btn', children: "Send" }), _jsx(Button, { icon: _jsx(ClearOutlined, {}), onClick: handleClearChat, className: 'clear-btn', children: "Clear Chat" })] })] }));
};
// Helper function to generate assistant responses based on user queries
function generateAssistantResponse(query, data) {
    const { rawLogs, userStats, metrics } = data;
    const lowerQuery = query.toLowerCase();
    // Error rate query
    if (lowerQuery.includes('error rate') || lowerQuery.includes('errors')) {
        const errorCount = rawLogs.filter((log) => log.level === 'ERROR').length;
        const errorRate = metrics ? metrics.errorRate : (errorCount / rawLogs.length) * 100;
        return `📊 Error Rate Analysis:\n\n• Total Errors: ${errorCount}\n• Error Rate: ${errorRate.toFixed(2)}%\n• Total Logs: ${rawLogs.length}\n\nThis indicates ${errorRate < 5 ? 'good system health' : errorRate < 15 ? 'moderate issues' : 'significant problems'}.`;
    }
    // User query
    if (lowerQuery.includes('user=') || lowerQuery.includes('user ')) {
        const userMatch = query.match(/user[=\s]+([a-zA-Z0-9_\-]+)/i);
        if (userMatch) {
            const userId = userMatch[1];
            const userLog = userStats.find((u) => u.userId === userId);
            if (userLog) {
                return `👤 User ${userId} Statistics:\n\n• Total Logs: ${userLog.totalLogs}\n• Errors: ${userLog.errorCount}\n• Warnings: ${userLog.warningCount}\n• Info: ${userLog.infoCount}\n• Debug: ${userLog.debugCount}\n\nThis user has been active since ${userLog.firstSeen?.toLocaleDateString()}.`;
            }
        }
        return `❌ User not found in logs. Please check the user ID format.`;
    }
    // Common errors query
    if (lowerQuery.includes('common') || lowerQuery.includes('top errors') || lowerQuery.includes('most frequent')) {
        const errorLogs = rawLogs.filter((log) => log.level === 'ERROR');
        const errorCounts = {};
        errorLogs.forEach((log) => {
            errorCounts[log.message] = (errorCounts[log.message] || 0) + 1;
        });
        const topErrors = Object.entries(errorCounts)
            .sort((a, b) => b[1] - a[1])
            .slice(0, 3);
        return `🔴 Top Errors:\n\n${topErrors.map((e, i) => `${i + 1}. ${e[0]} (${e[1]} occurrences)`).join('\n')}\n\nThese are the most frequently occurring errors in your logs.`;
    }
    // Success rate query
    if (lowerQuery.includes('success') || lowerQuery.includes('success rate')) {
        const successCount = rawLogs.filter((log) => log.level === 'INFO' || log.level === 'DEBUG').length;
        const successRate = (successCount / rawLogs.length) * 100;
        return `✅ Success Rate:\n\n• Successful Operations: ${successCount}\n• Success Rate: ${successRate.toFixed(2)}%\n• Total Logs: ${rawLogs.length}\n\nYour system is operating at ${successRate > 95 ? 'excellent' : successRate > 80 ? 'good' : 'acceptable'} levels.`;
    }
    // Summary query
    if (lowerQuery.includes('summary') || lowerQuery.includes('overview') || lowerQuery.includes('total')) {
        return `📋 Log Summary:\n\n• Total Logs: ${rawLogs.length}\n• Total Users: ${userStats.length}\n• Error Rate: ${metrics?.errorRate?.toFixed(2) || 'N/A'}%\n• Warning Rate: ${metrics?.warningRate?.toFixed(2) || 'N/A'}%\n• Success Rate: ${metrics?.successRate?.toFixed(2) || 'N/A'}%\n\nYour logs contain data from ${userStats.length} unique users.`;
    }
    // Default response
    return `🤖 Log Assistant:\n\nI can help you analyze your logs! Try asking:\n• "What is the error rate?"\n• "Show me logs for [user ID]"\n• "What are the common errors?"\n• "What is the success rate?"\n• "Give me a summary"\n\nHow can I help you today?`;
}
export default ChatInput;
//# sourceMappingURL=ChatInput.js.map