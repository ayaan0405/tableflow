import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { spacing, typography, useTheme } from '../theme/theme';
import { TableStatus } from '../types';

interface BadgeProps {
  status: TableStatus;
}

export const Badge: React.FC<BadgeProps> = ({ status }) => {
  const { colors } = useTheme();

  const getStatusColor = () => {
    switch (status) {
      case 'available': return colors.status.available;
      case 'occupied': return colors.status.occupied;
      case 'reserved': return colors.status.reserved;
      case 'cleaning': return colors.status.cleaning;
      default: return colors.textMuted;
    }
  };

  return (
    <View style={[styles.badge, { backgroundColor: getStatusColor() }]}>
      <Text style={[styles.text, { color: colors.statusText[status] || colors.surface }]}>
        {status.toUpperCase()}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: 16,
    alignSelf: 'flex-start',
  },
  text: {
    fontFamily: typography.fontFamily,
    fontWeight: typography.weights.bold,
  }
});
