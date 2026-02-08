import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Card } from 'antd';
import ChatMessages from './ChatMessages';
import ChatInput from './ChatInput';
import '../styles/chat-interface.css';
export const ChatInterface = () => {
    return (_jsx(Card, { className: 'chat-interface-card', children: _jsxs("div", { className: 'chat-interface', children: [_jsxs("div", { className: 'chat-header', children: [_jsx("h2", { children: "\uD83E\uDD16 Log Assistant" }), _jsx("p", { children: "Ask me anything about your logs" })] }), _jsx("div", { className: 'chat-main', children: _jsx(ChatMessages, {}) }), _jsx("div", { className: 'chat-footer', children: _jsx(ChatInput, {}) })] }) }));
};
export default ChatInterface;
//# sourceMappingURL=ChatInterface.js.map