/**
 * Audit Logger Utility
 * Logs important events and API requests for security and monitoring
 */

export enum LogLevel {
  INFO = 'INFO',
  WARN = 'WARN',
  ERROR = 'ERROR',
  SECURITY = 'SECURITY',
}

export enum EventType {
  API_REQUEST = 'API_REQUEST',
  FORM_SUBMISSION = 'FORM_SUBMISSION',
  RATE_LIMIT_EXCEEDED = 'RATE_LIMIT_EXCEEDED',
  VALIDATION_ERROR = 'VALIDATION_ERROR',
  SECURITY_VIOLATION = 'SECURITY_VIOLATION',
  ERROR = 'ERROR',
}

interface LogEntry {
  timestamp: string;
  level: LogLevel;
  eventType: EventType;
  message: string;
  metadata?: Record<string, any>;
  ip?: string;
  userAgent?: string;
}

class Logger {
  private isDevelopment = process.env.NODE_ENV === 'development';

  /**
   * Create a structured log entry
   */
  private createLogEntry(
    level: LogLevel,
    eventType: EventType,
    message: string,
    metadata?: Record<string, any>,
    request?: Request
  ): LogEntry {
    return {
      timestamp: new Date().toISOString(),
      level,
      eventType,
      message,
      metadata: this.sanitizeMetadata(metadata),
      ip: request ? this.getClientIP(request) : undefined,
      userAgent: request ? request.headers.get('user-agent') || undefined : undefined,
    };
  }

  /**
   * Get client IP address from request
   */
  private getClientIP(request: Request): string {
    const forwardedFor = request.headers.get('x-forwarded-for');
    const realIP = request.headers.get('x-real-ip');

    if (forwardedFor) {
      return forwardedFor.split(',')[0].trim();
    }

    return realIP || 'unknown';
  }

  /**
   * Sanitize metadata to remove sensitive information
   */
  private sanitizeMetadata(metadata?: Record<string, any>): Record<string, any> | undefined {
    if (!metadata) return undefined;

    const sanitized = { ...metadata };
    const sensitiveFields = ['password', 'token', 'apiKey', 'secret', 'authorization'];

    const recursiveSanitize = (obj: any): any => {
      if (typeof obj !== 'object' || obj === null) return obj;

      const result: any = Array.isArray(obj) ? [] : {};

      for (const key in obj) {
        const lowerKey = key.toLowerCase();
        if (sensitiveFields.some(field => lowerKey.includes(field))) {
          result[key] = '[REDACTED]';
        } else if (typeof obj[key] === 'object' && obj[key] !== null) {
          result[key] = recursiveSanitize(obj[key]);
        } else {
          result[key] = obj[key];
        }
      }

      return result;
    };

    return recursiveSanitize(sanitized);
  }

  /**
   * Format log entry for console output
   */
  private formatConsoleLog(entry: LogEntry): string {
    const emoji = {
      [LogLevel.INFO]: '📘',
      [LogLevel.WARN]: '⚠️',
      [LogLevel.ERROR]: '❌',
      [LogLevel.SECURITY]: '🔒',
    };

    return `${emoji[entry.level]} [${entry.timestamp}] ${entry.level} - ${entry.eventType}: ${entry.message}`;
  }

  /**
   * Write log entry
   */
  private writeLog(entry: LogEntry): void {
    // In development, log to console
    if (this.isDevelopment) {
      console.log(this.formatConsoleLog(entry));
      if (entry.metadata) {
        console.log('Metadata:', entry.metadata);
      }
    }

    // In production, you would send to a logging service
    // Examples: Sentry, LogRocket, DataDog, CloudWatch, etc.
    if (!this.isDevelopment) {
      // TODO: Send to your logging service
      // Example: sentryLogger.log(entry);
      console.log(JSON.stringify(entry));
    }
  }

  /**
   * Log API request
   */
  logAPIRequest(
    endpoint: string,
    method: string,
    status: number,
    duration: number,
    request: Request,
    metadata?: Record<string, any>
  ): void {
    const level = status >= 400 ? LogLevel.ERROR : LogLevel.INFO;
    const entry = this.createLogEntry(
      level,
      EventType.API_REQUEST,
      `${method} ${endpoint} - ${status} (${duration}ms)`,
      {
        endpoint,
        method,
        status,
        duration,
        ...metadata,
      },
      request
    );

    this.writeLog(entry);
  }

  /**
   * Log form submission
   */
  logFormSubmission(
    formType: string,
    success: boolean,
    request: Request,
    metadata?: Record<string, any>
  ): void {
    const entry = this.createLogEntry(
      success ? LogLevel.INFO : LogLevel.ERROR,
      EventType.FORM_SUBMISSION,
      `Form submission: ${formType} - ${success ? 'Success' : 'Failed'}`,
      {
        formType,
        success,
        ...metadata,
      },
      request
    );

    this.writeLog(entry);
  }

  /**
   * Log rate limit exceeded
   */
  logRateLimitExceeded(endpoint: string, request: Request): void {
    const entry = this.createLogEntry(
      LogLevel.SECURITY,
      EventType.RATE_LIMIT_EXCEEDED,
      `Rate limit exceeded for ${endpoint}`,
      { endpoint },
      request
    );

    this.writeLog(entry);
  }

  /**
   * Log validation error
   */
  logValidationError(
    field: string,
    error: string,
    request: Request,
    metadata?: Record<string, any>
  ): void {
    const entry = this.createLogEntry(
      LogLevel.WARN,
      EventType.VALIDATION_ERROR,
      `Validation error: ${field} - ${error}`,
      {
        field,
        error,
        ...metadata,
      },
      request
    );

    this.writeLog(entry);
  }

  /**
   * Log security violation
   */
  logSecurityViolation(
    violation: string,
    request: Request,
    metadata?: Record<string, any>
  ): void {
    const entry = this.createLogEntry(
      LogLevel.SECURITY,
      EventType.SECURITY_VIOLATION,
      `Security violation: ${violation}`,
      metadata,
      request
    );

    this.writeLog(entry);
  }

  /**
   * Log general error
   */
  logError(
    error: Error,
    context: string,
    request?: Request,
    metadata?: Record<string, any>
  ): void {
    const entry = this.createLogEntry(
      LogLevel.ERROR,
      EventType.ERROR,
      `${context}: ${error.message}`,
      {
        errorName: error.name,
        errorStack: error.stack,
        context,
        ...metadata,
      },
      request
    );

    this.writeLog(entry);
  }

  /**
   * Log info message
   */
  info(message: string, metadata?: Record<string, any>): void {
    const entry = this.createLogEntry(LogLevel.INFO, EventType.API_REQUEST, message, metadata);
    this.writeLog(entry);
  }

  /**
   * Log warning message
   */
  warn(message: string, metadata?: Record<string, any>): void {
    const entry = this.createLogEntry(LogLevel.WARN, EventType.API_REQUEST, message, metadata);
    this.writeLog(entry);
  }
}

// Export singleton instance
export const logger = new Logger();
