import type { PropsWithChildren } from 'react';
import { StyleSheet, Text } from 'react-native';
import { router, type Href } from 'expo-router';

import { FOUNDATION_COPY } from '../../content/foundation';
import { theme } from '../theme';
import { Card } from './Card';
import { ScreenContainer } from './ScreenContainer';
import { SecondaryButton } from './SecondaryButton';
import { TabHeader } from './TabHeader';

interface PlaceholderScreenProps extends PropsWithChildren {
  title: string;
  description?: string;
  tab?: boolean;
  backTo?: Href;
}

export function PlaceholderScreen({ title, description, tab = false, backTo, children }: PlaceholderScreenProps) {
  return (
    <ScreenContainer edges={tab ? ['top', 'left', 'right'] : undefined}>
      <TabHeader title={title} avatar={tab} />
      <Card>
        {description && <Text style={styles.body}>{description}</Text>}
        <Text style={styles.body}>{FOUNDATION_COPY.placeholder}</Text>
      </Card>
      {children}
      {backTo && (
        <SecondaryButton
          label={FOUNDATION_COPY.back}
          onPress={() => {
            if (router.canGoBack()) router.back();
            else router.replace(backTo);
          }}
        />
      )}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  body: { color: theme.color.textMuted, fontFamily: theme.font.family, fontSize: theme.font.body },
});
