/**
 * Types shared between the server and the web client.
 * Importing from "@alpha/shared" keeps the API contract in one place,
 * so a change here surfaces as a type error on both sides.
 */

export interface HealthResponse {
  status: "ok";
  service: string;
  timestamp: string;
}

export interface ApiError {
  error: string;
}
