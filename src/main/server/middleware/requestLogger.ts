import { Request, Response, NextFunction } from "express";
import { format } from "date-fns";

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

export const requestLogger = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const startTime = Date.now();
  const originalEnd = res.end;

  // Add error handling
  res.on('error', (error) => {
    console.error('Response error:', error);
    next(error);
  });

  (res as any).end = function(
    this: typeof res,
    chunk?: unknown,
    encoding?: BufferEncoding,
    cb?: () => void
  ): Response {
    try {
      const responseTime = Date.now() - startTime;
      const timestamp = format(new Date(), "yyyy-MM-dd HH:mm:ss");

      const logEntry = createLogEntry(req, res, responseTime, timestamp);
      logFormattedEntry(logEntry);

      return originalEnd.call(this, chunk, encoding || 'utf8', cb);
    } catch (error) {
      console.error('Error in request logger:', error);
      next(error);
      return originalEnd.call(this, chunk, encoding || 'utf8', cb);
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
    url: req.originalUrl || req.url,
    status: res.statusCode,
    responseTime: `${responseTime}ms`,
    userAgent: req.headers["user-agent"] || "unknown",
    ip: getClientIp(req),
    body: shouldLogBody(req) ? sanitizeRequestBody(req.body) : undefined,
  };
}

function logFormattedEntry(entry: LogEntry): void {
  const statusColor = getStatusColor(entry.status);
  const colorReset = "\x1b[0m";

  console.log(
    `${entry.timestamp} - ` +
    `${statusColor}${entry.status}${colorReset} - ` +
    `${entry.method} ${entry.url} - ` +
    `${entry.responseTime}`
  );
}

function getClientIp(req: Request): string {
  return req.ip ||
    req.socket.remoteAddress ||
    "unknown";
}

function shouldLogBody(req: Request): boolean {
  return req.method !== "GET" && Object.keys(req.body).length > 0;
}

function sanitizeRequestBody(body: unknown): Record<string, unknown> | undefined {
  if (!body || typeof body !== "object" || Array.isArray(body)) return undefined;

  const sanitized: Record<string, unknown> = { ...body };
  const sensitiveFields = ["password", "token", "secret", "authorization"];

  sensitiveFields.forEach((field) => {
    if (field in sanitized) {
      sanitized[field] = "[REDACTED]";
    }
  });

  return sanitized;
}

function getStatusColor(status: number): string {
  const colorCodes = {
    red: "\x1b[31m",
    yellow: "\x1b[33m",
    cyan: "\x1b[36m",
    green: "\x1b[32m",
    white: "\x1b[37m",
  };

  if (status >= 500) return colorCodes.red;
  if (status >= 400) return colorCodes.yellow;
  if (status >= 300) return colorCodes.cyan;
  if (status >= 200) return colorCodes.green;
  return colorCodes.white;
}