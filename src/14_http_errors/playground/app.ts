import express, { type ErrorRequestHandler, type Express } from "express";

type ErrorResponse = {
  error: {
    code: string;
    message: string;
  };
};

class ValidationError extends Error {
  readonly code = "VALIDATION_ERROR";
  readonly statusCode = 400;
}

function errorResponse(code: string, message: string): ErrorResponse {
  return { error: { code, message } };
}

export function createApp(options: { failTaskLoad?: boolean } = {}): Express {
  const app = express();

  app.use(express.json());

  app.get("/tasks", async (_request, response) => {
    if (options.failTaskLoad) {
      throw new Error("simulated dependency failure");
    }

    response.status(200).json([
      { id: "task-1", title: "Read the brief", completed: false, ownerId: "u1" },
    ]);
  });

  app.post("/tasks", (request, response) => {
    const body = request.body as Record<string, unknown>;

    if (typeof body.title !== "string" || body.title.trim() === "") {
      throw new ValidationError("Title is required");
    }

    response.status(201).json({
      id: "task-1",
      title: body.title.trim(),
      completed: body.completed ?? false,
      ownerId: "u1",
    });
  });

  app.use((_request, response) => {
    response.status(404).json(errorResponse("NOT_FOUND", "Route not found"));
  });

  const errorHandler: ErrorRequestHandler = (error, _request, response, _next) => {
    const candidate = error as {
      code?: string;
      message?: string;
      status?: number;
      statusCode?: number;
      type?: string;
    };

    if (candidate.code === "VALIDATION_ERROR") {
      response.status(400).json(errorResponse("VALIDATION_ERROR", candidate.message ?? "Request is invalid"));
      return;
    }

    if (candidate.status === 400 || candidate.statusCode === 400 || candidate.type === "entity.parse.failed") {
      response.status(400).json(errorResponse("VALIDATION_ERROR", "Request body is invalid"));
      return;
    }

    response.status(500).json(errorResponse("DEPENDENCY_UNAVAILABLE", "A dependency is unavailable"));
  };

  app.use(errorHandler);

  return app;
}
