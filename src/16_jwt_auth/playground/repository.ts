export type Task = {
  id: string;
  title: string;
  completed: boolean;
  ownerId: string;
};

export type TaskRepository = {
  list(): Promise<Task[]>;
  findById(id: string): Promise<Task | null>;
  create(input: Omit<Task, "id">): Promise<Task>;
  update(id: string, patch: Partial<Pick<Task, "title" | "completed">>): Promise<Task | null>;
  delete(id: string): Promise<boolean>;
};

export const seedTasks: Task[] = [
  { id: "task-1", title: "Read the brief", completed: false, ownerId: "u1" },
  { id: "task-2", title: "Write the test", completed: true, ownerId: "u2" },
];

function copyTask(task: Task): Task {
  return { ...task };
}

export class InMemoryTaskRepository implements TaskRepository {
  private readonly tasks: Task[];
  private nextId: number;

  constructor(seed: Task[] = seedTasks) {
    this.tasks = seed.map(copyTask);
    this.nextId = seed.reduce((highest, task) => {
      const number = Number(task.id.replace("task-", ""));
      return Number.isFinite(number) ? Math.max(highest, number + 1) : highest;
    }, 1);
  }

  async list(): Promise<Task[]> {
    return this.tasks.map(copyTask);
  }

  async findById(id: string): Promise<Task | null> {
    const task = this.tasks.find((candidate) => candidate.id === id);
    return task ? copyTask(task) : null;
  }

  async create(input: Omit<Task, "id">): Promise<Task> {
    const task: Task = { ...input, id: `task-${this.nextId}` };
    this.nextId += 1;
    this.tasks.push(task);
    return copyTask(task);
  }

  async update(id: string, patch: Partial<Pick<Task, "title" | "completed">>): Promise<Task | null> {
    const task = this.tasks.find((candidate) => candidate.id === id);
    if (!task) return null;
    Object.assign(task, patch);
    return copyTask(task);
  }

  async delete(id: string): Promise<boolean> {
    const index = this.tasks.findIndex((candidate) => candidate.id === id);
    if (index === -1) return false;
    this.tasks.splice(index, 1);
    return true;
  }
}
