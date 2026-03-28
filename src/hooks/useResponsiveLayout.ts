import { useWindowDimensions } from 'react-native';

export type DeviceType = 'mobile' | 'tablet' | 'desktop';

export const useResponsiveLayout = () => {
  const { width, height } = useWindowDimensions();
  
  // Breakpoints
  let deviceType: DeviceType = 'mobile';
  if (width >= 1024) {
    deviceType = 'desktop';
  } else if (width >= 768) {
    deviceType = 'tablet';
  }

  const isMobile = deviceType === 'mobile';
  const isTablet = deviceType === 'tablet';
  const isDesktop = deviceType === 'desktop';

  // Responsive values
  const getNumColumns = () => {
    if (isDesktop) return 4;
    if (isTablet) return 3;
    return 2;
  };

  return {
    width,
    height,
    deviceType,
    isMobile,
    isTablet,
    isDesktop,
    numColumns: getNumColumns(),
  };
};
