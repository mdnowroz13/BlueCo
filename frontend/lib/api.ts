import axios from 'axios';
import { apiMetrics, errorReporter, logger } from './observability';

export const API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001/api'
).replace(/\/+$/, '');

if (process.env.NODE_ENV === 'development') {
  logger.info('[PlayGrid API] baseURL configured', { url: API_BASE_URL });
}

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: false,
});

// ─── Request Interceptor: Auth + Tenant + Timing ────────────────────────
api.interceptors.request.use((config) => {
  // Start timing
  (config as any).__startTime = Date.now();

  if (typeof window !== 'undefined') {
    // Auth token injection
    const token = localStorage.getItem('playgrid_token');
    if (token) config.headers.Authorization = `Bearer ${token}`;

    // Multi-tenant safety: inject tenant context from stored user session
    // Backend uses JWT for tenant scoping, but this header provides defense-in-depth
    try {
      const userRaw = localStorage.getItem('playgrid_user');
      if (userRaw) {
        const user = JSON.parse(userRaw);
        if (user.academyId) {
          config.headers['X-Tenant-Id'] = user.academyId;
        }
      }
    } catch {
      // Silent: malformed user data shouldn't block requests
    }
  }
  return config;
});

// ─── ApiError: Normalized Error Class ───────────────────────────────────
export class ApiError extends Error {
  public status: number;
  public data: any;
  public isPermissionError: boolean;
  public isNetworkError: boolean;
  public isTimeout: boolean;

  constructor(message: string, status: number = 500, data: any = null) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.data = data;
    this.isPermissionError = status === 403;
    this.isNetworkError = status === 0;
    this.isTimeout = message.includes('timeout');
  }
}

// ─── Response Interceptor: Error Normalization + Metrics ────────────────
api.interceptors.response.use(
  (response) => {
    // Record API timing on success
    const startTime = (response.config as any).__startTime;
    if (startTime) {
      apiMetrics.record({
        url: response.config.url || '',
        method: (response.config.method || 'get').toUpperCase(),
        durationMs: Date.now() - startTime,
        status: response.status,
      });
    }
    return response;
  },
  (error) => {
    const requestUrl = String(error.config?.url || '');
    const method = String(error.config?.method || 'get').toUpperCase();
    const isLoginRequest = requestUrl.includes('/auth/login');
    const status = error.response?.status || 0;

    // Record API timing on failure
    const startTime = (error.config as any)?.__startTime;
    if (startTime) {
      apiMetrics.record({ url: requestUrl, method, durationMs: Date.now() - startTime, status });
    }

    // Auth failures handling
    if (typeof window !== 'undefined' && !isLoginRequest && [401, 403].includes(status)) {
      if (status === 401) {
        localStorage.removeItem('playgrid_token');
        localStorage.removeItem('playgrid_user');
        localStorage.removeItem('playgrid_role');
        localStorage.removeItem('playgrid_permissions');
        localStorage.removeItem('isAuthenticated');
        document.cookie = 'pg_role=; Max-Age=0; path=/';
        document.cookie = 'pg_token=; Max-Age=0; path=/';
        document.cookie = 'pg_permissions=; Max-Age=0; path=/';
        window.location.href = '/login';
      }
      // 403: Do NOT redirect. Let ErrorBoundary/component handle Access Denied UI.
    }

    // Standardized Error Normalization
    let message = 'An unexpected error occurred.';
    if (error.code === 'ECONNABORTED') {
      message = 'Request timed out. Please check your connection and try again.';
    } else if (!error.response) {
      message = 'Network error. Please check your internet connection.';
    } else if (error.response?.data?.message) {
      message = error.response.data.message;
    } else if (error.message) {
      message = error.message;
    }

    const normalizedError = new ApiError(message, status, error.response?.data);

    // Report to observability
    errorReporter.capture(normalizedError, `API ${method} ${requestUrl}`, {
      status,
      responseData: error.response?.data,
    });

    return Promise.reject(normalizedError);
  },
);

export default api;
