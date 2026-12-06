import React, { useState } from 'react';
import { View } from 'react-native';
import { router } from 'expo-router';
import { Button, Card, Chip, Icon, IconName, Screen, Text } from '@/components/ui';

const SLIDES: { icon: IconName; title: string; body: string }[] = [
  { icon: 'school-outline', title: 'Uma universidade no seu bolso', body: 'Trilhas completas de carreira, programação, inglês, comunicação, economia e política — do zero ao avançado.' },
  { icon: 'checkmark-done-outline', title: 'Aprendizagem comprovada', body: 'Cada habilidade só é marcada como dominada com exercícios, avaliações e projetos — nunca por apenas abrir uma aula.' },
  { icon: 'newspaper-outline', title: 'Entenda o mundo', body: 'Um jornal com notícias reais e links para as fontes originais, com contexto e perguntas para pensar.' },
];

export default function Welcome() {
  const [i, setI] = useState(0);
  const s = SLIDES[i]!;
  const last = i === SLIDES.length - 1;
  return (
    <Screen
      footer={
        <>
          <Button label="Criar conta" onPress={() => router.push('/signup')} testID="welcome-signup" />
          <Button label="Já tenho conta" variant="secondary" onPress={() => router.push('/login')} testID="welcome-login" />
        </>
      }
    >
      <View style={{ gap: 6, paddingTop: 24 }}>
        <Text variant="display">OLVE</Text>
        <Text color="textMuted">Formação profissional, intelectual e pessoal para 2027.</Text>
      </View>
      <Card tone="hero" style={{ gap: 14, minHeight: 220, justifyContent: 'center' }}>
        <Icon name={s.icon} size={34} color="accent" />
        <Text variant="title" color="onHero">{s.title}</Text>
        <Text color="onHeroMuted">{s.body}</Text>
      </Card>
      <View style={{ flexDirection: 'row', gap: 8, alignItems: 'center', justifyContent: 'space-between' }}>
        <View style={{ flexDirection: 'row', gap: 8 }}>
          {SLIDES.map((_, k) => <Chip key={k} label={`${k + 1}`} selected={k === i} onPress={() => setI(k)} />)}
        </View>
        {!last ? <Button label="Próximo" variant="ghost" size="sm" fullWidth={false} onPress={() => setI(i + 1)} /> : null}
      </View>
    </Screen>
  );
}
