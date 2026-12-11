import React, { useEffect, useMemo, useState } from 'react';
import { BackHandler, Pressable, StyleSheet, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import * as SplashScreen from 'expo-splash-screen';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { Course } from '@content/types';
import { Badge, Banner, Button, Card, Icon, Markdown, ProgressBar, Screen, SectionHeader, Text } from '@/components/ui';
import { ExerciseCard } from '@/features/learning/ExerciseCard';
import { VideoLessons } from '@/features/learning/VideoLessons';
import { formatMinutes } from '@/lib/format';
import { openExternal } from '@/lib/external-link';
import { useTheme } from '@/theme/ThemeProvider';
import { academies, coursesOf, findCourse, lessonsOf, toCardExercise, totalMinutes } from './catalog';
import { gradeLocal, isAutoExercise, requiredCorrect } from './grade';
import { useDemo } from './store';

/**
 * MODO DEMONSTRAÇÃO (só no APK de preview, sem Supabase): navega pelo conteúdo real embutido, lê as aulas e resolve os exercícios
 * com correção local. Nada é simulado nem inventado: é o mesmo currículo, só que sem conta, sem servidor e com o progresso salvo
 * apenas neste aparelho. Login, planejador, notícias, concursos e Professor IA dependem do servidor e não aparecem aqui.
 */
type View_ = { name: 'home' } | { name: 'course'; course: string } | { name: 'lesson'; course: string; key: string };

const LEVEL: Record<Course['difficulty'], string> = { beginner: 'Iniciante', intermediate: 'Intermediário', advanced: 'Avançado' };

function TopBar({ title, onBack }: { title: string; onBack?: () => void }) {
  const { colors, spacing } = useTheme();
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: spacing.md, paddingVertical: 6, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: colors.border }}>
      {onBack ? (
        <Pressable onPress={onBack} accessibilityRole="button" accessibilityLabel="Voltar" hitSlop={12} style={{ padding: 8 }} testID="demo-back">
          <Icon name="chevron-back" size={24} />
        </Pressable>
      ) : null}
      <Text variant="label" style={{ flex: 1 }} numberOfLines={1}>{title}</Text>
    </View>
  );
}

export function DemoApp() {
  const { colors, scheme } = useTheme();
  const insets = useSafeAreaInsets();
  const hydrate = useDemo((s) => s.hydrate);
  const [stack, setStack] = useState<View_[]>([{ name: 'home' }]);
  const view = stack[stack.length - 1]!;
  const push = (v: View_) => setStack((s) => [...s, v]);
  const pop = () => setStack((s) => (s.length > 1 ? s.slice(0, -1) : s));
  const replace = (v: View_) => setStack((s) => [...s.slice(0, -1), v]);

  useEffect(() => { void hydrate(); void SplashScreen.hideAsync().catch(() => undefined); }, [hydrate]);
  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => { if (stack.length > 1) { pop(); return true; } return false; });
    return () => sub.remove();
  }, [stack.length]);

  const course = view.name !== 'home' ? findCourse(view.course) : undefined;
  const title = view.name === 'home' ? 'OLVE · demonstração' : course?.title ?? 'OLVE';

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg, paddingTop: insets.top }} testID="demo-app">
      <StatusBar style={scheme === 'dark' ? 'light' : 'dark'} />
      <TopBar title={title} onBack={view.name === 'home' ? undefined : pop} />
      {view.name === 'home' ? <Home onOpen={(c) => push({ name: 'course', course: c })} /> : null}
      {view.name === 'course' && course ? <CourseView course={course} onOpen={(key) => push({ name: 'lesson', course: course.slug, key })} /> : null}
      {view.name === 'lesson' && course ? <LessonView key={view.key} course={course} lessonKey={view.key} onOpen={(key) => replace({ name: 'lesson', course: course.slug, key })} onBack={pop} /> : null}
    </View>
  );
}

function Home({ onOpen }: { onOpen: (course: string) => void }) {
  const completed = useDemo((s) => s.completed);
  const reset = useDemo((s) => s.reset);
  return (
    <Screen testID="demo-home">
      <View style={{ gap: 2 }}>
        <Text variant="display">OLVE</Text>
        <Text color="textMuted">Prévia para testar no celular</Text>
      </View>
      <Banner
        tone="info"
        title="Modo demonstração"
        message="Conteúdo real do OLVE, sem conta e sem internet. Aqui você testa leitura, exercícios e correção. Login, planejador, notícias, concursos e Professor IA dependem do servidor, que ainda não foi configurado. Seu progresso fica só neste aparelho."
      />
      {academies.map((a) => {
        const list = coursesOf(a.slug);
        if (list.length === 0) return null;
        return (
          <View key={a.slug} style={{ gap: 8 }}>
            <SectionHeader title={a.name} />
            {list.map((c) => {
              const lessons = lessonsOf(c);
              const done = lessons.filter((l) => completed.includes(l.key)).length;
              return (
                <Card key={c.slug} onPress={() => onOpen(c.slug)} accessibilityLabel={`${c.title}, ${done} de ${lessons.length} aulas concluídas`} style={{ gap: 8 }} testID={`demo-course-${c.slug}`}>
                  <Text variant="label">{c.title}</Text>
                  <View style={{ flexDirection: 'row', gap: 6, flexWrap: 'wrap' }}>
                    <Badge label={c.levelCode ? `${c.levelCode} · ${LEVEL[c.difficulty]}` : LEVEL[c.difficulty]} tone="info" />
                    <Badge label={`${lessons.length} aulas`} />
                    <Badge label={formatMinutes(totalMinutes(c))} />
                  </View>
                  <ProgressBar value={lessons.length ? Math.round((done / lessons.length) * 100) : 0} label={`${c.title}: ${done} de ${lessons.length} aulas`} />
                </Card>
              );
            })}
          </View>
        );
      })}
      {completed.length > 0 ? <Button label="Zerar o progresso desta demonstração" variant="ghost" onPress={reset} testID="demo-reset" /> : null}
    </Screen>
  );
}

function CourseView({ course, onOpen }: { course: Course; onOpen: (key: string) => void }) {
  const completed = useDemo((s) => s.completed);
  const lessons = useMemo(() => lessonsOf(course), [course]);
  const done = lessons.filter((l) => completed.includes(l.key)).length;
  return (
    <Screen testID="demo-course">
      <View style={{ gap: 8 }}>
        <Text variant="title">{course.title}</Text>
        <Text color="textMuted">{course.description}</Text>
        <ProgressBar value={lessons.length ? Math.round((done / lessons.length) * 100) : 0} label={`${done} de ${lessons.length} aulas concluídas`} />
        <Text variant="caption" color="textMuted">{done} de {lessons.length} aulas · {formatMinutes(totalMinutes(course))} no total</Text>
      </View>
      <Card tone="alt" style={{ gap: 6 }}>
        <Text variant="label">Objetivos do curso</Text>
        {course.objectives.map((o, i) => <View key={i} style={{ flexDirection: 'row', gap: 8 }}><Icon name="flag-outline" size={16} color="primary" /><Text variant="bodySmall" style={{ flex: 1 }}>{o}</Text></View>)}
      </Card>
      {lessons.map((l, i) => {
        const header = i === 0 || l.module !== lessons[i - 1]!.module;
        const isDone = completed.includes(l.key);
        return (
          <View key={l.key} style={{ gap: 8 }}>
            {header ? <SectionHeader title={l.module} /> : null}
            <Card onPress={() => onOpen(l.key)} accessibilityLabel={`${l.lesson.title}${isDone ? ', concluída' : ''}`} style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }} testID={`demo-lesson-${l.lesson.slug}`}>
              <Icon name={isDone ? 'checkmark-circle' : 'ellipse-outline'} size={24} color={isDone ? 'success' : 'textMuted'} />
              <View style={{ flex: 1 }}>
                <Text variant="label">{l.lesson.title}</Text>
                <Text variant="caption" color="textMuted">{formatMinutes(l.lesson.minutes)} · {l.lesson.exercises.length} exercícios</Text>
              </View>
              <Icon name="chevron-forward" color="textMuted" />
            </Card>
          </View>
        );
      })}
    </Screen>
  );
}

function LessonView({ course, lessonKey, onOpen, onBack }: { course: Course; lessonKey: string; onOpen: (key: string) => void; onBack: () => void }) {
  const completed = useDemo((s) => s.completed);
  const complete = useDemo((s) => s.complete);
  const lessons = useMemo(() => lessonsOf(course), [course]);
  const index = lessons.findIndex((l) => l.key === lessonKey);
  const flat = lessons[index];
  const [right, setRight] = useState<Record<number, boolean>>({});
  const [outcome, setOutcome] = useState<{ ok: boolean; correct: number; total: number; required: number } | null>(null);
  if (!flat) return <Screen><Banner tone="danger" message="Aula não encontrada." /><Button label="Voltar" onPress={onBack} /></Screen>;

  const l = flat.lesson;
  const next = lessons[index + 1];
  const isDone = completed.includes(lessonKey);
  const autoTotal = l.exercises.filter(isAutoExercise).length;

  function finish() {
    const correct = Object.entries(right).filter(([i, ok]) => ok && isAutoExercise(l.exercises[Number(i)]!)).length;
    const required = requiredCorrect(autoTotal);
    const ok = correct >= required;
    if (ok) complete(lessonKey);
    setOutcome({ ok, correct, total: autoTotal, required });
  }

  return (
    <Screen testID="demo-lesson">
      <View style={{ gap: 8 }}>
        <View style={{ flexDirection: 'row', gap: 6, flexWrap: 'wrap' }}>
          <Badge label={flat.module} tone="info" />
          <Badge label={formatMinutes(l.minutes)} />
          {isDone || outcome?.ok ? <Badge label="Concluída" tone="success" /> : null}
        </View>
        <Text variant="title">{l.title}</Text>
      </View>

      <Card tone="alt" style={{ gap: 6 }}>
        <Text variant="label">Objetivos da aula</Text>
        {l.objectives.map((o, i) => <View key={i} style={{ flexDirection: 'row', gap: 8 }}><Icon name="flag-outline" size={16} color="primary" /><Text variant="bodySmall" style={{ flex: 1 }}>{o}</Text></View>)}
      </Card>

      <VideoLessons lessonSlug={l.slug} />
      <Markdown source={l.content} />
      {l.examples ? <><SectionHeader title="Exemplos" /><Markdown source={l.examples} /></> : null}
      <SectionHeader title="Na prática" />
      <Markdown source={l.practice} />
      <Card tone="alt" style={{ gap: 6 }}><Text variant="heading">Resumo</Text><Markdown source={l.summary} /></Card>

      {l.references.length > 0 ? (
        <View style={{ gap: 6 }}>
          <SectionHeader title="Para ir além" />
          {l.references.map((r, i) => (
            <Text key={i} variant="bodySmall" color={r.url ? 'info' : 'textMuted'} accessibilityRole={r.url ? 'link' : undefined} onPress={r.url ? () => void openExternal(r.url!) : undefined}>
              {r.title}{r.note ? ` — ${r.note}` : ''}
            </Text>
          ))}
        </View>
      ) : null}

      <SectionHeader title="Exercícios" />
      {l.exercises.map((ex, i) => (
        <ExerciseCard key={`${lessonKey}#${i}`} exercise={toCardExercise(lessonKey, ex, i)} index={i} total={l.exercises.length}
          onSubmit={async (a) => gradeLocal(ex, a)}
          onResult={(f) => { if (f.is_correct) setRight((r) => ({ ...r, [i]: true })); }} />
      ))}

      {outcome && !outcome.ok ? <Banner tone="warning" title="Falta um pouco de prática" message={`Acerte pelo menos ${outcome.required} dos ${outcome.total} exercícios corrigidos automaticamente (você acertou ${outcome.correct}). Releia o trecho e tente de novo.`} /> : null}
      {outcome?.ok ? <Banner tone="success" title="Aula concluída!" message="Progresso salvo neste aparelho." /> : null}

      {!(isDone || outcome?.ok) ? (
        <Button label="Concluir aula" onPress={finish} testID="demo-complete" accessibilityHint="A aula só é concluída se você acertar pelo menos 60% dos exercícios corrigidos automaticamente" />
      ) : next ? (
        <Button label="Próxima aula" onPress={() => onOpen(next.key)} testID="demo-next" />
      ) : (
        <Button label="Voltar ao curso" variant="secondary" onPress={onBack} />
      )}
    </Screen>
  );
}
