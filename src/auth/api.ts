export interface User {
  id: string;
  email: string;
}

export interface ClubMember {
  id: string;
  email: string;
  role: string;
}

export interface Club {
  id: string;
  name: string;
  ownerId: string;
  members: ClubMember[];
}

export class ApiError extends Error {
  constructor(public status: number, message: string) {
    super(message);
  }
}

export async function api<T>(path: string, method = "GET", body?: unknown): Promise<T> {
  const response = await fetch(`/api${path}`, {
    method,
    credentials: "same-origin",
    headers: {
      "X-Requested-With": "DartGames",
      ...(body === undefined ? {} : { "Content-Type": "application/json" }),
    },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  if (!response.ok) {
    let message = response.status === 401 ? "Please sign in or check your credentials." : `Request failed (${response.status}).`;
    const contentType = response.headers.get("content-type") ?? "";
    if (contentType.includes("json")) {
      const data = await response.json();
      message = data.error || (data.errors && Object.values(data.errors).flat().join(" ")) || data.detail || message;
    }
    throw new ApiError(response.status, message);
  }
  if (response.status === 204) return undefined as T;
  return response.json() as Promise<T>;
}
