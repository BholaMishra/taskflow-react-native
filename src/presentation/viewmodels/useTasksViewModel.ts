import { useCallback, useEffect, useMemo, useState } from 'react';
import NetInfo from '@react-native-community/netinfo';
import { Task } from '../../domain/entities/Task';
import { useServices } from '../providers/AppProviders';
export function useTasksViewModel() {
  const { tasks: repository } = useServices();
  const [items, setItems] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState('');
  const [online, setOnline] = useState(true);
  const [filter, setFilter] = useState<'all' | 'open' | 'done'>('all');
  useEffect(
    () =>
      NetInfo.addEventListener(state => setOnline(Boolean(state.isConnected))),
    [],
  );
  const load = useCallback(
    async (refresh = false) => {
      refresh ? setRefreshing(true) : setLoading(true);
      setError('');
      try {
        setItems(await repository.getTasks());
      } catch {
        setError('No saved tasks yet. Check your connection and retry.');
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [repository],
  );
  useEffect(() => {
    void load();
  }, [load]);
  const addTask = useCallback(
    async (title: string) => {
      const task = await repository.addTask({ title });
      setItems(current => [task, ...current]);
    },
    [repository],
  );
  const toggleTask = useCallback(
    async (id: number) => {
      setItems(await repository.toggleTask(id));
    },
    [repository],
  );
  const visibleTasks = useMemo(
    () =>
      items.filter(
        task =>
          filter === 'all' ||
          (filter === 'open' ? !task.completed : task.completed),
      ),
    [items, filter],
  );
  return {
    items,
    visibleTasks,
    loading,
    refreshing,
    error,
    online,
    filter,
    setFilter,
    load,
    addTask,
    toggleTask,
  };
}
