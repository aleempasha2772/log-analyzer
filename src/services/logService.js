// Simple log parser - real implementation would be more robust
export class LogService {
    /**
     * Parse raw log file content into structured LogEntry objects
     */
    /**
     * Parse raw log file content into structured LogEntry objects
     */
    static parseLogContent(content, fileName) {
        const lines = content.split('\n').filter((line) => line.trim());
        const logs = [];
        lines.forEach((line, index) => {
            const logId = `${fileName}-${index}`;
            let parsed = {
                id: logId,
                rawLine: line,
                parsedAt: new Date(),
                timestamp: new Date(),
                level: 'INFO',
                userId: 'unknown',
                message: line,
                source: fileName,
            };
            // Extract user ID from user=XXXXX format (highest priority)
            // Matches: user=abc123, user=a1f4g5, etc.
            const userMatch = line.match(/user=([a-zA-Z0-9_\-]+)/i);
            if (userMatch && userMatch[1]) {
                const extractedUserId = userMatch[1].trim();
                // Filter out invalid/system user IDs
                if (extractedUserId &&
                    extractedUserId !== 'UNKNOWN' &&
                    extractedUserId !== 'unknown' &&
                    !extractedUserId.startsWith('[Thread-') &&
                    !extractedUserId.startsWith('[DefaultQuartz') &&
                    !extractedUserId.startsWith('[MsSessionInvalidator')) {
                    parsed.userId = extractedUserId;
                    console.log(`✓ Extracted user ID: ${extractedUserId} from line: ${line.substring(0, 100)}`);
                }
            }
            // Extract log level (ERROR, WARNING, INFO, DEBUG, CRITICAL)
            const levelMatch = line.match(/\b(ERROR|WARN|WARNING|INFO|DEBUG|CRITICAL|FATAL)\b/i);
            if (levelMatch) {
                const levelStr = levelMatch[1].toUpperCase();
                // Normalize WARN to WARNING
                parsed.level = (levelStr === 'WARN' ? 'WARNING' : levelStr);
            }
            // Extract timestamp - ISO 8601 format: 2024-01-15T10:30:45.123Z
            const isoMatch = line.match(/(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{3})?Z?)/);
            if (isoMatch) {
                try {
                    parsed.timestamp = new Date(isoMatch[1]);
                }
                catch {
                    // Use default timestamp
                }
            }
            else {
                // Try standard format: 2024-01-15 10:30:45
                const standardMatch = line.match(/(\d{4}-\d{2}-\d{2}\s+\d{2}:\d{2}:\d{2})/);
                if (standardMatch) {
                    try {
                        parsed.timestamp = new Date(standardMatch[1]);
                    }
                    catch {
                        // Use default timestamp
                    }
                }
            }
            // Create unique ID with user ID
            parsed.id = `${fileName}-${index}-${parsed.userId}`;
            logs.push(parsed);
        });
        return logs;
    }
    /**
     * Calculate statistics from parsed logs
     */
    static calculateUserStats(logs) {
        const userMap = new Map();
        logs.forEach((log) => {
            if (!userMap.has(log.userId)) {
                userMap.set(log.userId, {
                    userId: log.userId,
                    totalLogs: 0,
                    errorCount: 0,
                    warningCount: 0,
                    debugCount: 0,
                    infoCount: 0,
                    firstSeen: log.timestamp,
                    lastSeen: log.timestamp,
                });
            }
            const stat = userMap.get(log.userId);
            stat.totalLogs++;
            stat.lastSeen = new Date(Math.max(stat.lastSeen.getTime(), log.timestamp.getTime()));
            stat.firstSeen = new Date(Math.min(stat.firstSeen.getTime(), log.timestamp.getTime()));
            switch (log.level) {
                case 'ERROR':
                    stat.errorCount++;
                    break;
                case 'WARNING':
                    stat.warningCount++;
                    break;
                case 'DEBUG':
                    stat.debugCount++;
                    break;
                case 'INFO':
                    stat.infoCount++;
                    break;
            }
        });
        return Array.from(userMap.values()).sort((a, b) => b.totalLogs - a.totalLogs);
    }
    /**
     * Calculate dashboard metrics from logs
     */
    static calculateMetrics(logs) {
        const now = new Date();
        const oneDayAgo = new Date(now.getTime() - 24 * 60 * 60 * 1000);
        const logsInRange = logs.filter((log) => log.timestamp >= oneDayAgo && log.timestamp <= now);
        const levelCounts = {
            DEBUG: 0,
            INFO: 0,
            WARNING: 0,
            ERROR: 0,
            CRITICAL: 0,
        };
        logsInRange.forEach((log) => {
            levelCounts[log.level]++;
        });
        const total = logsInRange.length || 1;
        const successCount = (levelCounts.DEBUG + levelCounts.INFO) || 1;
        return {
            totalLogs: total,
            uniqueUsers: new Set(logsInRange.map((l) => l.userId)).size,
            errorRate: (levelCounts.ERROR / total) * 100,
            warningRate: (levelCounts.WARNING / total) * 100,
            debugRate: (levelCounts.DEBUG / total) * 100,
            successRate: (successCount / total) * 100,
            avgResponseTime: 125, // Placeholder
            peakLoadTime: new Date(),
            timeRange: {
                start: oneDayAgo,
                end: now,
            },
        };
    }
    /**
     * Get unique users from logs (excluding invalid/system user IDs)
     */
    static getUniqueUsers(logs) {
        const validUserIds = new Set(logs
            .map((log) => log.userId)
            .filter((userId) => userId &&
            userId !== 'unknown' &&
            userId !== 'UNKNOWN' &&
            !userId.startsWith('[Thread-') &&
            !userId.startsWith('[DefaultQuartz') &&
            !userId.startsWith('[MsSessionInvalidator')));
        return Array.from(validUserIds).sort();
    }
    /**
     * Search logs with query
     */
    static searchLogs(logs, query) {
        if (!query)
            return logs;
        const q = query.toLowerCase();
        return logs.filter((log) => log.message.toLowerCase().includes(q) ||
            log.userId.toLowerCase().includes(q) ||
            log.source?.toLowerCase().includes(q) ||
            log.level.toLowerCase().includes(q));
    }
    /**
     * Filter logs by level
     */
    static filterByLevel(logs, level) {
        const levels = Array.isArray(level) ? level : [level];
        return logs.filter((log) => levels.includes(log.level));
    }
    /**
     * Group logs by a specific field
     */
    static groupLogs(logs, key) {
        const groups = new Map();
        logs.forEach((log) => {
            const groupKey = log[key];
            if (!groups.has(groupKey)) {
                groups.set(groupKey, []);
            }
            groups.get(groupKey).push(log);
        });
        return groups;
    }
}
export default LogService;
//# sourceMappingURL=logService.js.map