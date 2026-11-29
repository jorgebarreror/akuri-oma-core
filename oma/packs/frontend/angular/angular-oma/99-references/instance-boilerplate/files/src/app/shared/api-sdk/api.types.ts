/** Transport-level types shared by every api-sdk controller. */

/** A page of results (list endpoints). */
export interface Page<T> {
  items: T[];
  total: number;
  page: number;
  size: number;
}

/** Normalized error surfaced by the sdk (the interceptor/error handler may map HTTP errors to it). */
export interface ApiError {
  status: number;
  message: string;
  details?: unknown;
}
