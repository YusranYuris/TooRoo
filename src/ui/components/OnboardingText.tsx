import { StyleSheet, Text, type TextProps } from 'react-native';

import { theme } from '../theme';

type Variant = 'title' | 'heading' | 'body' | 'muted' | 'small' | 'accent';

export function OnboardingText({ variant = 'body', style, ...props }: TextProps & { variant?: Variant }) {
  return <Text {...props} style={[styles.base, styles[variant], style]} />;
}

const styles = StyleSheet.create({
  base: { fontFamily: theme.font.family, color: theme.color.text },
  title: { fontSize: theme.font.title, fontFamily: theme.font.semibold },
  heading: { fontSize: theme.font.heading, fontFamily: theme.font.medium },
  body: { fontSize: theme.font.body },
  muted: { fontSize: theme.font.body, color: theme.color.textMuted },
  small: { fontSize: theme.font.small, color: theme.color.textMuted },
  accent: { fontSize: theme.font.small, color: theme.color.accentSoft },
});
