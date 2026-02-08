export function validateLogFile(file) {
    const maxSize = 50 * 1024 * 1024; // 50MB
    const acceptedTypes = ['.log', '.txt', '.text'];
    if (file.size > maxSize) {
        return {
            valid: false,
            error: `File size exceeds 50MB limit. Current size: ${(file.size / 1024 / 1024).toFixed(2)}MB`,
        };
    }
    const extension = '.' + file.name.split('.').pop()?.toLowerCase();
    if (!acceptedTypes.includes(extension)) {
        return {
            valid: false,
            error: `Invalid file type. Only ${acceptedTypes.join(', ')} files are accepted.`,
        };
    }
    return { valid: true };
}
export function isValidLogLine(line) {
    // Basic validation - at least some structure
    if (!line || line.trim().length === 0)
        return false;
    // Check for common log patterns
    const hasTimestamp = /\d{2}:\d{2}:\d{2}/.test(line) || /\d{4}-\d{2}-\d{2}/.test(line);
    const hasLevel = /\[(DEBUG|INFO|WARNING|ERROR|CRITICAL)\]/i.test(line) || /\(DEBUG|INFO|WARNING|ERROR|CRITICAL\)/i.test(line);
    // Accept if has timestamp OR level OR reasonable length
    return hasTimestamp || hasLevel || line.length > 20;
}
export function validateSearchQuery(query) {
    if (query.length > 1000) {
        return { valid: false, error: 'Search query is too long (max 1000 characters)' };
    }
    // Check for invalid regex if user tries regex
    if (query.startsWith('/') && query.endsWith('/')) {
        try {
            new RegExp(query.slice(1, -1));
            return { valid: true };
        }
        catch (e) {
            return { valid: false, error: 'Invalid regex pattern' };
        }
    }
    return { valid: true };
}
export function validateDateRange(startDate, endDate) {
    if (!startDate || !endDate) {
        return { valid: true }; // Allow partial ranges
    }
    if (startDate > endDate) {
        return { valid: false, error: 'Start date cannot be after end date' };
    }
    const thirtyDaysInMs = 30 * 24 * 60 * 60 * 1000;
    if (endDate.getTime() - startDate.getTime() > thirtyDaysInMs) {
        return { valid: false, error: 'Date range cannot exceed 30 days' };
    }
    return { valid: true };
}
export function sanitizeInput(input) {
    return input
        .trim()
        .replace(/[<>]/g, '') // Remove potential HTML tags
        .slice(0, 1000); // Limit length
}
//# sourceMappingURL=validators.js.map