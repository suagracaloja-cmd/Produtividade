import React, { useMemo, useState } from 'react';
import { View } from 'react-native';
import { useQueryClient } from '@tanstack/react-query';
import { Banner, Button, Card, Chip, Icon, ProgressBar, Screen, Text, TextField } from '@/components/ui';
import { useProfile } from '@/features/auth/hooks';
import { useCatalog } from '@/features/learning/hooks';
import { GOAL_OPTIONS, prioritiesFromGoals } from '@/features/onboarding/goals';
import { toAppError } from '@/lib/errors';
import { qk } from '@/lib/query-client';
import { WEEKDAY_SHORT } from '@/lib/format';
import { learningService } from '@/services/learning';
import { profileService } from '@/services/profile';
import { useSession, useUserId } from '@/stores/session';

const MINUTES = [20, 30, 45, 60, 90, 120];
const STEPS = ['Você', 'Objetivos', 'Rotina', 'Primeiros cursos'] as const;

export default function Onboarding() {
  const uid = useUserId()!;
  const session = useSession((s) => s.session);
  const profile = useProfile();
  const catalog = useCatalog();
  const qc = useQueryClient();

  const [step, setStep] = useState(0);
  const [name, setName] = useState(profile.data?.full_name ?? (session?.user.user_metadata?.full_name as string | undefined) ?? '');
  const [goals, setGoals] = useState<string[]>([]);
  const [minutes, setMinutes] = useState(45);
  const [days, setDays] = useState<number[]>([1, 2, 3, 4, 5]);
  const [courses, setCourses] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const priorities = useMemo(() => prioritiesFromGoals(goals), [goals]);
  const suggested = useMemo(() => {
    const c = catalog.data;
    if (!c) return [];
    const academyById = new Map(c.academies.map((a) => [a.id, a]));
    return [...c.courses]
      .map((course) => ({ course, academy: academyById.get(course.academy_id), weight: priorities[academyById.get(course.academy_id)?.slug ?? ''] ?? 0 }))
      .sort((a, b) => b.weight - a.weight || a.course.display_order - b.course.display_order)
      .slice(0, 8);
  }, [catalog.data, priorities]);

  const canNext = step === 0 ? name.trim().length >= 2 : step === 2 ? days.length > 0 : true;
  const toggle = <T,>(list: T[], v: T) => (list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);

  async function finish() {
    setBusy(true); setError(null);
    try {
      await profileService.updatePreferences(uid, { daily_available_minutes: minutes, preferred_study_days: days, priorities_json: priorities });
      for (const id of goals) {
        const g = GOAL_OPTIONS.find((o) => o.id === id)!;
        await profileService.addGoal(uid, { title: g.label, description: g.description, category: g.category });
      }
      for (const id of courses) await learningService.enroll(id);
      await profileService.updateProfile(uid, { full_name: name.trim(), onboarding_completed_at: new Date().toISOString() });
      await Promise.all([qc.invalidateQueries({ queryKey: qk.profile }), qc.invalidateQueries({ queryKey: qk.prefs }), qc.invalidateQueries({ queryKey: qk.enrollments }), qc.invalidateQueries({ queryKey: qk.goals })]);
    } catch (e) { setError(toAppError(e).message); setBusy(false); }
  }

  return (
    <Screen
      footer={
        <>
          {error ? <Banner tone="danger" message={error} /> : null}
          <View style={{ flexDirection: 'row', gap: 8 }}>
            {step > 0 ? <View style={{ flex: 1 }}><Button label="Voltar" variant="secondary" onPress={() => setStep(step - 1)} disabled={busy} /></View> : null}
            <View style={{ flex: 2 }}>
              {step < STEPS.length - 1
                ? <Button label="Continuar" onPress={() => setStep(step + 1)} disabled={!canNext} testID="onboarding-next" />
                : <Button label="Começar a estudar" onPress={finish} loading={busy} testID="onboarding-finish" />}
            </View>
          </View>
        </>
      }
    >
      <View style={{ gap: 8, paddingTop: 8 }}>
        <Text variant="caption" color="textMuted">Passo {step + 1} de {STEPS.length} · {STEPS[step]}</Text>
        <ProgressBar value={((step + 1) / STEPS.length) * 100} label={`Passo ${step + 1} de ${STEPS.length}`} />
      </View>

      {step === 0 ? (
        <View style={{ gap: 14 }}>
          <Text variant="title">Vamos montar o seu 2027</Text>
          <Text color="textMuted">Algumas perguntas rápidas para organizar seus estudos. Você pode mudar tudo depois, em Perfil.</Text>
          <TextField label="Como devemos te chamar?" value={name} onChangeText={setName} autoComplete="name" testID="onboarding-name" />
        </View>
      ) : null}

      {step === 1 ? (
        <View style={{ gap: 12 }}>
          <Text variant="title">O que você quer conquistar?</Text>
          <Text color="textMuted">Escolha quantos quiser. Isso define o peso de cada área no seu plano diário.</Text>
          {GOAL_OPTIONS.map((g) => {
            const on = goals.includes(g.id);
            return (
              <Card key={g.id} onPress={() => setGoals(toggle(goals, g.id))} accessibilityLabel={`${g.label}. ${g.description}`} style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }} testID={`goal-${g.id}`}>
                <Icon name={on ? 'checkmark-circle' : 'ellipse-outline'} size={24} color={on ? 'success' : 'textMuted'} />
                <View style={{ flex: 1 }}>
                  <Text variant="label">{g.label}</Text>
                  <Text variant="bodySmall" color="textMuted">{g.description}</Text>
                </View>
              </Card>
            );
          })}
        </View>
      ) : null}

      {step === 2 ? (
        <View style={{ gap: 14 }}>
          <Text variant="title">Sua rotina de estudo</Text>
          <Text variant="label">Quanto tempo você tem por dia?</Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
            {MINUTES.map((m) => <Chip key={m} label={`${m} min`} selected={m === minutes} onPress={() => setMinutes(m)} />)}
          </View>
          <Text variant="label">Em quais dias?</Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
            {WEEKDAY_SHORT.map((d, i) => <Chip key={d} label={d} selected={days.includes(i)} onPress={() => setDays(toggle(days, i).sort())} />)}
          </View>
          {days.length === 0 ? <Banner tone="warning" message="Escolha ao menos um dia da semana." /> : null}
          <Banner tone="info" message="O plano nunca ultrapassa o tempo que você informou. Se o dia apertar, use “Reorganizar meu dia” e nada é perdido." />
        </View>
      ) : null}

      {step === 3 ? (
        <View style={{ gap: 12 }}>
          <Text variant="title">Por onde começar?</Text>
          <Text color="textMuted">Cursos sugeridos pelos seus objetivos. Matricule-se em quantos quiser; dá para mudar depois.</Text>
          {catalog.isLoading ? <Text color="textMuted">Carregando cursos…</Text> : null}
          {catalog.isError ? <Banner tone="danger" message="Não foi possível carregar os cursos agora. Você pode se matricular depois, na aba Aprender." /> : null}
          {suggested.map(({ course, academy }) => {
            const on = courses.includes(course.id);
            return (
              <Card key={course.id} onPress={() => setCourses(toggle(courses, course.id))} accessibilityLabel={`${course.title}. ${on ? 'selecionado' : 'não selecionado'}`} style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }} testID={`course-${course.slug}`}>
                <Icon name={on ? 'checkmark-circle' : 'ellipse-outline'} size={24} color={on ? 'success' : 'textMuted'} />
                <View style={{ flex: 1 }}>
                  <Text variant="label">{course.title}</Text>
                  <Text variant="caption" color="textMuted">{academy?.name ?? ''} · {course.estimated_minutes} min</Text>
                </View>
              </Card>
            );
          })}
        </View>
      ) : null}
    </Screen>
  );
}
