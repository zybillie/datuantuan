export interface ApiResponse<T = unknown> {
  success: boolean;
  error_code: number;
  error_msg: string;
  result: T;
}

export function ok<T>(result: T): ApiResponse<T> {
  return {
    success: true,
    error_code: 0,
    error_msg: '',
    result,
  };
}

export function fail(errorCode: number, errorMsg: string): ApiResponse<null> {
  return {
    success: false,
    error_code: errorCode,
    error_msg: errorMsg,
    result: null,
  };
}

export function parsePageParams(query: Record<string, unknown>) {
  const page = Math.max(1, Number(query.page || query.page_no || 1) || 1);
  const pageSize = Math.min(100, Math.max(1, Number(query.pageSize || query.page_size || 20) || 20));
  return { page, pageSize, offset: (page - 1) * pageSize };
}
