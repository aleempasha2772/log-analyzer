export declare function validateLogFile(file: File): {
    valid: boolean;
    error?: string;
};
export declare function isValidLogLine(line: string): boolean;
export declare function validateSearchQuery(query: string): {
    valid: boolean;
    error?: string;
};
export declare function validateDateRange(startDate: Date | null, endDate: Date | null): {
    valid: boolean;
    error?: string;
};
export declare function sanitizeInput(input: string): string;
//# sourceMappingURL=validators.d.ts.map