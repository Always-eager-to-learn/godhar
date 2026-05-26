import { NativeStackNavigationProp } from '@react-navigation/native-stack';

export type NavigatorType = { Login: undefined; SignUp: undefined };

export type LoginNavigatorProp = NativeStackNavigationProp<
  NavigatorType,
  'Login'
>;

export type SignUpNavigatorProp = NativeStackNavigationProp<
  NavigatorType,
  'SignUp'
>;
