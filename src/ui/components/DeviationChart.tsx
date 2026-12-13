import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Circle, Line, Path, Text as SvgText } from 'react-native-svg';

import { COPY } from '../../content/copy';
import { INSIGHT_COPY } from '../../content/insight';
import type { useWeekSummary } from '../../hooks/useWeekSummary';
import { theme } from '../theme';
import { AppIcon } from './AppIcon';
import { Card } from './Card';
import { Chip } from './Chip';
import { OnboardingText } from './OnboardingText';

type Chart = NonNullable<ReturnType<typeof useWeekSummary>['summary']>['chart'];

// Garis bantu mengikuti teks sumbu "+60m terlambat" dan "−15m lebih awal".
const AXIS_LATE = 60;
const AXIS_EARLY = -15;
const HEIGHT = theme.space(52);
const PAD_TOP = theme.space(8);
const PAD_BOTTOM = theme.space(12);
const PAD_X = theme.space(5);

export function DeviationChart({ subtitle, points, accessibilityLabel }: Chart) {
  const [width, setWidth] = useState(0);
  const deltas = points.flatMap(({ delta }) => delta ?? []);
  const max = Math.max(AXIS_LATE, ...deltas);
  const min = Math.min(AXIS_EARLY, ...deltas);
  const step = (width - PAD_X * 2) / Math.max(1, points.length - 1);
  const x = (index: number) => PAD_X + index * step;
  const y = (delta: number) => PAD_TOP + ((max - delta) / (max - min)) * (HEIGHT - PAD_TOP - PAD_BOTTOM);

  // Malam tanpa data memutus garis.
  const segments: { x: number; y: number }[][] = [[]];
  points.forEach(({ delta }, index) => {
    if (delta === null) segments.push([]);
    else segments[segments.length - 1].push({ x: x(index), y: y(delta) });
  });
  const line = (segment: { x: number; y: number }[]) => (
    segment.map((point, index) => `${index ? 'L' : 'M'}${point.x} ${point.y}`).join(' ')
  );
  const label = { fill: theme.color.textMuted, fontFamily: theme.font.family, fontSize: theme.font.small };

  return (
    <Card style={styles.card}>
      <View style={styles.header}>
        <View style={styles.flex}>
          <OnboardingText variant="heading">{COPY['ins.chart.title']}</OnboardingText>
          <OnboardingText variant="small">{subtitle}</OnboardingText>
        </View>
        <Chip label={INSIGHT_COPY.days} />
      </View>
      <View
        accessible
        accessibilityRole="image"
        accessibilityLabel={accessibilityLabel}
        style={styles.plot}
        onLayout={(event) => setWidth(event.nativeEvent.layout.width)}
      >
        {width > 0 && (
          <Svg width={width} height={HEIGHT}>
            {[AXIS_LATE, AXIS_EARLY].map((value) => (
              <Line key={value} x1={PAD_X} x2={width - PAD_X} y1={y(value)} y2={y(value)} stroke={theme.color.border} />
            ))}
            <Line x1={PAD_X} x2={width - PAD_X} y1={y(0)} y2={y(0)} stroke={theme.color.textMuted} strokeDasharray="4 4" />
            <SvgText {...label} x={width - theme.space(2)} y={y(AXIS_LATE) - theme.space(1)} textAnchor="end">{COPY['ins.chart.axisLate']}</SvgText>
            <SvgText {...label} x={width - theme.space(2)} y={HEIGHT - theme.space(1)} textAnchor="end">{COPY['ins.chart.axisEarly']}</SvgText>
            {segments.filter((segment) => segment.length > 1).map((segment) => (
              <Path
                key={`area-${segment[0].x}`}
                d={`${line(segment)} L${segment[segment.length - 1].x} ${y(0)} L${segment[0].x} ${y(0)} Z`}
                fill={theme.color.accent}
                fillOpacity={0.12}
              />
            ))}
            {segments.filter((segment) => segment.length > 1).map((segment) => (
              <Path key={`line-${segment[0].x}`} d={line(segment)} stroke={theme.color.accent} strokeWidth={2} fill="none" />
            ))}
            {points.map(({ key, delta, label: text }, index) => (delta === null ? (
              <Circle key={key} cx={x(index)} cy={y(0)} r={theme.space(1)} fill={theme.color.surface} stroke={theme.color.neutralBar} strokeWidth={2} />
            ) : [
              <Circle key={key} cx={x(index)} cy={y(delta)} r={theme.space(1)} fill={theme.color.accent} />,
              <SvgText
                key={`${key}-label`}
                {...label}
                fill={theme.color.text}
                x={x(index)}
                y={delta < 0 ? y(delta) + theme.space(5) : y(delta) - theme.space(2)}
                textAnchor="middle"
              >
                {text}
              </SvgText>,
            ]))}
          </Svg>
        )}
        <View style={styles.days}>
          {points.map(({ key, day, current }) => (
            <OnboardingText key={key} variant={current ? 'accent' : 'small'} numberOfLines={1} adjustsFontSizeToFit style={styles.day}>{day}</OnboardingText>
          ))}
        </View>
      </View>
      <View style={styles.note}>
        <AppIcon name="info" color={theme.color.textMuted} />
        <OnboardingText variant="small" style={styles.noteText}>{COPY['ins.chart.note']}</OnboardingText>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { gap: theme.space(3) },
  header: { flexDirection: 'row', flexWrap: 'wrap', gap: theme.space(2) },
  flex: { flexGrow: 1, flexShrink: 1, flexBasis: '55%' },
  plot: { borderRadius: theme.radius.button, backgroundColor: theme.color.bg, paddingBottom: theme.space(2) },
  days: { flexDirection: 'row', paddingHorizontal: theme.space(1) },
  day: { flex: 1, textAlign: 'center' },
  note: { flexDirection: 'row', gap: theme.space(2), padding: theme.space(3), borderRadius: theme.radius.button, backgroundColor: theme.color.bg },
  noteText: { flex: 1 },
});
