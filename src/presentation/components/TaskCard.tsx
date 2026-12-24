import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Check, Circle, ChevronRight } from 'lucide-react-native';
import { Task } from '../../domain/entities/Task';
import { useAppTheme } from '../providers/AppProviders';
export function TaskCard({
  task,
  onPress,
  onToggle,
}: {
  task: Task;
  onPress: () => void;
  onToggle: () => void;
}): React.JSX.Element {
  const { theme } = useAppTheme();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Open task ${task.title}`}
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        {
          backgroundColor: theme.colors.surface,
          borderColor: theme.colors.border,
          opacity: pressed ? 0.8 : 1,
        },
      ]}
    >
      <Pressable
        accessibilityRole="checkbox"
        accessibilityState={{ checked: task.completed }}
        accessibilityLabel={`Mark ${task.title} ${task.completed ? 'incomplete' : 'complete'}`}
        onPress={onToggle}
        hitSlop={10}
        style={styles.check}
      >
        {task.completed ? (
          <Check color={theme.colors.success} size={21} />
        ) : (
          <Circle color={theme.colors.muted} size={21} />
        )}
      </Pressable>
      <View style={styles.copy}>
        <Text
          numberOfLines={2}
          style={[
            styles.title,
            { color: theme.colors.text },
            task.completed && styles.done,
          ]}
        >
          {task.title}
        </Text>
        <Text style={[styles.meta, { color: theme.colors.muted }]}>
          {task.completed ? 'Completed' : 'In progress'}
        </Text>
      </View>
      <ChevronRight color={theme.colors.muted} size={19} />
    </Pressable>
  );
}
const styles = StyleSheet.create({
  card: {
    minHeight: 82,
    borderRadius: 18,
    borderWidth: 1,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 11,
  },
  check: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  copy: { flex: 1, marginHorizontal: 12 },
  title: { fontSize: 15, fontWeight: '650', lineHeight: 21 },
  done: { textDecorationLine: 'line-through', opacity: 0.65 },
  meta: { fontSize: 12, marginTop: 5 },
});
