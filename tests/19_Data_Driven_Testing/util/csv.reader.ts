import * as fs from 'fs';
import * as path from "path";

export interface TestDataRow {
    [key: string]: string;
}

export function readCSV(filePath: string): TestDataRow[] {

    let fullPath = path.resolve(filePath);
    let content = fs.readFileSync(fullPath, 'utf-8');
    let lines = content.trim().split('\n');

    // First Line is headers
    const headerLine = lines[0] ?? "";
    let headers = headerLine.split(",").map(h => h.trim());

    // Remaining Lines are data
    let data: TestDataRow[] = [];
    for (let i = 1; i < lines.length; i++) {
        let values = (lines[i] ?? "").split(',');
        let row: TestDataRow = {};
        for (let j = 0; j < headers.length; j++) {
            const key = (headers[j] ?? "").trim() || `col${j}`;
            const val = (values[j] ?? "").trim();
            row[key] = val;
        }
        data.push(row);

    }
    return data;


}