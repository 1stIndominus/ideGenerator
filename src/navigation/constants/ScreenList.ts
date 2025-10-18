export enum ScreenList {
  // initial native screen we cannot navigate to this screen
  SplashScreen = 'SplashScreen',

  // stacks, tabs, navigators
  LoginNavigator = 'LoginNavigator',
  TabNavigator = 'TabNavigator',

  // login screens
  Login = 'Login',
  OTPVerification = 'OTPVerification',
  ForgotPassword = 'ForgotPassword',
  ResendPasswordResetCode = 'ResendPasswordResetCode',

  // tab screens
  Home = 'Home',
}
