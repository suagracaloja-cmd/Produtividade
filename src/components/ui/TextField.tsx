import React from 'react';
import { StyleSheet, TextInput, TextInputProps, View } from 'react-native';
import { useTheme } from '@/theme/ThemeProvider';
import { MIN_TOUCH } from '@/theme/tokens';
import { Text } from './Text';

export interface TextFieldProps extends TextInputProps {
  label: string;
  error?: string;
  hint?: string;
}

export function TextField({ label, error, hint, multiline, style, ref, ...rest }: TextFieldProps & { ref?: React.Ref<React.ComponentRef<typeof TextInput>> }) {
  const { colors, radius, fonts, scale } = useTheme();
  return (
    <View style={styles.wrap}>
      <Text variant="label">{label}</Text>
      <TextInput
        ref={ref}
        accessibilityLabel={label}
        placeholderTextColor={colors.textMuted}
        multiline={multiline}
        {...rest}
        style={[
          styles.input,
          { color: colors.text, backgroundColor: colors.surface, borderColor: error ? colors.danger : colors.border, borderRadius: radius.md, fontFamily: fonts.regular, fontSize: 16 * scale, minHeight: multiline ? 110 : MIN_TOUCH + 6, textAlignVertical: multiline ? 'top' : 'center' },
          style,
        ]}
      />
      {error ? <Text variant="caption" color="danger" accessibilityLiveRegion="polite">{error}</Text> : hint ? <Text variant="caption" color="textMuted">{hint}</Text> : null}
    </View>
  );
}
const styles = StyleSheet.create({ wrap: { gap: 6 }, input: { borderWidth: 1, paddingHorizontal: 14, paddingVertical: 10 } });
