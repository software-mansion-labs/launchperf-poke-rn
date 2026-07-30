import { Platform } from 'react-native';
import AppStartupModule from './src/AppStartupModule';

export function reportInitiallyDrawn() {
  if (Platform.OS === 'ios') {
    return AppStartupModule.reportInitiallyDrawn();
  }
}

export function reportFullyDrawn() {
  if (Platform.OS === 'android' || Platform.OS === 'ios') {
    return AppStartupModule.reportFullyDrawn();
  }
}
