import type { ParsedLog } from 'src/types/log.types';
export declare const useLogParser: () => {
    parseFile: (file: File) => Promise<ParsedLog[]>;
    parseLargeFile: (file: File, chunkSize?: number) => Promise<ParsedLog[]>;
};
//# sourceMappingURL=useLogParser.d.ts.map