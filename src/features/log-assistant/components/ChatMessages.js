import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useRef } from 'react';
import { Spin, Empty } from 'antd';
import { RobotOutlined, UserOutlined } from '@ant-design/icons';
import useChatStore from '@stores/chatStore';
import '../styles/chat-messages.css';
export const ChatMessages = () => {
    const { messages, isLoading } = useChatStore();
    const messagesEndRef = useRef(null);
    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };
    useEffect(() => {
        scrollToBottom();
    }, [messages]);
    if (messages.length === 0 && !isLoading) {
        return (_jsxs("div", { className: 'chat-empty', children: [_jsx(Empty, { description: 'Start a conversation', style: {
                        marginTop: '60px',
                    } }), _jsxs("div", { className: 'chat-suggestions', children: [_jsx("p", { className: 'suggestions-title', children: "Try asking:" }), _jsxs("ul", { className: 'suggestions-list', children: [_jsx("li", { children: "\uD83D\uDCCA Show me logs for user=abc123" }), _jsx("li", { children: "\uD83D\uDD0D What are the most common errors?" }), _jsx("li", { children: "\uD83D\uDCC8 What is the error rate?" }), _jsx("li", { children: "\u23F0 Show me logs from the last hour" })] })] })] }));
    }
    return (_jsxs("div", { className: 'chat-messages-container', children: [messages.map((message) => (_jsxs("div", { className: `message message-${message.role}`, children: [_jsx("div", { className: 'message-icon', children: message.role === 'user' ? _jsx(UserOutlined, {}) : _jsx(RobotOutlined, {}) }), _jsxs("div", { className: 'message-content', children: [_jsx("p", { className: `message-text message-${message.role}`, children: message.content }), message.isLoading && _jsx(Spin, { size: 'small', style: { marginTop: '8px' } }), _jsx("span", { className: 'message-time', children: message.timestamp.toLocaleTimeString() })] })] }, message.id))), isLoading && (_jsxs("div", { className: 'message message-assistant', children: [_jsx("div", { className: 'message-icon', children: _jsx(RobotOutlined, {}) }), _jsx("div", { className: 'message-content', children: _jsx(Spin, { size: 'small' }) })] })), _jsx("div", { ref: messagesEndRef })] }));
};
export default ChatMessages;
//# sourceMappingURL=ChatMessages.js.map