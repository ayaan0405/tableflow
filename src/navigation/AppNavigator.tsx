import React, { useState, useRef } from 'react';
import { View, StyleSheet, ScrollView, PanResponder, Dimensions, TouchableOpacity } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { FloorScreen } from '../screens/FloorScreen';
import { WaitlistScreen } from '../screens/WaitlistScreen';
import { useResponsiveLayout } from '../hooks/useResponsiveLayout';
import { typography, spacing, useTheme } from '../theme/theme';
import { Typography } from '../components/Typography';
import { Ionicons } from '@expo/vector-icons';

const Tab = createBottomTabNavigator();

const MobileNavigator = () => {
  const { colors } = useTheme();

  return (
    <Tab.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: colors.surface },
        headerTintColor: colors.text,
        tabBarStyle: { backgroundColor: colors.surface, borderTopColor: colors.border },
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
      }}
    >
      <Tab.Screen name="Floor" component={FloorScreen} />
      <Tab.Screen name="Waitlist" component={WaitlistScreen} />
    </Tab.Navigator>
  );
};

const TabletDesktopView = () => {
  const { isTablet } = useResponsiveLayout();
  const { colors, mode, toggleTheme } = useTheme();
  
  // Window width
  const { width: windowWidth } = Dimensions.get('window');
  const initialWidth = Math.max(300, windowWidth * 0.66);
  
  const leftWidthRef = useRef(initialWidth);
  const [leftWidth, setLeftWidth] = useState(initialWidth);

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onPanResponderGrant: () => {
        leftWidthRef.current = leftWidth;
      },
      onPanResponderMove: (evt, gestureState) => {
        const currentWindowWidth = Dimensions.get('window').width;
        const minLeftWidth = 320; // Minimum width for Floor Map
        const maxLeftWidth = currentWindowWidth - 320; // Minimum width for Waitlist Sidebar
        
        let newWidth = leftWidthRef.current + gestureState.dx;
        newWidth = Math.min(Math.max(newWidth, minLeftWidth), maxLeftWidth);
        
        setLeftWidth(newWidth);
      },
    })
  ).current;
  
  return (
    <View style={[styles.desktopContainer, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { backgroundColor: colors.surface, borderBottomColor: colors.border }]}>
        <View style={styles.logoContainer}>
          <Typography variant="h1" color="primary">Table</Typography>
          <Typography variant="h1" color="secondary">Flow</Typography>
        </View>
        <View style={styles.headerRight}>
          <View style={[styles.liveIndicator, { backgroundColor: colors.status.available + '40' }]}>
            <View style={[styles.liveDot, { backgroundColor: colors.statusText.available }]} />
            <Typography variant="caption" color="text">Live</Typography>
          </View>
          <TouchableOpacity onPress={toggleTheme} style={styles.themeToggleBtn}>
            <Ionicons 
              name={mode === 'dark' ? 'sunny' : 'moon'} 
              size={24} 
              color={colors.text} 
            />
          </TouchableOpacity>
        </View>
      </View>
      <View style={styles.contentRow}>
        <View style={[styles.leftPanel, { width: leftWidth }]}>
          <FloorScreen />
        </View>
        
        {/* Draggable Divider */}
        <View 
          {...panResponder.panHandlers} 
          style={[styles.resizer, { backgroundColor: colors.surface, borderColor: colors.border }]}
        >
          <View style={[styles.resizerHandle, { backgroundColor: colors.primary }]} />
        </View>

        <View style={styles.rightPanel}>
          <WaitlistScreen />
        </View>
      </View>
    </View>
  );
};

export const AppNavigator = () => {
  const { isMobile } = useResponsiveLayout();

  return (
    <NavigationContainer>
      {isMobile ? <MobileNavigator /> : <TabletDesktopView />}
    </NavigationContainer>
  );
};

const styles = StyleSheet.create({
  desktopContainer: {
    flex: 1,
  },
  header: {
    padding: 20,
    borderBottomWidth: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logoContainer: {
    flexDirection: 'row',
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  liveIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: 12,
  },
  liveDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: spacing.xs,
  },
  themeToggleBtn: {
    padding: spacing.xs,
  },
  contentRow: {
    flex: 1,
    flexDirection: 'row',
  },
  leftPanel: {
    // Width is set dynamically via style prop
  },
  resizer: {
    width: 16,
    justifyContent: 'center',
    alignItems: 'center',
    // @ts-ignore - cursor is a web-only style that works in expo-web
    cursor: 'col-resize', 
    borderLeftWidth: 1,
    borderRightWidth: 1,
    zIndex: 10, 
  },
  resizerHandle: {
    width: 4,
    height: 40,
    borderRadius: 2,
  },
  rightPanel: {
    flex: 1,
  }
});
