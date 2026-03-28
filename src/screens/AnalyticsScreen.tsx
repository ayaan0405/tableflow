import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Typography } from '../components/Typography';
import { Card } from '../components/Card';
import { StatCard } from '../components/StatCard';
import { colors, spacing } from '../theme/theme';

export const AnalyticsScreen = () => {
  // Mock Data for Analytics
  const peakHours = [
    { hour: '11am', volume: 0.3 },
    { hour: '12pm', volume: 0.8 },
    { hour: '1pm', volume: 0.9 },
    { hour: '2pm', volume: 0.5 },
    { hour: '5pm', volume: 0.4 },
    { hour: '6pm', volume: 0.7 },
    { hour: '7pm', volume: 1.0 },
    { hour: '8pm', volume: 0.8 },
  ];

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Typography variant="h2" style={styles.title}>Daily Performance</Typography>
      
      <View style={styles.statsRow}>
        <StatCard title="Avg Dining Time" value="45m" subtitle="-3m from yesterday" />
        <StatCard title="Table Turnover" value="2.4x" subtitle="+0.2x from yesterday" />
        <StatCard title="Total Guests" value="124" />
      </View>

      <Typography variant="h3" style={styles.sectionTitle}>Peak Hours</Typography>
      
      <View style={styles.chartCardWrapper}> {/* Replaced Card here */}
        <View style={styles.chartContainer}>
          {peakHours.map((data, index) => (
            <View key={index} style={styles.barWrapper}>
              <View style={[styles.bar, { height: `${data.volume * 100}%` }]} />
              <Typography variant="caption" color="muted" style={styles.barLabel}>
                {data.hour}
              </Typography>
            </View>
          ))}
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: spacing.md,
  },
  title: {
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    marginTop: spacing.xl,
    marginBottom: spacing.md,
  },
  statsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -spacing.sm,
  },
  chartCardWrapper: {
    backgroundColor: colors.surface,
    padding: spacing.lg,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    height: 300,
  },
  chartContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    paddingBottom: spacing.xl, // Space for labels
    paddingTop: spacing.md,
  },
  barWrapper: {
    flex: 1,
    height: '100%',
    alignItems: 'center',
    justifyContent: 'flex-end',
    marginHorizontal: 4,
  },
  bar: {
    width: '100%',
    maxWidth: 40,
    backgroundColor: colors.primary,
    borderTopLeftRadius: 4,
    borderTopRightRadius: 4,
  },
  barLabel: {
    position: 'absolute',
    bottom: -25,
    fontSize: 10,
    transform: [{ rotate: '-45deg' }],
  }
});
