export class MetricsCalculator {
    /**
     * Calculate error rate percentage
     */
    static calculateErrorRate(logs) {
        if (logs.length === 0)
            return 0;
        const errorCount = logs.filter((log) => log.level === 'ERROR' || log.level === 'CRITICAL').length;
        return (errorCount / logs.length) * 100;
    }
    /**
     * Calculate success rate percentage
     */
    static calculateSuccessRate(logs) {
        if (logs.length === 0)
            return 0;
        const successCount = logs.filter((log) => log.level === 'DEBUG' || log.level === 'INFO').length;
        return (successCount / logs.length) * 100;
    }
    /**
     * Calculate warning rate percentage
     */
    static calculateWarningRate(logs) {
        if (logs.length === 0)
            return 0;
        const warningCount = logs.filter((log) => log.level === 'WARNING').length;
        return (warningCount / logs.length) * 100;
    }
    /**
     * Get count of logs by level
     */
    static getCountByLevel(logs) {
        const counts = {
            DEBUG: 0,
            INFO: 0,
            WARNING: 0,
            ERROR: 0,
            CRITICAL: 0,
        };
        logs.forEach((log) => {
            counts[log.level]++;
        });
        return counts;
    }
    /**
     * Calculate peak activity time
     */
    static calculatePeakActivityTime(logs) {
        if (logs.length === 0)
            return null;
        const timeMap = new Map();
        logs.forEach((log) => {
            const hour = Math.floor(log.timestamp.getTime() / 3600000);
            timeMap.set(hour, (timeMap.get(hour) || 0) + 1);
        });
        let peakHour = 0;
        let maxCount = 0;
        timeMap.forEach((count, hour) => {
            if (count > maxCount) {
                maxCount = count;
                peakHour = hour;
            }
        });
        return new Date(peakHour * 3600000);
    }
    /**
     * Calculate average response time (mock - would need response time data)
     */
    static calculateAvgResponseTime(logs) {
        // This is a mock implementation
        // In real scenario, would extract response times from logs
        return Math.random() * 500 + 50; // Random between 50-550ms
    }
    /**
     * Get most common error message
     */
    static getMostCommonError(logs) {
        const errorLogs = logs.filter((log) => log.level === 'ERROR');
        if (errorLogs.length === 0)
            return null;
        const messageMap = new Map();
        errorLogs.forEach((log) => {
            messageMap.set(log.message, (messageMap.get(log.message) || 0) + 1);
        });
        let mostCommon = '';
        let maxCount = 0;
        messageMap.forEach((count, message) => {
            if (count > maxCount) {
                maxCount = count;
                mostCommon = message;
            }
        });
        return mostCommon || null;
    }
    /**
     * Calculate time spent per user
     */
    static getTimeSpentPerUser(logs) {
        const userTimeMap = new Map();
        logs.forEach((log) => {
            const existing = userTimeMap.get(log.userId);
            if (!existing) {
                userTimeMap.set(log.userId, { first: log.timestamp, last: log.timestamp });
            }
            else {
                if (log.timestamp < existing.first) {
                    existing.first = log.timestamp;
                }
                if (log.timestamp > existing.last) {
                    existing.last = log.timestamp;
                }
            }
        });
        const result = {};
        userTimeMap.forEach(({ first, last }, userId) => {
            result[userId] = (last.getTime() - first.getTime()) / 1000; // in seconds
        });
        return result;
    }
}
export default MetricsCalculator;
//# sourceMappingURL=metricsCalculator.js.map