import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { COPY } from '@/content/copy';
import { FOUNDATION_COPY } from '@/content/foundation';
import { useDeleteData } from '@/hooks/useDeleteData';
import { useProfile } from '@/hooks/useProfile';
import { AppIcon } from '@/ui/components/AppIcon';
import { Card } from '@/ui/components/Card';
import { OnboardingText } from '@/ui/components/OnboardingText';
import { ProfileHeaderCard } from '@/ui/components/ProfileHeaderCard';
import { ScreenContainer } from '@/ui/components/ScreenContainer';
import { SecondaryButton } from '@/ui/components/SecondaryButton';
import { SectionLabel } from '@/ui/components/SectionLabel';
import { SettingsRow } from '@/ui/components/SettingsRow';
import { TabHeader } from '@/ui/components/TabHeader';
import { theme } from '@/ui/theme';

export default function Profile() {
  const profile = useProfile();
  const confirmDelete = useDeleteData();

  return (
    <ScreenContainer edges={['top', 'left', 'right']}>
      <TabHeader title={FOUNDATION_COPY.tabs.profile} avatar />
      {profile && (
        <>
          <ProfileHeaderCard summary={profile.summary} />

          <View style={styles.section}>
            <SectionLabel style={styles.sectionLabel}>{COPY['prof.section.rhythm']}</SectionLabel>
            <AppIcon name="tune" color={theme.color.textMuted} />
          </View>
          <Card>
            <SettingsRow
              icon="bell"
              title={COPY['prof.notif']}
              subtitle={COPY['prof.notif.sub']}
              toggle={{ value: profile.notifications, onChange: profile.toggleNotifications }}
            />
            {profile.permissionOff && (
              <View style={styles.notice}>
                <OnboardingText variant="accent">{COPY['prof.notifOsOff']}</OnboardingText>
                <SecondaryButton label={COPY['prof.openSettings']} onPress={profile.openSettings} />
              </View>
            )}
            <SettingsRow
              divider
              icon="bulb"
              title={COPY['prof.nudge']}
              subtitle={COPY['prof.nudge.sub']}
              toggle={{ value: profile.nudge, onChange: profile.toggleNudge }}
            />
            {!profile.nudge && <OnboardingText variant="small">{COPY['prof.nudgeOff']}</OnboardingText>}
            <SettingsRow divider soon icon="log" title={COPY['prof.calendar']} subtitle={COPY['prof.calendar.sub']} />
            <SettingsRow divider soon icon="laptop" title={COPY['prof.devices']} subtitle={COPY['prof.devices.sub']} />
          </Card>

          <View style={styles.section}>
            <SectionLabel style={styles.sectionLabel}>{COPY['prof.section.privacy']}</SectionLabel>
            <AppIcon name="lock" color={theme.color.textMuted} />
          </View>
          <Card>
            <SettingsRow
              icon="insight"
              title={COPY['prof.myData']}
              subtitle={COPY['prof.myData.sub']}
              onPress={() => router.push('/profile/data')}
            />
            <SettingsRow divider soon icon="download" title={COPY['prof.export']} subtitle={COPY['prof.export.sub']} />
            <SettingsRow divider icon="trash" title={COPY['prof.delete']} subtitle={COPY['prof.delete.sub']} onPress={confirmDelete} />
          </Card>

          <Card style={styles.privacy}>
            <AppIcon name="shield" />
            <OnboardingText variant="small" style={styles.privacyText}>{COPY['prof.privacyNote']}</OnboardingText>
          </Card>
          <OnboardingText variant="small" style={styles.version}>{COPY['prof.version']}</OnboardingText>
          <Card>
            <SettingsRow icon="play" title={COPY['prof.demo']} onPress={() => router.push('/profile/demo')} />
          </Card>
        </>
      )}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  section: { flexDirection: 'row', alignItems: 'center', gap: theme.space(2) },
  sectionLabel: { flex: 1 },
  notice: { gap: theme.space(2) },
  privacy: { flexDirection: 'row', gap: theme.space(3) },
  privacyText: { flex: 1 },
  version: { textAlign: 'center' },
});
