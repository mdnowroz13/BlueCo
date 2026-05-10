/**
 * Frontend Observability Foundation
 *
 * Lightweight structured logging, API timing, and error reporting.
 * Designed to be swapped with Sentry/DataDog/LogRocket later without changing call sites.
 */

type LogLevel = 'debug' | 'info' | 'warn' | 'error';

interface LogEntry {
  level: LogLevel;
  message: string;
  context?: Record<string, any>;
  timestamp: string;
}

const LOG_LEVELS: Record<LogLevel, number> = { debug: 0, info: 1, warn: 2, error: 3 };

const MIN_LEVEL: LogLevel = process.env.NODE_ENV === 'production' ? 'warn' : 'debug';

class Logger {
  private buffer: LogEntry[] = [];
  private readonly MAX_BUFFER = 100;

  private shouldLog(level: LogLevel): boolean {
    return LOG_LEVELS[level] >= LOG_LEVELS[MIN_LEVEL];
  }

  private emit(level: LogLevel, message: string, context?: Record<string, any>) {
    if (!this.shouldLog(level)) return;

    const entry: LogEntry = {
      level,
      message,
      context,
      timestamp: new Date().toISOString(),
    };

    this.buffer.push(entry);
    if (this.buffer.length > this.MAX_BUFFER) this.buffer.shift();

    // Console output in development
    if (process.env.NODE_ENV !== 'production') {
      const consoleFn = level === 'error' ? console.error : level === 'warn' ? console.warn : console.log;
      consoleFn(`[${level.toUpperCase()}] ${message}`, context || '');
    }

    // Future: send to external service (Sentry, DataDog, etc.)
  }

  debug(message: string, context?: Record<string, any>) { this.emit('debug', message, context); }
  info(message: string, context?: Record<string, any>) { this.emit('info', message, context); }
  warn(message: string, context?: Record<string, any>) { this.emit('warn', message, context); }
  error(message: string, context?: Record<string, any>) { this.emit('error', message, context); }

  /** Retrieve buffered log entries (useful for debugging/support tickets) */
  getBuffer(): LogEntry[] { return [...this.buffer]; }
  clearBuffer() { this.buffer = []; }
}

export const logger = new Logger();

// ─── API Timing ─────────────────────────────────────────────────────────

interface TimingEntry {
  url: string;
  method: string;
  durationMs: number;
  status: number;
  timestamp: string;
}

class ApiMetrics {
  private timings: TimingEntry[] = [];
  private readonly MAX_TIMINGS = 50;

  record(entry: Omit<TimingEntry, 'timestamp'>) {
    const full = { ...entry, timestamp: new Date().toISOString() };
    this.timings.push(full);
    if (this.timings.length > this.MAX_TIMINGS) this.timings.shift();

    if (entry.durationMs > 3000) {
      logger.warn(`Slow API call: ${entry.method} ${entry.url} took ${entry.durationMs}ms`, entry);
    }
  }

  getTimings(): TimingEntry[] { return [...this.timings]; }

  getAverageMs(): number {
    if (!this.timings.length) return 0;
    return Math.round(this.timings.reduce((sum, t) => sum + t.durationMs, 0) / this.timings.length);
  }
}

export const apiMetrics = new ApiMetrics();

// ─── Error Reporter ─────────────────────────────────────────────────────

interface ErrorReport {
  error: Error;
  context: string;
  metadata?: Record<string, any>;
}

class ErrorReporter {
  private reports: ErrorReport[] = [];

  capture(error: Error, context: string, metadata?: Record<string, any>) {
    this.reports.push({ error, context, metadata });
    logger.error(`[${context}] ${error.message}`, { ...metadata, stack: error.stack });

    // Future: Sentry.captureException(error, { extra: { context, ...metadata } });
  }

  getReports(): ErrorReport[] { return [...this.reports]; }
}

export const errorReporter = new ErrorReporter();

// ─── Mutation Failure Tracker ───────────────────────────────────────────

interface MutationFailure {
  endpoint: string;
  method: string;
  error: string;
  timestamp: string;
}

class MutationTracker {
  private failures: MutationFailure[] = [];

  recordFailure(endpoint: string, method: string, error: string) {
    this.failures.push({ endpoint, method, error, timestamp: new Date().toISOString() });
    logger.error('Mutation failed', { endpoint, method, error });
  }

  getFailures(): MutationFailure[] { return [...this.failures]; }
  getFailureRate(windowMs = 60_000): number {
    const cutoff = Date.now() - windowMs;
    return this.failures.filter((f) => new Date(f.timestamp).getTime() > cutoff).length;
  }
}

export const mutationTracker = new MutationTracker();
