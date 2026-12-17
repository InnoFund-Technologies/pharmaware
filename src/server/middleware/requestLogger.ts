import {Request, Response, NextFunction} from "express";
import dayjs from "dayjs";
import chalk from "chalk";

type ChalkFunction = (text: string) => string;

interface LogEntry {
    timestamp: string;
    method: string;
    url: string;
    status: number;
    responseTime: string;
    userAgent: string;
    ip: string;
    body?: Record<string, unknown>;
}

interface StatusStyle {
    symbol: string;
    color: ChalkFunction;
}

export const requestLogger = (
    req: Request,
    res: Response,
    next: NextFunction
): void => {
    const startTime = Date.now();
    const originalEnd = res.end;

    res.on("error", (error) => {
        console.error(chalk.red("Response error:"), error);
        next(error);
    });

    (res as any).end = function (
        this: typeof res,
        chunk?: unknown,
        encoding?: BufferEncoding,
        cb?: () => void
    ): Response {
        try {
            const responseTime = Date.now() - startTime;
            const timestamp = dayjs().format("YYYY-MM-DD HH:mm:ss");

            const logEntry = createLogEntry(req, res, responseTime, timestamp);
            logFormattedEntry(logEntry);

            return originalEnd.call(this, chunk, encoding || "utf8", cb);
        } catch (error) {
            console.error(chalk.red("Error in request logger:"), error);
            next(error);
            return originalEnd.call(this, chunk, encoding || "utf8", cb);
        }
    };

    next();
};

function createLogEntry(
    req: Request,
    res: Response,
    responseTime: number,
    timestamp: string
): LogEntry {
    return {
        timestamp,
        method: req.method,
        // Password reset links carry their token in the URL
        url: (req.originalUrl || req.url).replace(/(reset-password(?:\/|\?token=))[^/?&]+/, "$1[REDACTED]"),
        status: res.statusCode,
        responseTime: `${responseTime}ms`,
        userAgent: req.headers["user-agent"] || "unknown",
        ip: getClientIp(req),
        body: shouldLogBody(req) ? sanitizeRequestBody(req.body) : undefined,
    };
}

function logFormattedEntry(entry: LogEntry): void {
    const {symbol, color} = getStatusStyle(entry.status);

    const log = [
        chalk.gray(entry.timestamp),
        "-",
        color(`${symbol} ${entry.status}`),
        "-",
        chalk.bold(entry.method),
        entry.url,
        "-",
        chalk.yellow(entry.responseTime),
    ];

    if (entry.body) {
        log.push("\n", chalk.gray("Body:"), JSON.stringify(entry.body, null, 2));
    }

    console.log(log.join(" "));
}

function getClientIp(req: Request): string {
    return req.ip || req.socket.remoteAddress || "unknown";
}

function shouldLogBody(req: Request): boolean {
    return req.method !== "GET" && Object.keys(req.body ?? {}).length > 0;
}

function sanitizeRequestBody(body: unknown): Record<string, unknown> | undefined {
    if (!body || typeof body !== "object" || Array.isArray(body)) return undefined;

    const sanitized: Record<string, unknown> = {...body};
    // Matches variants too, such as currentPassword and refreshToken
    const sensitive = /password|token|secret|authorization/i;

    Object.keys(sanitized).forEach((field) => {
        if (sensitive.test(field)) {
            sanitized[field] = "[REDACTED]";
        }
    });

    return sanitized;
}

function getStatusStyle(status: number): StatusStyle {
    if (status >= 500) {
        return {symbol: "✖", color: chalk.red};
    }
    if (status >= 400) {
        return {symbol: "⚠", color: chalk.yellow};
    }
    if (status >= 300) {
        return {symbol: "↪", color: chalk.cyan};
    }
    if (status >= 200) {
        return {symbol: "✔", color: chalk.green};
    }
    return {symbol: "•", color: chalk.white};
}
