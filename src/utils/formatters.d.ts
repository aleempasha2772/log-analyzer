export declare function formatBytes(bytes: number): string;
export declare function formatDate(date: Date | string, format?: 'short' | 'long' | 'iso'): string;
export declare function formatTime(ms: number): string;
export declare function formatPercentage(value: number, decimals?: number): string;
export declare function highlight(text: string, query: string): string[];
export declare function escapeRegExp(string: string): string;
export declare function debounce<T extends (...args: any[]) => any>(func: T, wait: number): (...args: Parameters<T>) => void;
export declare function throttle<T extends (...args: any[]) => any>(func: T, limit: number): (...args: Parameters<T>) => void;
export declare function clamp(value: number, min: number, max: number): number;
export declare function groupBy<T, K extends string | number | symbol>(arr: T[], key: (item: T) => K): Record<K, T[]>;
export declare function unique<T>(arr: T[], key?: (item: T) => any): T[];
export declare function generateId(prefix?: string): string;
//# sourceMappingURL=formatters.d.ts.map