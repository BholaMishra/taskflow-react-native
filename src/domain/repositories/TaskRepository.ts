import { NewTask, Task } from '../entities/Task';
export interface TaskRepository {
  getTasks(): Promise<Task[]>;
  addTask(input: NewTask): Promise<Task>;
  toggleTask(taskId: number): Promise<Task[]>;
}
