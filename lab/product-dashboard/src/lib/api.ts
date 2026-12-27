import axios from "axios";

export const api = axios.create({ baseURL: "http://localhost:4000" });

export function unwrap<T>(body: unknown): T {
  return (body as { data: T }).data;
}

export function getErrorMessage(err: unknown): string {
  if (axios.isAxiosError(err)) {
    if (!err.response) return "Cannot reach the server";
    const msg = err.response.data?.message;
    return Array.isArray(msg) ? msg.join(", ") : (msg ?? "Something went wrong");
  }
  return "Unexpected error";
}
