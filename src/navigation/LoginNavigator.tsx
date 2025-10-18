import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { DefaultStackScreenOptions, ScreenList } from '@navigation/constants';
import LoginStackParams from '@navigation/types/LoginStackParams';
import Login from '@features/login/screens/Login';
import OTPVerification from '@features/login/screens/OTPVerification';

const LoginStack = createNativeStackNavigator<LoginStackParams>();

const LoginScreenOptions = () => ({
  gestureEnabled: true,
  headerShown: true,
  headerShadowVisible: true,
  headerTitle: '',
  headerStyle: {
    backgroundColor: '#000',
    borderBottomWidth: 5,
    borderBottomColor: '#fff',
  },
  headerTintColor: '#fff',
});

const LoginNavigator = () => {
  return (
    <LoginStack.Navigator
      initialRouteName={ScreenList.Login}
      screenOptions={DefaultStackScreenOptions}
    >
      <LoginStack.Screen
        name={ScreenList.Login}
        options={LoginScreenOptions()}
        component={Login}
      />

      <LoginStack.Screen
        name={ScreenList.OTPVerification}
        options={LoginScreenOptions()}
        component={OTPVerification}
      />
    </LoginStack.Navigator>
  );
};

export default LoginNavigator;
