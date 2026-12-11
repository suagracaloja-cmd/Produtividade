import React, { useState } from 'react';
import { Image, Platform, Pressable, View } from 'react-native';
import { Badge, Card, Icon, SectionHeader, Text } from '@/components/ui';
import { openExternal } from '@/lib/external-link';
import { useTheme } from '@/theme/ThemeProvider';
import { videosForLesson, youtubeEmbedUrl, youtubeThumbUrl, youtubeWatchUrl, type VideoRef } from '@content/videos';

/** Videoaulas do YouTube da aula. Não renderiza nada se não houver vídeo curado.
 *  Nada do YouTube é carregado além da miniatura até a pessoa tocar: na web o player incorporado aparece no toque;
 *  no Android/iOS o toque abre o vídeo no app do YouTube (ou no navegador). */
export function VideoLessons({ lessonSlug }: { lessonSlug?: string }) {
  const videos = videosForLesson(lessonSlug);
  if (videos.length === 0) return null;
  const [main, ...more] = videos;
  return (
    <View style={{ gap: 10 }} testID="video-lessons">
      <SectionHeader title={videos.length > 1 ? 'Videoaulas' : 'Videoaula'} />
      <VideoPlayer video={main!} />
      {more.length > 0 ? (
        <View style={{ gap: 8 }}>
          <Text variant="label" color="textMuted">Mais videoaulas sobre o tema</Text>
          {more.map((v) => <VideoRow key={v.id} video={v} />)}
        </View>
      ) : null}
      <Text variant="caption" color="textMuted">Vídeos públicos do YouTube, escolhidos pela curadoria do OLVE. O conteúdo pertence aos canais indicados.</Text>
    </View>
  );
}

function Poster({ id, height, rounded }: { id: string; height?: number; rounded: number }) {
  const { colors } = useTheme();
  // o fundo aparece se a miniatura não carregar (sem internet): o toque continua funcionando
  return (
    <View style={{ width: height ? height * (16 / 9) : '100%', aspectRatio: 16 / 9, borderRadius: rounded, overflow: 'hidden', backgroundColor: colors.surfaceAlt, alignItems: 'center', justifyContent: 'center' }}>
      <Image source={{ uri: youtubeThumbUrl(id) }} accessibilityIgnoresInvertColors resizeMode="cover" style={{ position: 'absolute', width: '100%', height: '100%' }} />
      <View style={{ width: height ? 26 : 56, height: height ? 26 : 56, borderRadius: 999, backgroundColor: 'rgba(4,16,29,0.78)', alignItems: 'center', justifyContent: 'center' }}>
        <Icon name="play" size={height ? 14 : 28} color="onHero" />
      </View>
    </View>
  );
}

function VideoPlayer({ video }: { video: VideoRef }) {
  const { radius } = useTheme();
  const [playing, setPlaying] = useState(false);
  const isWeb = Platform.OS === 'web';

  function onPlay() {
    if (isWeb) setPlaying(true);
    else void openExternal(youtubeWatchUrl(video.id));
  }

  return (
    <Card padded={false} style={{ overflow: 'hidden' }}>
      {playing && isWeb ? (
        // react-native-web aceita elementos DOM; só é montado depois do toque em "Assistir"
        React.createElement('iframe', {
          src: youtubeEmbedUrl(video.id), title: video.title, 'data-testid': 'video-iframe',
          allow: 'autoplay; encrypted-media; picture-in-picture; fullscreen', allowFullScreen: true, referrerPolicy: 'strict-origin-when-cross-origin',
          style: { width: '100%', aspectRatio: '16 / 9', border: 0, display: 'block' },
        })
      ) : (
        <Pressable onPress={onPlay} accessibilityRole="button" accessibilityLabel={`Assistir: ${video.title}`} testID="video-play">
          <Poster id={video.id} rounded={0} />
        </Pressable>
      )}
      <View style={{ padding: 14, gap: 6 }}>
        <Text variant="heading" numberOfLines={3}>{video.title}</Text>
        <Text variant="bodySmall" color="textMuted">{video.channel}</Text>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6, alignItems: 'center' }}>
          {video.lang === 'en' ? <Badge label="Em inglês" tone="info" /> : null}
          <Pressable onPress={() => void openExternal(youtubeWatchUrl(video.id))} accessibilityRole="link" accessibilityLabel="Abrir no YouTube" hitSlop={8} testID="video-open-youtube"
            style={{ flexDirection: 'row', alignItems: 'center', gap: 6, minHeight: 36, borderRadius: radius.pill }}>
            <Icon name="open-outline" size={16} color="info" />
            <Text variant="bodySmall" color="info">Abrir no YouTube</Text>
          </Pressable>
        </View>
      </View>
    </Card>
  );
}

function VideoRow({ video }: { video: VideoRef }) {
  const { colors, radius } = useTheme();
  return (
    <Pressable onPress={() => void openExternal(youtubeWatchUrl(video.id))} accessibilityRole="link" accessibilityLabel={`Assistir no YouTube: ${video.title}`} testID="video-row"
      style={({ pressed }) => ({ flexDirection: 'row', gap: 12, alignItems: 'center', padding: 8, borderRadius: radius.md, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface, opacity: pressed ? 0.9 : 1 })}>
      <Poster id={video.id} height={54} rounded={radius.sm} />
      <View style={{ flex: 1, gap: 2 }}>
        <Text variant="bodySmall" numberOfLines={2}>{video.title}</Text>
        <Text variant="caption" color="textMuted" numberOfLines={1}>{video.channel}{video.lang === 'en' ? ' · em inglês' : ''}</Text>
      </View>
      <Icon name="open-outline" size={18} color="textMuted" />
    </Pressable>
  );
}
