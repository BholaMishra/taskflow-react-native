import React, { useMemo, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Modal,
  Pressable,
  RefreshControl,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Plus, Search, WifiOff, X } from 'lucide-react-native';
import { useTasksViewModel } from '../viewmodels/useTasksViewModel';
import { useAppTheme } from '../providers/AppProviders';
import { TaskCard } from '../components/TaskCard';
import { PrimaryButton } from '../components/PrimaryButton';
type Props = {
  navigation: {
    navigate: (screen: 'TaskDetail', params: { taskId: number }) => void;
  };
};
export function TasksScreen({ navigation }: Props): React.JSX.Element {
  const vm = useTasksViewModel();
  const { theme } = useAppTheme();
  const [query, setQuery] = useState('');
  const [showAdd, setShowAdd] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const filtered = useMemo(
    () =>
      vm.visibleTasks.filter(task =>
        task.title.toLowerCase().includes(query.toLowerCase()),
      ),
    [vm.visibleTasks, query],
  );
  const submit = async () => {
    if (!newTitle.trim()) return;
    await vm.addTask(newTitle);
    setNewTitle('');
    setShowAdd(false);
  };
  const completed = vm.items.filter(task => task.completed).length;
  return (
    <View style={[styles.page, { backgroundColor: theme.colors.background }]}>
      <View style={styles.header}>
        <View>
          <Text style={[styles.eyebrow, { color: theme.colors.muted }]}>
            YOUR WORKSPACE
          </Text>
          <Text style={[styles.heading, { color: theme.colors.text }]}>
            My tasks
          </Text>
        </View>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Add task"
          onPress={() => setShowAdd(true)}
          style={[styles.add, { backgroundColor: theme.colors.primary }]}
        >
          <Plus color="#FFFFFF" size={23} />
        </Pressable>
      </View>
      <View
        style={[
          styles.progress,
          {
            backgroundColor: theme.colors.surface,
            borderColor: theme.colors.border,
          },
        ]}
      >
        <View style={styles.progressRow}>
          <Text style={[styles.progressTitle, { color: theme.colors.text }]}>
            Your progress
          </Text>
          <Text style={[styles.progressCount, { color: theme.colors.primary }]}>
            {completed}/{vm.items.length} done
          </Text>
        </View>
        <View
          style={[styles.track, { backgroundColor: theme.colors.surfaceAlt }]}
        >
          <View
            style={[
              styles.fill,
              {
                backgroundColor: theme.colors.success,
                width: `${vm.items.length ? (completed / vm.items.length) * 100 : 0}%`,
              },
            ]}
          />
        </View>
      </View>
      {!vm.online && (
        <View
          style={[styles.offline, { backgroundColor: theme.colors.surfaceAlt }]}
        >
          <WifiOff size={15} color={theme.colors.muted} />
          <Text
            style={{ color: theme.colors.muted, fontSize: 12, marginLeft: 7 }}
          >
            Offline mode · Showing saved tasks
          </Text>
        </View>
      )}
      <View
        style={[
          styles.search,
          {
            backgroundColor: theme.colors.surface,
            borderColor: theme.colors.border,
          },
        ]}
      >
        <Search size={18} color={theme.colors.muted} />
        <TextInput
          accessibilityLabel="Search tasks"
          value={query}
          onChangeText={setQuery}
          placeholder="Search tasks"
          placeholderTextColor={theme.colors.muted}
          style={[styles.searchInput, { color: theme.colors.text }]}
        />
      </View>
      <View style={styles.filters}>
        {(['all', 'open', 'done'] as const).map(filter => (
          <Pressable
            key={filter}
            onPress={() => vm.setFilter(filter)}
            style={[
              styles.filter,
              {
                backgroundColor:
                  vm.filter === filter
                    ? theme.colors.primary
                    : theme.colors.surface,
                borderColor: theme.colors.border,
              },
            ]}
          >
            <Text
              style={{
                color: vm.filter === filter ? '#FFFFFF' : theme.colors.muted,
                fontWeight: '700',
                textTransform: 'capitalize',
              }}
            >
              {filter === 'all'
                ? 'All tasks'
                : filter === 'open'
                  ? 'To do'
                  : 'Completed'}
            </Text>
          </Pressable>
        ))}
      </View>
      {vm.loading ? (
        <ActivityIndicator
          style={{ marginTop: 40 }}
          color={theme.colors.primary}
        />
      ) : vm.error && !vm.items.length ? (
        <View style={styles.empty}>
          <Text style={[styles.emptyTitle, { color: theme.colors.text }]}>
            You're all caught up
          </Text>
          <Text style={{ color: theme.colors.muted, textAlign: 'center' }}>
            {vm.error}
          </Text>
          <Pressable onPress={() => void vm.load(true)}>
            <Text
              style={{
                color: theme.colors.primary,
                marginTop: 14,
                fontWeight: '700',
              }}
            >
              Try again
            </Text>
          </Pressable>
        </View>
      ) : (
        <FlatList
          data={filtered}
          keyExtractor={item => String(item.id)}
          renderItem={({ item }) => (
            <TaskCard
              task={item}
              onPress={() =>
                navigation.navigate('TaskDetail', { taskId: item.id })
              }
              onToggle={() => void vm.toggleTask(item.id)}
            />
          )}
          contentContainerStyle={styles.list}
          refreshControl={
            <RefreshControl
              refreshing={vm.refreshing}
              onRefresh={() => void vm.load(true)}
              tintColor={theme.colors.primary}
            />
          }
          ListEmptyComponent={
            <Text style={[styles.emptyText, { color: theme.colors.muted }]}>
              No tasks match this view.
            </Text>
          }
        />
      )}
      <Modal
        visible={showAdd}
        transparent
        animationType="fade"
        onRequestClose={() => setShowAdd(false)}
      >
        <View style={styles.modalBackdrop}>
          <View
            style={[styles.modal, { backgroundColor: theme.colors.surface }]}
          >
            <View style={styles.modalHeader}>
              <Text style={[styles.modalTitle, { color: theme.colors.text }]}>
                New task
              </Text>
              <Pressable
                accessibilityLabel="Close"
                onPress={() => setShowAdd(false)}
              >
                <X color={theme.colors.muted} />
              </Pressable>
            </View>
            <TextInput
              accessibilityLabel="New task title"
              autoFocus
              value={newTitle}
              onChangeText={setNewTitle}
              placeholder="What needs to get done?"
              placeholderTextColor={theme.colors.muted}
              style={[
                styles.input,
                { color: theme.colors.text, borderColor: theme.colors.border },
              ]}
            />
            <PrimaryButton
              title="Add task"
              onPress={() => void submit()}
              disabled={!newTitle.trim()}
            />
          </View>
        </View>
      </Modal>
    </View>
  );
}
const styles = StyleSheet.create({
  page: { flex: 1, paddingHorizontal: 20, paddingTop: 18 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  eyebrow: { fontSize: 10, letterSpacing: 1.5, fontWeight: '800' },
  heading: {
    fontSize: 30,
    fontWeight: '800',
    letterSpacing: -0.8,
    marginTop: 4,
  },
  add: {
    width: 48,
    height: 48,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  progress: { padding: 17, borderRadius: 18, borderWidth: 1, marginBottom: 14 },
  progressRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  progressTitle: { fontWeight: '700' },
  progressCount: { fontWeight: '800', fontSize: 12 },
  track: { height: 7, borderRadius: 8, overflow: 'hidden' },
  fill: { height: 7, borderRadius: 8 },
  offline: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    borderRadius: 12,
    marginBottom: 12,
  },
  search: {
    height: 50,
    borderRadius: 15,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
  },
  searchInput: { flex: 1, marginLeft: 10, fontSize: 14 },
  filters: { flexDirection: 'row', gap: 8, marginVertical: 15 },
  filter: {
    borderWidth: 1,
    paddingVertical: 9,
    paddingHorizontal: 14,
    borderRadius: 12,
  },
  list: { paddingBottom: 20 },
  empty: { alignItems: 'center', marginTop: 60, paddingHorizontal: 24 },
  emptyTitle: { fontSize: 19, fontWeight: '800', marginBottom: 8 },
  emptyText: { textAlign: 'center', marginTop: 40 },
  modalBackdrop: {
    flex: 1,
    backgroundColor: '#0009',
    justifyContent: 'center',
    padding: 22,
  },
  modal: { borderRadius: 22, padding: 20, gap: 18 },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  modalTitle: { fontSize: 21, fontWeight: '800' },
  input: {
    borderWidth: 1,
    borderRadius: 14,
    height: 52,
    paddingHorizontal: 14,
  },
});
