import AsyncStorage from '@react-native-async-storage/async-storage';
import { Task } from '../../domain/entities/Task';
const TASKS_KEY = '@taskflow/tasks/v1';
export class TaskLocalDataSource {
  async getTasks(): Promise<Task[]> {
    const raw = await AsyncStorage.getItem(TASKS_KEY);
    if (!raw) return [];
    try {
      const parsed: unknown = JSON.parse(raw);
      return Array.isArray(parsed) ? (parsed as Task[]) : [];
    } catch {
      await AsyncStorage.removeItem(TASKS_KEY);
      return [];
    }
  }
  async saveTasks(tasks: Task[]): Promise<void> {
    await AsyncStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
  }
}
