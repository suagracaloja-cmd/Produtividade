import React from 'react';
import { View } from 'react-native';
import { router } from 'expo-router';
import { Badge, Card, Icon, Screen, Text } from '@/components/ui';
import { usePrompts } from '@/features/practice/hooks';

export default function PracticeHub() {
  const interview = usePrompts('interview');
  const lab = usePrompts('communication_lab');
  const item = (kind: 'interview' | 'communication_lab', icon: 'people-outline' | 'create-outline', title: string, desc: string, n?: number) => (
    <Card onPress={() => router.push(`/practice/${kind}`)} accessibilityLabel={title} style={{ gap: 8 }} testID={`practice-${kind}`}>
      <Icon name={icon} size={28} color="primary" />
      <Text variant="heading">{title}</Text>
      <Text variant="bodySmall" color="textMuted">{desc}</Text>
      {n != null ? <Badge tone="success" label={`${n} ${n === 1 ? 'exercício' : 'exercícios'}`} /> : null}
    </Card>
  );
  return (
    <Screen testID="practice-hub">
      <View style={{ gap: 4 }}>
        <Text variant="title">Prática</Text>
        <Text color="textMuted">Treine situações reais de trabalho. Você escreve, se autoavalia por critérios e, se o Professor IA estiver ativo, pode pedir um feedback extra.</Text>
      </View>
      {item('interview', 'people-outline', 'Simulador de entrevista', 'Perguntas comportamentais, de inglês e de casos, com método e critérios.', interview.data?.length)}
      {item('communication_lab', 'create-outline', 'Laboratório de comunicação', 'E-mails, feedback, apresentações e negociação, em português e inglês.', lab.data?.length)}
    </Screen>
  );
}
