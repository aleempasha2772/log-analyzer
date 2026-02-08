export function formatBytes(bytes) {
    if (bytes === 0)
        return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
}
export function formatDate(date, format = 'iso') {
    const d = typeof date === 'string' ? new Date(date) : date;
    if (format === 'iso') {
        return d.toISOString();
    }
    if (format === 'short') {
        return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
    }
    return d.toLocaleString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
    });
}
export function formatTime(ms) {
    if (ms < 1000)
        return `${ms}ms`;
    if (ms < 60000)
        return `${(ms / 1000).toFixed(1)}s`;
    if (ms < 3600000)
        return `${(ms / 60000).toFixed(1)}m`;
    return `${(ms / 3600000).toFixed(1)}h`;
}
export function formatPercentage(value, decimals = 1) {
    return `${(value * 100).toFixed(decimals)}%`;
}
export function highlight(text, query) {
    if (!query)
        return [text];
    const parts = text.split(new RegExp(`(${escapeRegExp(query)})`, 'gi'));
    return parts;
}
export function escapeRegExp(string) {
    return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
export function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}
export function throttle(func, limit) {
    let inThrottle;
    return function (...args) {
        if (!inThrottle) {
            func(...args);
            inThrottle = true;
            setTimeout(() => (inThrottle = false), limit);
        }
    };
}
export function clamp(value, min, max) {
    return Math.min(Math.max(value, min), max);
}
export function groupBy(arr, key) {
    const result = {};
    arr.forEach((item) => {
        const k = key(item);
        if (!result[k])
            result[k] = [];
        result[k].push(item);
    });
    return result;
}
export function unique(arr, key) {
    const seen = new Set();
    return arr.filter((item) => {
        const k = key ? key(item) : item;
        if (seen.has(k))
            return false;
        seen.add(k);
        return true;
    });
}
export function generateId(prefix = '') {
    return prefix + Math.random().toString(36).substr(2, 9);
}
//# sourceMappingURL=formatters.js.map