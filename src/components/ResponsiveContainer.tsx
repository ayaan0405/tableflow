import React from 'react';
import { View, StyleSheet } from 'react-native';
import { spacing } from '../theme/theme';

interface ResponsiveContainerProps {
  children: React.ReactNode;
  rowOnLargeScreen?: boolean;
}

export const ResponsiveContainer: React.FC<ResponsiveContainerProps> = ({ 
  children, 
  rowOnLargeScreen = false 
}) => {
  return (
    <View style={[styles.container, rowOnLargeScreen && styles.row]}>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: spacing.md,
  },
  row: {
    // Only apply row styling via external media queries or when manually triggered by hook
    // We will handle specific layout in the screen components
  }
});
