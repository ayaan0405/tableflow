import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Card } from './Card';
import { Typography } from './Typography';
import { spacing, useTheme } from '../theme/theme';

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon?: React.ReactNode;
  tintColor?: string;
}

export const StatCard: React.FC<StatCardProps> = ({ title, value, subtitle, icon, tintColor }) => {
  const { colors } = useTheme();
  
  return (
    <Card style={[
      styles.container,
      { backgroundColor: colors.surface, borderColor: colors.border },
      tintColor ? { borderTopWidth: 4, borderTopColor: tintColor } : null
    ]}>
      <View style={styles.header}>
        <Typography variant="caption" color="muted">{title}</Typography>
        {icon}
      </View>
      <Typography 
        variant="h2" 
        style={styles.value}
        color={tintColor}
      >
        {value}
      </Typography>
      {subtitle && (
        <Typography variant="caption" color="muted" style={styles.subtitle}>{subtitle}</Typography>
      )}
    </Card>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    minWidth: 140, // Ensure decent size in flex layouts
    margin: spacing.sm,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  value: {
    marginTop: spacing.xs,
  },
  subtitle: {
    marginTop: spacing.xs,
  }
});
