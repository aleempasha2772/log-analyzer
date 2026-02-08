// Web Worker for log parsing - handles large file processing
self.onmessage = async (event) => {
    const { fileContent, fileName } = event.data;
    try {
        const logs = parseLogContent(fileContent, fileName);
        self.postMessage({
            success: true,
            logs,
            totalLines: logs.length,
            error: null,
        });
    }
    catch (error) {
        self.postMessage({
            success: false,
            logs: [],
            error: error instanceof Error ? error.message : 'Unknown error',
        });
    }
};
function parseLogContent(content, fileName) {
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
                console.log(`✓ Worker: Extracted user ID: ${extractedUserId}`);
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
export {};
//# sourceMappingURL=logParser.worker.js.map