import React from 'react';
import { View } from 'react-native';
import { router } from 'expo-router';
import { useQuery } from '@tanstack/react-query';
import { Avatar } from '@/components/Avatar';
import { Badge, Button, Card, EmptyState, ErrorState, Icon, Loading, Screen, SectionHeader, Text } from '@/components/ui';
import { useAvatarUrl } from '@/features/avatar/hooks';
import { useGoals, useProfile } from '@/features/auth/hooks';
import { useCatalog } from '@/features/learning/hooks';
import { ToolsGrid } from '@/features/tools/ToolsGrid';
import { formatShortDate } from '@/lib/format';
import { qk } from '@/lib/query-client';
import { learningService } from '@/services/learning';
import { useSession, useUserId } from '@/stores/session';

const LEVEL = { started: ['Iniciada', 'neutral'], developing: ['Em desenvolvimento', 'info'], proficient: ['Proficiente', 'success'] } as const;

export default function Profile() {
  const email = useSession((s) => s.session?.user.email);
  const uid = useUserId();
  const profile = useProfile();
  const goals = useGoals();
  const catalog = useCatalog();
  const avatarUrl = useAvatarUrl(profile.data);
  const comps = useQuery({ queryKey: [...qk.competencies, uid], queryFn: () => learningService.listCompetencies(), enabled: !!uid });
  const ach = useQuery({ queryKey: [...qk.achievements, uid], queryFn: () => learningService.listAchievements(), enabled: !!uid });

  if (profile.isLoading) return <Loading />;
  if (profile.isError) return <ErrorState error={profile.error} onRetry={() => void profile.refetch()} />;
  const courseTitle = (id: string) => catalog.data?.courses.find((c) => c.id === id)?.title ?? 'Curso';

  return (
    <Screen tabs testID="profile">
      <View style={{ alignItems: 'center', gap: 8, paddingTop: 8 }}>
        <Avatar name={profile.data?.full_name} uri={avatarUrl.data} testID="profile-avatar" />
        <Text variant="title">{profile.data?.full_name ?? 'Você'}</Text>
        {email ? <Text variant="bodySmall" color="textMuted">{email}</Text> : null}
        <Button label="Configurações" icon="settings-outline" variant="secondary" fullWidth={false} onPress={() => router.push('/settings')} testID="open-settings" />
      </View>

      <View style={{ gap: 8 }}>
        <SectionHeader title="Seus objetivos" />
        {goals.data && goals.data.length > 0 ? goals.data.filter((g) => g.status === 'active').map((g) => (
          <Card key={g.id} style={{ flexDirection: 'row', gap: 12, alignItems: 'center' }}>
            <Icon name="flag-outline" color="primary" />
            <View style={{ flex: 1 }}><Text variant="label">{g.title}</Text>{g.description ? <Text variant="caption" color="textMuted">{g.description}</Text> : null}</View>
          </Card>
        )) : <Card><Text variant="bodySmall" color="textMuted">Nenhum objetivo definido ainda.</Text></Card>}
        <Button label="Gerenciar metas" icon="flag-outline" variant="secondary" onPress={() => router.push('/goals')} testID="open-goals" />
      </View>

      <View style={{ gap: 8 }}>
        <SectionHeader title="Competências comprovadas" />
        <Text variant="caption" color="textMuted">Registradas só com evidência: aulas concluídas com prática e avaliação aprovada. Nunca por declaração.</Text>
        {comps.isError ? <ErrorState error={comps.error} onRetry={() => void comps.refetch()} /> : null}
        {comps.data && comps.data.length === 0 ? <EmptyState icon="ribbon-outline" title="Ainda sem competências" message="Conclua aulas e passe nas avaliações finais para registrar suas competências aqui." /> : null}
        {comps.data?.map((c) => (
          <Card key={c.id} style={{ gap: 4 }}>
            <Text variant="label">{courseTitle(c.course_id)}</Text>
            <View style={{ flexDirection: 'row', gap: 6 }}><Badge label={LEVEL[c.current_level][0]} tone={LEVEL[c.current_level][1]} /></View>
            <Text variant="caption" color="textMuted">Atualizada em {formatShortDate(c.assessed_at)}</Text>
          </Card>
        ))}
      </View>

      <View style={{ gap: 8 }}>
        <SectionHeader title="Conquistas" />
        {ach.data && ach.data.length === 0 ? <Card><Text variant="bodySmall" color="textMuted">Suas conquistas aparecem aqui quando acontecem de verdade.</Text></Card> : null}
        {ach.data?.map((a) => (
          <Card key={a.id} style={{ flexDirection: 'row', gap: 12, alignItems: 'center' }}>
            <Icon name="trophy-outline" color="warning" />
            <View style={{ flex: 1 }}><Text variant="label">{a.title}</Text><Text variant="caption" color="textMuted">{formatShortDate(a.earned_at)}</Text></View>
          </Card>
        ))}
      </View>
      <ToolsGrid />
    </Screen>
  );
}
