import express, { type Express } from "express";

export type Task = {
  id: string;
  title: string;
  completed: boolean;
  ownerId: string;
};

type ErrorResponse = {
  error: {
    code: string;
    message: string;
  };
};

const seedTasks: Task[] = [
  { id: "task-1", title: "Read the brief", completed: false, ownerId: "u1" },
  { id: "task-2", title: "Write the test", completed: true, ownerId: "u2" },
];

function errorResponse(code: string, message: string): ErrorResponse {
  return { error: { code, message } };
}

export function createApp(): Express {
  const tasks = seedTasks.map((task) => ({ ...task }));
  const app = express();

  app.use(express.json());

  app.get("/tasks", (request, response) => {
    const completed = request.query.completed;
    const visibleTasks =
      typeof completed === "string" && (completed === "true" || completed === "false")
        ? tasks.filter((task) => task.completed === (completed === "true"))
        : tasks;

    response.status(200).json(visibleTasks);
  });

  app.get("/tasks/:id", (request, response) => {
    const task = tasks.find((candidate) => candidate.id === request.params.id);

    if (!task) {
      response.status(404).json(errorResponse("TASK_NOT_FOUND", "Task not found"));
      return;
    }

    response.status(200).json(task);
  });

  app.post("/tasks", (request, response) => {
    const body = request.body as Record<string, unknown>;
    const title = body.title;
    const completed = body.completed ?? false;

    if (typeof title !== "string" || title.trim() === "") {
      response.status(400).json(errorResponse("VALIDATION_ERROR", "Title is required"));
      return;
    }

    if (typeof completed !== "boolean") {
      response.status(400).json(errorResponse("VALIDATION_ERROR", "Completed must be boolean"));
      return;
    }

    const task: Task = {
      id: `task-${tasks.length + 1}`,
      title: title.trim(),
      completed,
      ownerId: typeof body.ownerId === "string" ? body.ownerId : "u1",
    };
    tasks.push(task);

    response.location(`/tasks/${task.id}`).status(201).json(task);
  });

  app.use((_request, response) => {
    response.status(404).json(errorResponse("NOT_FOUND", "Route not found"));
  });

  return app;
}
