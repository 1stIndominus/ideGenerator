import { createNativeStackNavigator } from '@react-navigation/native-stack';
import RootStackParams from '@navigation/types/RootStackParams';
import { DefaultStackScreenOptions, ScreenList } from '@navigation/constants';
import LoginNavigator from '@navigation/LoginNavigator';

const RootStack = createNativeStackNavigator<RootStackParams>();

export const Navigator = () => {
  const isUserFullyLoggedIn = false;
  return (
    <RootStack.Navigator screenOptions={DefaultStackScreenOptions}>
      {!isUserFullyLoggedIn && (
        <RootStack.Screen
          name={ScreenList.LoginNavigator}
          options={{ animation: 'none' }}
          component={LoginNavigator}
        />
      )}
    </RootStack.Navigator>
  );
};
