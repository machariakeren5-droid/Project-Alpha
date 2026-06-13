const PORT = Number(process.env.PORT ?? 4000);

export const env = {
  PORT: Number.isFinite(PORT) ? PORT : 4000,
  NODE_ENV: process.env.NODE_ENV ?? "development",
} as const;
