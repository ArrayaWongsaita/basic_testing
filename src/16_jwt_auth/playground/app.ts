import express, { type ErrorRequestHandler, type Express } from "express";
import { JWT_SECRET, requireJwt, type User } from "./auth.js";
import { InMemoryTaskRepository, type Task, type TaskRepository } from "./repository.js";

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

function userFrom(response: express.Response): User {
  return response.locals.user as User;
}

function titleFrom(value: unknown): string {
  if (typeof value !== "string" || value.trim() === "") {
    throw new AppError(400, "VALIDATION_ERROR", "Title is required");
  }
  return value.trim();
}

function completedFrom(value: unknown): boolean {
  if (typeof value !== "boolean") {
    throw new AppError(400, "VALIDATION_ERROR", "Completed must be boolean");
  }
  return value;
}

function visibleTo(user: User, task: Task): boolean {
  return user.role === "admin" || task.ownerId === user.id;
}

async function ownedTask(repository: TaskRepository, user: User, id: string): Promise<Task> {
  const task = await repository.findById(id);
  if (!task) throw new AppError(404, "TASK_NOT_FOUND", "Task not found");
  if (!visibleTo(user, task)) throw new AppError(403, "FORBIDDEN", "You cannot access this task");
  return task;
}

export function createApp(options: { repository?: TaskRepository; secret?: string } = {}): Express {
  const repository = options.repository ?? new InMemoryTaskRepository();
  const app = express();

  app.use(express.json());
  app.use(requireJwt(options.secret ?? JWT_SECRET));

  app.get("/tasks", async (_request, response, next) => {
    try {
      const user = userFrom(response);
      const tasks = await repository.list();
      response.status(200).json(user.role === "admin" ? tasks : tasks.filter((task) => task.ownerId === user.id));
    } catch (error) {
      next(error);
    }
  });

  app.get("/tasks/:id", async (request, response, next) => {
    try {
      response.status(200).json(await ownedTask(repository, userFrom(response), request.params.id));
    } catch (error) {
      next(error);
    }
  });

  app.post("/tasks", async (request, response, next) => {
    try {
      const body = request.body as Record<string, unknown>;
      const user = userFrom(response);
      const task = await repository.create({
        title: titleFrom(body.title),
        completed: body.completed === undefined ? false : completedFrom(body.completed),
        ownerId: user.id,
      });
      response.location(`/tasks/${task.id}`).status(201).json(task);
    } catch (error) {
      next(error);
    }
  });

  app.patch("/tasks/:id", async (request, response, next) => {
    try {
      const user = userFrom(response);
      await ownedTask(repository, user, request.params.id);
      const body = request.body as Record<string, unknown>;
      const patch: Partial<{ title: string; completed: boolean }> = {};
      if ("title" in body) patch.title = titleFrom(body.title);
      if ("completed" in body) patch.completed = completedFrom(body.completed);
      if (Object.keys(patch).length === 0) throw new AppError(400, "VALIDATION_ERROR", "At least one task field is required");
      const task = await repository.update(request.params.id, patch);
      if (!task) throw new AppError(404, "TASK_NOT_FOUND", "Task not found");
      response.status(200).json(task);
    } catch (error) {
      next(error);
    }
  });

  app.delete("/tasks/:id", async (request, response, next) => {
    try {
      await ownedTask(repository, userFrom(response), request.params.id);
      const deleted = await repository.delete(request.params.id);
      if (!deleted) throw new AppError(404, "TASK_NOT_FOUND", "Task not found");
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
