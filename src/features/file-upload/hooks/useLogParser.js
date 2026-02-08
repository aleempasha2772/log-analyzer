import { useCallback } from 'react';
import useLogStore from '@stores/logStore';
import LogService from '@services/logService';
export const useLogParser = () => {
    const { setRawLogs, setParsedLogs, setUserStats, setMetrics, setProcessing, setError } = useLogStore();
    const parseFile = useCallback(async (file) => {
        setProcessing(true);
        setError(null);
        try {
            // Check if Web Worker is available, otherwise use main thread
            const content = await file.text();
            // Use Web Worker if available
            if (typeof Worker !== 'undefined') {
                return new Promise((resolve, reject) => {
                    const worker = new Worker(new URL('@utils/logParser.worker.ts', import.meta.url), { type: 'module' });
                    worker.onmessage = (event) => {
                        const { success, logs, error } = event.data;
                        if (success) {
                            setParsedLogs(logs);
                            setRawLogs(logs);
                            // Calculate analytics
                            const stats = LogService.calculateUserStats(logs);
                            const metrics = LogService.calculateMetrics(logs);
                            setUserStats(stats);
                            setMetrics(metrics);
                            setProcessing(false);
                            worker.terminate();
                            resolve(logs);
                        }
                        else {
                            setError(error);
                            setProcessing(false);
                            worker.terminate();
                            reject(new Error(error));
                        }
                    };
                    worker.onerror = (error) => {
                        setError(error.message);
                        setProcessing(false);
                        worker.terminate();
                        reject(error);
                    };
                    worker.postMessage({
                        fileContent: content,
                        fileName: file.name,
                    });
                });
            }
            else {
                // Fallback to main thread parsing
                const logs = LogService.parseLogContent(content, file.name);
                setParsedLogs(logs);
                setRawLogs(logs);
                const stats = LogService.calculateUserStats(logs);
                const metrics = LogService.calculateMetrics(logs);
                setUserStats(stats);
                setMetrics(metrics);
                setProcessing(false);
                return logs;
            }
        }
        catch (error) {
            const message = error instanceof Error ? error.message : 'Failed to parse log file';
            setError(message);
            setProcessing(false);
            throw error;
        }
    }, [setRawLogs, setParsedLogs, setUserStats, setMetrics, setProcessing, setError]);
    const parseLargeFile = useCallback(async (file, chunkSize = 1024 * 1024) => {
        setProcessing(true);
        setError(null);
        try {
            const allLogs = [];
            let offset = 0;
            while (offset < file.size) {
                const chunk = file.slice(offset, offset + chunkSize);
                const content = await chunk.text();
                const logs = LogService.parseLogContent(content, file.name);
                allLogs.push(...logs);
                offset += chunkSize;
            }
            setParsedLogs(allLogs);
            setRawLogs(allLogs);
            const stats = LogService.calculateUserStats(allLogs);
            const metrics = LogService.calculateMetrics(allLogs);
            setUserStats(stats);
            setMetrics(metrics);
            setProcessing(false);
            return allLogs;
        }
        catch (error) {
            const message = error instanceof Error ? error.message : 'Failed to parse log file';
            setError(message);
            setProcessing(false);
            throw error;
        }
    }, [setRawLogs, setParsedLogs, setUserStats, setMetrics, setProcessing, setError]);
    return { parseFile, parseLargeFile };
};
//# sourceMappingURL=useLogParser.js.map