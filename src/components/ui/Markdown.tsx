import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Inline, parseMarkdown } from '@/lib/markdown';
import { useTheme } from '@/theme/ThemeProvider';
import { Text } from './Text';

function Spans({ inline, variant = 'body' }: { inline: Inline[]; variant?: 'body' | 'bodySmall' }) {
  const { colors, fonts } = useTheme();
  return (
    <>
      {inline.map((s, i) => {
        if (s.t === 'bold') return <Text key={i} variant={variant} style={{ fontFamily: fonts.bold }}>{s.v}</Text>;
        if (s.t === 'italic') return <Text key={i} variant={variant} style={{ fontStyle: 'italic' }}>{s.v}</Text>;
        if (s.t === 'code') return <Text key={i} variant="mono" style={{ backgroundColor: colors.surfaceAlt, color: colors.primary }}>{` ${s.v} `}</Text>;
        return <Text key={i} variant={variant}>{s.v}</Text>;
      })}
    </>
  );
}

export function Markdown({ source }: { source: string }) {
  const { colors, radius } = useTheme();
  const blocks = React.useMemo(() => parseMarkdown(source), [source]);
  return (
    <View style={styles.root}>
      {blocks.map((b, i) => {
        switch (b.t) {
          case 'h':
            return <Text key={i} variant={b.level === 2 ? 'title' : 'heading'} style={{ marginTop: b.level === 2 ? 8 : 4 }}><Spans inline={b.inline} /></Text>;
          case 'p':
            return <Text key={i}><Spans inline={b.inline} /></Text>;
          case 'ul':
          case 'ol':
            return (
              <View key={i} style={styles.list}>
                {b.items.map((it, j) => (
                  <View key={j} style={styles.li}>
                    <Text style={styles.bullet} color="textMuted">{b.t === 'ol' ? `${j + 1}.` : '•'}</Text>
                    <Text style={{ flex: 1 }}><Spans inline={it} /></Text>
                  </View>
                ))}
              </View>
            );
          case 'quote':
            return (
              <View key={i} style={{ borderLeftWidth: 3, borderLeftColor: colors.accent, paddingLeft: 12 }}>
                <Text color="textMuted"><Spans inline={b.inline} /></Text>
              </View>
            );
          case 'code':
            return (
              <ScrollView key={i} horizontal style={{ backgroundColor: colors.surfaceAlt, borderRadius: radius.md }} contentContainerStyle={{ padding: 12 }}>
                <Text variant="mono" accessibilityLabel={`Código: ${b.v}`}>{b.v}</Text>
              </ScrollView>
            );
          case 'table':
            return (
              <View key={i} style={{ borderWidth: StyleSheet.hairlineWidth, borderColor: colors.border, borderRadius: radius.md, overflow: 'hidden' }}>
                <View style={{ flexDirection: 'row', backgroundColor: colors.surfaceAlt }}>
                  {b.head.map((c, j) => <View key={j} style={styles.cell}><Text variant="label"><Spans inline={c} variant="bodySmall" /></Text></View>)}
                </View>
                {b.rows.map((r, ri) => (
                  <View key={ri} style={{ flexDirection: 'row', borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: colors.border }}>
                    {r.map((c, j) => <View key={j} style={styles.cell}><Text variant="bodySmall"><Spans inline={c} variant="bodySmall" /></Text></View>)}
                  </View>
                ))}
              </View>
            );
        }
      })}
    </View>
  );
}
const styles = StyleSheet.create({
  root: { gap: 12 },
  list: { gap: 6 },
  li: { flexDirection: 'row', gap: 8 },
  bullet: { width: 18 },
  cell: { flex: 1, padding: 8, minWidth: 0 },
});
