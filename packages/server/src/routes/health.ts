import { Router } from "express";
import type { HealthResponse } from "@alpha/shared";

export const healthRouter = Router();

healthRouter.get("/", (_req, res) => {
  const body: HealthResponse = {
    status: "ok",
    service: "project-alpha-api",
    timestamp: new Date().toISOString(),
  };
  res.json(body);
});
