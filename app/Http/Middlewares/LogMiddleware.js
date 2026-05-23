import fs from 'node:fs/promises';
import path from 'node:path';

const LOG_FILE_PATH = path.resolve(process.cwd(), 'storage', 'logs', 'log.txt');

export default async function LogMiddleware(request, response, next) {
    const timestamp = new Date().toISOString();
    const method = request.method;
    const route = request.path;
    const logLine = `[${timestamp}] ${method} :: ${route}`;

    try {
        await fs.mkdir(path.dirname(LOG_FILE_PATH), { recursive: true });
        await fs.appendFile(LOG_FILE_PATH, `${logLine}\n`);
        next();
    } catch (error) {
        next(error);
    }
}
