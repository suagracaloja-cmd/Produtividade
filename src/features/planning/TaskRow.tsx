import React from 'react';
import { Pressable, View } from 'react-native';
import { Icon, Text } from '@/components/ui';
import { useTheme } from '@/theme/ThemeProvider';
import { formatMinutes } from '@/lib/format';
import type { StudyTask } from '@/types/db';

export const CATEGORY_LABEL: Record<string, string> = {
  review: 'Revisão', backend: 'Backend', corporate: 'Corporativo', english: 'Inglês', communication: 'Comunicação',
  intellectual: 'Intelectual', politics: 'Política', concurso: 'Concursos', 'personal-development': 'Desenvolvimento pessoal',
};

export function TaskRow({ task, onToggle, disabled }: { task: StudyTask; onToggle: (done: boolean) => void; disabled?: boolean }) {
  const { colors } = useTheme();
  const done = task.status === 'done';
  return (
    <Pressable
      onPress={() => onToggle(!done)}
      disabled={disabled}
      accessibilityRole="checkbox"
      accessibilityState={{ checked: done, disabled }}
      accessibilityLabel={`${task.title}, ${formatMinutes(task.estimated_minutes)}`}
      testID={`task-${task.id}`}
      style={{ flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 10, minHeight: 48 }}
    >
      <Icon name={done ? 'checkmark-circle' : 'ellipse-outline'} size={26} color={done ? 'success' : 'textMuted'} />
      <View style={{ flex: 1 }}>
        <Text variant="body" style={done ? { textDecorationLine: 'line-through', color: colors.textMuted } : undefined}>{task.title}</Text>
        <Text variant="caption" color="textMuted">{CATEGORY_LABEL[task.category] ?? task.category} · {formatMinutes(task.estimated_minutes)}</Text>
      </View>
    </Pressable>
  );
}
