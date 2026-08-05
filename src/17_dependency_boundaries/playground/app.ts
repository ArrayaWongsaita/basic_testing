import express, { type ErrorRequestHandler, type Express } from "express";
import { JWT_SECRET, requireJwt, type User } from "./auth.js";
import { InMemoryTaskRepository, type Task, type TaskRepository } from "./repository.js";

class AppError extends Error {
  constructor(readonly statusCode: number, readonly code: string, message: string) {
    super(message);
  }
}

function errorBody(code: string, message: string) {
  return { error: { code, message } };
}

function userFrom(response: express.Response): User {
  return response.locals.user as User;
}

async function accessibleTask(repository: TaskRepository, user: User, id: string): Promise<Task> {
  const task = await repository.findById(id);
  if (!task) throw new AppError(404, "TASK_NOT_FOUND", "Task not found");
  if (user.role !== "admin" && task.ownerId !== user.id) throw new AppError(403, "FORBIDDEN", "You cannot access this task");
  return task;
}

export function createApp(options: { repository?: TaskRepository; secret?: string } = {}): Express {
  const repository = options.repository ?? new InMemoryTaskRepository();
  const app = express();

  app.use(express.json());
  app.use(requireJwt(options.secret ?? JWT_SECRET));

  app.get("/tasks/:id", async (request, response, next) => {
    try {
      response.status(200).json(await accessibleTask(repository, userFrom(response), request.params.id));
    } catch (error) {
      next(error);
    }
  });

  app.post("/tasks", async (request, response, next) => {
    try {
      const body = request.body as Record<string, unknown>;
      if (typeof body.title !== "string" || body.title.trim() === "") {
        throw new AppError(400, "VALIDATION_ERROR", "Title is required");
      }
      const user = userFrom(response);
      const completed = body.completed === undefined ? false : body.completed;
      if (typeof completed !== "boolean") {
        throw new AppError(400, "VALIDATION_ERROR", "Completed must be boolean");
      }
      const task = await repository.create({
        title: body.title.trim(),
        completed,
        ownerId: user.id,
      });
      response.location(`/tasks/${task.id}`).status(201).json(task);
    } catch (error) {
      next(error);
    }
  });

  app.delete("/tasks/:id", async (request, response, next) => {
    try {
      await accessibleTask(repository, userFrom(response), request.params.id);
      if (!(await repository.delete(request.params.id))) throw new AppError(404, "TASK_NOT_FOUND", "Task not found");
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
