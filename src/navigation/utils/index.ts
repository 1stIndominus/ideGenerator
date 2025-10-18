import { createNavigationContainerRef } from '@react-navigation/native';

import { ScreenList } from '@navigation/constants';
import RootStackParams from '@navigation/types/RootStackParams';

export const navigationRef = createNavigationContainerRef<RootStackParams>();

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function navigate(name: keyof RootStackParams, params?: any) {
  if (navigationRef.isReady()) {
    // @ts-ignore
    navigationRef.navigate(name, params);
  }
}

export function goBack() {
  if (navigationRef.isReady()) {
    navigationRef.goBack();
  }
}

export function resetToLoginNavigator() {
  if (navigationRef.isReady()) {
    navigationRef.resetRoot({
      index: 0,
      routes: [{ name: ScreenList.LoginNavigator }],
    });
  }
}

export type NavigateFuncType = typeof navigate;
export type GoBackFuncType = typeof goBack;
