import { ScreenList } from '@navigation/constants';
import { NavigatorScreenParams } from '@react-navigation/native';
import LoginStackParams from '@navigation/types/LoginStackParams';

type RootStackParams = {
  [ScreenList.LoginNavigator]: NavigatorScreenParams<LoginStackParams>;
};
export default RootStackParams;
