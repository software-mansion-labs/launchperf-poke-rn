import { NativeModule, requireNativeModule } from 'expo';

declare class AppStartupModule extends NativeModule<{}> {
  reportInitiallyDrawn(): void;
  reportFullyDrawn(): void;
}

export default requireNativeModule<AppStartupModule>('AppStartupModule');
