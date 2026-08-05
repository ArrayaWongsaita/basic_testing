import express, { type ErrorRequestHandler, type Express } from "express";
import { InMemoryTaskRepository, type TaskRepository } from "./repository.js";

class AppError extends Error {
  constructor(
    readonly statusCode: number,
    readonly code: string,
    message: string,
  ) {
    super(message);
  }
}

function errorBody(code: string, message: string) {
  return { error: { code, message } };
}

function validateTitle(value: unknown): string {
  if (typeof value !== "string" || value.trim() === "") {
    throw new AppError(400, "VALIDATION_ERROR", "Title is required");
  }
  return value.trim();
}

function validateCompleted(value: unknown): boolean {
  if (typeof value !== "boolean") {
    throw new AppError(400, "VALIDATION_ERROR", "Completed must be boolean");
  }
  return value;
}

export function createApp(options: { repository?: TaskRepository } = {}): Express {
  const repository = options.repository ?? new InMemoryTaskRepository();
  const app = express();

  app.use(express.json());

  app.get("/tasks", async (_request, response, next) => {
    try {
      response.status(200).json(await repository.list());
    } catch (error) {
      next(error);
    }
  });

  app.get("/tasks/:id", async (request, response, next) => {
    try {
      const task = await repository.findById(request.params.id);
      if (!task) {
        response.status(404).json(errorBody("TASK_NOT_FOUND", "Task not found"));
        return;
      }
      response.status(200).json(task);
    } catch (error) {
      next(error);
    }
  });

  app.post("/tasks", async (request, response, next) => {
    try {
      const body = request.body as Record<string, unknown>;
      const task = await repository.create({
        title: validateTitle(body.title),
        completed: body.completed === undefined ? false : validateCompleted(body.completed),
        ownerId: typeof body.ownerId === "string" ? body.ownerId : "u1",
      });
      response.location(`/tasks/${task.id}`).status(201).json(task);
    } catch (error) {
      next(error);
    }
  });

  app.patch("/tasks/:id", async (request, response, next) => {
    try {
      const body = request.body as Record<string, unknown>;
      const patch: Partial<{ title: string; completed: boolean }> = {};
      if ("title" in body) patch.title = validateTitle(body.title);
      if ("completed" in body) patch.completed = validateCompleted(body.completed);
      if (Object.keys(patch).length === 0) {
        throw new AppError(400, "VALIDATION_ERROR", "At least one task field is required");
      }

      const task = await repository.update(request.params.id, patch);
      if (!task) {
        response.status(404).json(errorBody("TASK_NOT_FOUND", "Task not found"));
        return;
      }
      response.status(200).json(task);
    } catch (error) {
      next(error);
    }
  });

  app.delete("/tasks/:id", async (request, response, next) => {
    try {
      const deleted = await repository.delete(request.params.id);
      if (!deleted) {
        response.status(404).json(errorBody("TASK_NOT_FOUND", "Task not found"));
        return;
      }
      response.status(204).send();
    } catch (error) {
      next(error);
    }
  });

  app.use((_request, response) => {
    response.status(404).json(errorBody("NOT_FOUND", "Route not found"));
  });

  const errorHandler: ErrorRequestHandler = (error, _request, response, _next) => {
    if (error instanceof AppError) {
      response.status(error.statusCode).json(errorBody(error.code, error.message));
      return;
    }
    response.status(500).json(errorBody("DEPENDENCY_UNAVAILABLE", "A dependency is unavailable"));
  };
  app.use(errorHandler);

  return app;
}
