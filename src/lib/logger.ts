type LogLevel = "debug" | "info" | "warn" | "error" | "fatal";

interface LogEntry {
  level: LogLevel;
  message: string;
  timestamp: string;
  context?: Record<string, unknown>;
  error?: { message: string; stack?: string };
}

const LOG_LEVEL_PRIORITY: Record<LogLevel, number> = {
  debug: 0,
  info: 1,
  warn: 2,
  error: 3,
  fatal: 4,
};

const COLOR_MAP: Record<LogLevel, string> = {
  debug: "\x1b[36m", // cyan
  info: "\x1b[32m",  // green
  warn: "\x1b[33m",  // yellow
  error: "\x1b[31m", // red
  fatal: "\x1b[35m", // magenta
};

const RESET = "\x1b[0m";
const GRAY = "\x1b[90m";

function getMinLogLevel(): LogLevel {
  const envLevel = process.env.LOG_LEVEL?.toLowerCase() as LogLevel | undefined;
  if (envLevel && envLevel in LOG_LEVEL_PRIORITY) {
    return envLevel;
  }
  return process.env.NODE_ENV === "production" ? "info" : "debug";
}

function shouldLog(level: LogLevel): boolean {
  return LOG_LEVEL_PRIORITY[level] >= LOG_LEVEL_PRIORITY[getMinLogLevel()];
}

function serializeError(error: unknown): { message: string; stack?: string } | undefined {
  if (error == null) return undefined;
  if (error instanceof Error) {
    return { message: error.message, stack: error.stack };
  }
  if (typeof error === "string") {
    return { message: error };
  }
  try {
    return { message: JSON.stringify(error) };
  } catch {
    return { message: String(error) };
  }
}

function formatTimestamp(): string {
  return new Date().toISOString();
}

function formatPretty(entry: LogEntry): string {
  const { level, message, timestamp, context, error } = entry;
  const color = COLOR_MAP[level];
  const levelStr = level.toUpperCase().padEnd(5);
  const ts = timestamp.replace("T", " ").replace("Z", "");

  let output = `${GRAY}${ts}${RESET} ${color}${levelStr}${RESET} ${message}`;

  if (context && Object.keys(context).length > 0) {
    output += ` ${GRAY}${JSON.stringify(context)}${RESET}`;
  }

  if (error) {
    output += `\n  ${color}└─ ${error.message}${RESET}`;
    if (error.stack) {
      const stackLines = error.stack.split("\n").slice(1, 6).join("\n    ");
      output += `\n    ${GRAY}${stackLines}${RESET}`;
    }
  }

  return output;
}

function formatJSON(entry: LogEntry): string {
  const output: Record<string, unknown> = {
    level: entry.level,
    message: entry.message,
    timestamp: entry.timestamp,
  };

  if (entry.context && Object.keys(entry.context).length > 0) {
    output.context = entry.context;
  }

  if (entry.error) {
    output.error = entry.error;
  }

  return JSON.stringify(output);
}

function formatEntry(entry: LogEntry): string {
  if (process.env.NODE_ENV === "production") {
    return formatJSON(entry);
  }
  return formatPretty(entry);
}

function getOutputForLevel(level: LogLevel): (...args: unknown[]) => void {
  if (level === "fatal" || level === "error") return console.error;
  if (level === "warn") return console.warn;
  return console.log;
}

class Logger {
  private context: Record<string, unknown> = {};

  withContext(ctx: Record<string, unknown>): Logger {
    const child = new Logger();
    child.context = { ...this.context, ...ctx };
    return child;
  }

  private emit(
    level: LogLevel,
    message: string,
    context?: Record<string, unknown>,
    error?: unknown
  ): void {
    if (!shouldLog(level)) return;

    const mergedContext = { ...this.context, ...context };
    const hasContext = Object.keys(mergedContext).length > 0;

    const entry: LogEntry = {
      level,
      message,
      timestamp: formatTimestamp(),
      context: hasContext ? mergedContext : undefined,
      error: serializeError(error),
    };

    const output = formatEntry(entry);
    const logFn = getOutputForLevel(level);
    logFn(output);

    if (level === "fatal") {
      process.exit(1);
    }
  }

  debug(message: string, context?: Record<string, unknown>): void {
    this.emit("debug", message, context);
  }

  info(message: string, context?: Record<string, unknown>): void {
    this.emit("info", message, context);
  }

  warn(message: string, context?: Record<string, unknown>): void {
    this.emit("warn", message, context);
  }

  error(message: string, error?: unknown, context?: Record<string, unknown>): void {
    this.emit("error", message, context, error);
  }

  fatal(message: string, error?: unknown, context?: Record<string, unknown>): void {
    this.emit("fatal", message, context, error);
  }
}

export const logger = new Logger();
export type { LogLevel, LogEntry };
