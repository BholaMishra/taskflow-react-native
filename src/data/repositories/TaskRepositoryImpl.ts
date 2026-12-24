import { NewTask, Task } from '../../domain/entities/Task';
import { TaskRepository } from '../../domain/repositories/TaskRepository';
import { TaskLocalDataSource } from '../datasources/TaskLocalDataSource';
import { TaskRemoteDataSource } from '../datasources/TaskRemoteDataSource';
export class TaskRepositoryImpl implements TaskRepository {
  constructor(
    private readonly remote: TaskRemoteDataSource,
    private readonly local: TaskLocalDataSource,
  ) {}
  async getTasks(): Promise<Task[]> {
    try {
      const fresh = await this.remote.fetchTasks();
      await this.local.saveTasks(fresh);
      return fresh;
    } catch (error) {
      const cached = await this.local.getTasks();
      if (cached.length) return cached;
      throw error;
    }
  }
  async addTask(input: NewTask): Promise<Task> {
    const tasks = await this.local.getTasks();
    const task: Task = {
      id: -Date.now(),
      userId: 1,
      title: input.title.trim(),
      completed: false,
    };
    const updated = [task, ...tasks];
    await this.local.saveTasks(updated);
    return task;
  }
  async toggleTask(taskId: number): Promise<Task[]> {
    const tasks = await this.local.getTasks();
    const updated = tasks.map(task =>
      task.id === taskId ? { ...task, completed: !task.completed } : task,
    );
    await this.local.saveTasks(updated);
    return updated;
  }
}
