const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001/api";

async function post(path: string, payload: object): Promise<unknown> {
  let response: Response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
  } catch {
    throw new Error("Could not reach the server. Check your connection and try again.");
  }

  const body = await response.json().catch(() => null);
  if (!response.ok) {
    // NestJS returns `message` as a string or, for validation errors, a list.
    const message = (body as { message?: string | string[] } | null)?.message;
    throw new Error(
      (Array.isArray(message) ? message.join(" ") : message) ||
        "Something went wrong. Please try again.",
    );
  }
  return body;
}

export function loginRequest(payload: { email: string; password: string }) {
  return post("/auth/login", payload);
}

export function registerRequest(payload: {
  fullName: string;
  email: string;
  password: string;
}) {
  return post("/auth/register", payload);
}
