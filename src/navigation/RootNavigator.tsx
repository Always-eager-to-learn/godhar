import AuthNavigator from './AuthNavigator';
import MainNavigator from './MainNavigator';

const RootNavigator = () => {
  const isLoggedIn = false;

  if (isLoggedIn) {
    return <MainNavigator />;
  } else if (!isLoggedIn) {
    console.log('hi');
    return <AuthNavigator />;
  }
};

export default RootNavigator;
