import { useNavigation } from '@react-navigation/core';
import { CommonActions, StackActions } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useCallback, useMemo } from 'react';

import RootStackParams from '@navigation/types/RootStackParams';
import type { CustomBackNavigationAction } from '@types';

const useAppNavigation = () => {
  const { navigate, push, dispatch, addListener, getState, setOptions } =
    useNavigation<NativeStackNavigationProp<RootStackParams>>();

  const goBack = useCallback(() => {
    const customBackNavigationAction: CustomBackNavigationAction = {
      ...CommonActions.goBack(),
      payload: { isTriggeredProgrammatically: true },
    };
    dispatch(customBackNavigationAction);
  }, [dispatch]);

  const replace = useCallback(
    (name: string, params?: Record<string, unknown>) => {
      const customReplaceNavigationAction = {
        ...StackActions.replace(name, params),
        payload: { isTriggeredProgrammatically: true, name, params },
      };
      dispatch(customReplaceNavigationAction);
    },
    [dispatch],
  );

  const popToTop = useCallback(() => {
    const customBackNavigationAction: CustomBackNavigationAction = {
      ...StackActions.popToTop(),
      payload: { isTriggeredProgrammatically: true },
    };
    dispatch(customBackNavigationAction);
  }, [dispatch]);

  const popTo = useCallback(
    (name: string, params?: Record<string, unknown>, merge?: boolean) => {
      const customPopToNavigationAction = {
        ...StackActions.popTo(name, params, { merge }),
        payload: { isTriggeredProgrammatically: true, name, params, merge },
      };
      dispatch(customPopToNavigationAction);
    },
    [dispatch],
  );

  return useMemo(
    () => ({ navigate, goBack, push, addListener, getState, replace, popToTop, popTo, setOptions }),
    [navigate, goBack, push, addListener, getState, replace, popToTop, popTo, setOptions],
  );
};

export default useAppNavigation;
