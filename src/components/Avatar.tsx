import React, { useState } from 'react';
import { Image, View } from 'react-native';
import { initials } from '@/lib/format';
import { useTheme } from '@/theme/ThemeProvider';
import { Text } from './ui';

/** Foto do perfil com fallback para as iniciais (sem foto, URL ainda carregando ou imagem que falhou). */
export function Avatar({ name, uri, size = 84, testID }: { name?: string | null; uri?: string | null; size?: number; testID?: string }) {
  const { colors } = useTheme();
  // guarda QUAL url falhou: uma url nova (foto trocada, URL renovada) volta a tentar sozinha, sem efeito colateral
  const [failedUri, setFailedUri] = useState<string | null>(null);
  const show = !!uri && failedUri !== uri;
  return (
    <View
      style={{ width: size, height: size, borderRadius: size / 2, backgroundColor: colors.hero, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}
      accessible accessibilityRole="image" accessibilityLabel={name ? `Foto de ${name}` : 'Foto do perfil'} testID={testID}
    >
      {show
        ? <Image source={{ uri: uri! }} style={{ width: size, height: size }} resizeMode="cover" onError={() => setFailedUri(uri ?? null)} testID="avatar-image" />
        : <Text variant="title" color="onHero">{initials(name)}</Text>}
    </View>
  );
}
