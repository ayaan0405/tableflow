import React from 'react';
import { Text, StyleSheet, TextProps } from 'react-native';
import { typography, useTheme } from '../theme/theme';

interface TypographyProps extends TextProps {
  variant?: 'h1' | 'h2' | 'h3' | 'body' | 'caption';
  color?: 'default' | 'muted' | 'primary' | string;
}

export const Typography: React.FC<TypographyProps> = ({ 
  children, 
  variant = 'body', 
  color = 'default',
  style, 
  ...props 
}) => {
  const { colors } = useTheme();

  const getTextColor = () => {
    switch(color) {
      case 'default': return colors.text;
      case 'muted': return colors.textMuted;
      case 'primary': return colors.primary;
      default: return color;
    }
  };

  return (
    <Text 
      style={[
        styles[variant], 
        { color: getTextColor() },
        style
      ]} 
      {...props}
    >
      {children}
    </Text>
  );
};

const styles = StyleSheet.create({
  h1: {
    fontFamily: typography.headingFamily,
    fontSize: typography.sizes.xxxl,
    fontWeight: typography.weights.bold,
  },
  h2: {
    fontFamily: typography.headingFamily,
    fontSize: typography.sizes.xl,
    fontWeight: typography.weights.bold,
  },
  h3: {
    fontFamily: typography.headingFamily,
    fontSize: typography.sizes.lg,
    fontWeight: typography.weights.bold,
  },
  body: {
    fontFamily: typography.fontFamily,
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.regular,
  },
  caption: {
    fontFamily: typography.fontFamily,
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.regular,
  }
});
