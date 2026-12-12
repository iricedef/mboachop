import { z } from "zod";

// Errors
export class HttpError extends Error {
  readonly status: number;

  constructor(url: string, status: number) {
    super(`GET ${url} answered ${status}`);
    this.name = "HttpError";
    this.status = status;
  }
}

export class InvalidBodyError extends Error {
  constructor(url: string, why: string) {
    super(`GET ${url} sent an invalid body:\n${why}`);
    this.name = "InvalidBodyError";
  }
}

// Typed fetch
export async function fetchJson<T>(
  url: string,
  schema: z.ZodType<T>,
  fetchFn: typeof fetch = fetch,
): Promise<T> {
  const response = await fetchFn(url, {
    headers: { Accept: "application/json" },
  });

  if (!response.ok) {
    throw new HttpError(url, response.status);
  }

  let body: unknown;

  try {
    body = await response.json();
  } catch {
    throw new InvalidBodyError(url, "it is not JSON");
  }

  const result = schema.safeParse(body);

  if (!result.success) {
    throw new InvalidBodyError(url, z.prettifyError(result.error));
  }

  return result.data;
}