import { httpClient } from '../api/httpClient';
import { Task } from '../../domain/entities/Task';
export class TaskRemoteDataSource {
  async fetchTasks(): Promise<Task[]> {
    const response = await httpClient.get<Task[]>('/todos', {
      params: { _limit: 50 },
    });
    return response.data;
  }
}
