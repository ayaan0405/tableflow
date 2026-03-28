import React from 'react';
import { View, StyleSheet, ViewProps } from 'react-native';
import { spacing, useTheme } from '../theme/theme';

interface CardProps extends ViewProps {
  children: React.ReactNode;
  variant?: 'default' | 'highlight';
}

export const Card: React.FC<CardProps> = ({ children, variant = 'default', style, ...props }) => {
  const { colors } = useTheme();

  return (
    <View 
      style={[
        styles.card,
        { backgroundColor: colors.surface, borderColor: colors.border },
        variant === 'highlight' && { backgroundColor: colors.surfaceHighlight, borderColor: colors.primary },
        style
      ]} 
      {...props}
    >
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: 12,
    padding: spacing.md,
    borderWidth: 1,
  }
});
