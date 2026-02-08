import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useCallback } from 'react';
import { InboxOutlined } from '@ant-design/icons';
import { message, Progress } from 'antd';
import { useLogParser } from '../hooks/useLogParser';
import { validateLogFile } from '@utils/validators';
import useUIStore from '@stores/uiStore';
import useLogStore from '@stores/logStore';
import '../styles/file-dropzone.css';
export const FileDropzone = () => {
    const [isDragging, setIsDragging] = useState(false);
    const { parseFile } = useLogParser();
    const { setFileUploadModalVisible } = useUIStore();
    const { isProcessing, uploadProgress } = useLogStore();
    const handleDragOver = useCallback((e) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(true);
    }, []);
    const handleDragLeave = useCallback((e) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
    }, []);
    const handleDrop = useCallback(async (e) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
        const files = Array.from(e.dataTransfer.files);
        if (files.length === 0)
            return;
        const file = files[0];
        const validation = validateLogFile(file);
        if (!validation.valid) {
            message.error(validation.error);
            return;
        }
        try {
            message.loading({ content: `Processing ${file.name}...`, key: 'parsing' });
            await parseFile(file);
            message.success({ content: `Successfully parsed ${file.name}`, key: 'parsing' });
            setFileUploadModalVisible(false);
        }
        catch (error) {
            message.error({
                content: error instanceof Error ? error.message : 'Failed to parse file',
                key: 'parsing',
            });
        }
    }, [parseFile, setFileUploadModalVisible]);
    const handleFileSelect = useCallback(async (e) => {
        const files = Array.from(e.currentTarget.files || []);
        if (files.length === 0)
            return;
        const file = files[0];
        const validation = validateLogFile(file);
        if (!validation.valid) {
            message.error(validation.error);
            return;
        }
        try {
            message.loading({ content: `Processing ${file.name}...`, key: 'parsing' });
            await parseFile(file);
            message.success({ content: `Successfully parsed ${file.name}`, key: 'parsing' });
            setFileUploadModalVisible(false);
        }
        catch (error) {
            message.error({
                content: error instanceof Error ? error.message : 'Failed to parse file',
                key: 'parsing',
            });
        }
    }, [parseFile, setFileUploadModalVisible]);
    return (_jsxs("div", { className: `file-dropzone ${isDragging ? 'dragging' : ''}`, onDragOver: handleDragOver, onDragLeave: handleDragLeave, onDrop: handleDrop, children: [_jsxs("div", { className: 'dropzone-content', children: [_jsx(InboxOutlined, { className: 'dropzone-icon' }), _jsx("p", { className: 'dropzone-text', children: "Drag and drop your log file here" }), _jsx("p", { className: 'dropzone-hint', children: "or" }), _jsx("label", { htmlFor: 'file-input', className: 'dropzone-button', children: "Browse Files" }), _jsx("input", { id: 'file-input', type: 'file', accept: '.log,.txt,.text', onChange: handleFileSelect, style: { display: 'none' }, disabled: isProcessing })] }), isProcessing && (_jsxs("div", { className: 'processing-progress', children: [_jsx(Progress, { percent: uploadProgress, status: 'active', showInfo: false }), _jsx("p", { children: "Processing file..." })] })), _jsxs("div", { className: 'dropzone-info', children: [_jsx("p", { children: "Accepted formats: .log, .txt, .text" }), _jsx("p", { children: "Max file size: 50MB" })] })] }));
};
export default FileDropzone;
//# sourceMappingURL=FileDropzone.js.map