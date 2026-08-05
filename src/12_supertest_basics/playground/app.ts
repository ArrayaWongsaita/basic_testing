import express, { type Express } from "express";

export type ErrorResponse = {
  error: {
    code: string;
    message: string;
  };
};

export function createApp(): Express {
  const app = express();

  app.get("/health", (_request, response) => {
    response.status(200).json({ status: "ok" });
  });

  app.get("/version", (_request, response) => {
    response.set("X-API-Version", "1");
    response.status(200).json({ version: "1.0.0" });
  });

  app.use((_request, response) => {
    const body: ErrorResponse = {
      error: { code: "NOT_FOUND", message: "Route not found" },
    };
    response.status(404).json(body);
  });

  return app;
}
