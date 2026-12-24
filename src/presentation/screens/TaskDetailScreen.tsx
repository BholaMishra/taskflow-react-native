import React from 'react';
import { StyleSheet, Text, View, Pressable } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { CheckCircle2, Circle } from 'lucide-react-native';
import { RootStackParamList } from '../navigation/types';
import { useTasksViewModel } from '../viewmodels/useTasksViewModel';
import { useAppTheme } from '../providers/AppProviders';
export function TaskDetailScreen({
  route,
}: NativeStackScreenProps<
  RootStackParamList,
  'TaskDetail'
>): React.JSX.Element {
  const vm = useTasksViewModel();
  const task = vm.items.find(item => item.id === route.params.taskId);
  const { theme } = useAppTheme();
  if (!task)
    return (
      <View style={[styles.page, { backgroundColor: theme.colors.background }]}>
        <Text style={{ color: theme.colors.text }}>Task not found.</Text>
      </View>
    );
  return (
    <View style={[styles.page, { backgroundColor: theme.colors.background }]}>
      <View
        style={[
          styles.card,
          {
            backgroundColor: theme.colors.surface,
            borderColor: theme.colors.border,
          },
        ]}
      >
        <Text style={[styles.label, { color: theme.colors.muted }]}>
          TASK TITLE
        </Text>
        <Text style={[styles.title, { color: theme.colors.text }]}>
          {task.title}
        </Text>
        <View style={styles.status}>
          {task.completed ? (
            <CheckCircle2 color={theme.colors.success} />
          ) : (
            <Circle color={theme.colors.primary} />
          )}
          <Text
            style={{
              color: theme.colors.text,
              marginLeft: 9,
              fontWeight: '700',
            }}
          >
            {task.completed ? 'Completed' : 'In progress'}
          </Text>
        </View>
        <Pressable
          accessibilityRole="button"
          onPress={() => void vm.toggleTask(task.id)}
          style={[styles.button, { backgroundColor: theme.colors.primary }]}
        >
          <Text style={styles.buttonText}>
            {task.completed ? 'Mark as to do' : 'Mark as complete'}
          </Text>
        </Pressable>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  page: { flex: 1, padding: 20 },
  card: { borderWidth: 1, borderRadius: 22, padding: 22 },
  label: { fontSize: 11, fontWeight: '800', letterSpacing: 1 },
  title: { fontSize: 23, fontWeight: '800', lineHeight: 31, marginTop: 12 },
  status: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 24,
    marginBottom: 28,
  },
  button: {
    height: 52,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: { color: '#FFF', fontWeight: '800', fontSize: 15 },
});
