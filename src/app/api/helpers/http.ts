import { NextResponse } from 'next/server';

// Success envelope shape
export type SuccessResponse<T = unknown> = {
  success: true;
  data: T;
  message?: string;
};

// RFC 7807 Problem Details shape (extended with optional code and errors)
export type ProblemDetails = {
  type?: string; // A URI reference that identifies the problem type
  title: string; // Short, human-readable summary of the problem type
  status: number; // HTTP status code
  detail?: string; // Human-readable explanation specific to this occurrence
  instance?: string; // A URI reference that identifies the specific occurrence
  code?: string; // Application-specific error code
  errors?: Record<string, string[]> | Record<string, string>; // Validation or field errors
};

export function ok<T = Record<string, never>>(data?: T, init?: number | ResponseInit, message?: string) {
  const response: SuccessResponse<T extends undefined ? Record<string, never> : T> = {
    success: true,
    data: (data ?? ({} as any)),
    ...(message ? { message } : {}),
  };

  const status = typeof init === 'number' ? init : (init as ResponseInit | undefined)?.status ?? 200;
  const initObj: ResponseInit = typeof init === 'number' ? { status } : { ...(init as any), status };

  return NextResponse.json(response, initObj);
}

export function created<T = Record<string, never>>(data?: T, message?: string) {
  return ok<T>(data, 201, message);
}

export function noContent() {
  return new NextResponse(null, { status: 204 });
}

export function problem(details: ProblemDetails) {
  const { status, ...rest } = details;
  return new NextResponse(JSON.stringify({ ...rest, status }), {
    status: status || 500,
    headers: { 'Content-Type': 'application/problem+json' },
  });
}
