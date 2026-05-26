import {
  Text,
  View,
  StyleSheet,
  TextInput,
  Alert,
  KeyboardAvoidingView,
  ScrollView,
} from 'react-native';
import { LoginNavigatorProp } from '../types/auth';
import { baseClasses } from '../styles';
import { useRef, useState } from 'react';
import { AuthButtons, InputField } from '../components';
import { supabase } from '../services';

type Props = {
  navigation: LoginNavigatorProp;
};

const LoginScreen = ({ navigation }: Props) => {
  function navigateSignUp() {
    navigation.navigate('SignUp');
  }

  function changeFocusToPassword() {
    passwordRef.current?.focus();
  }

  async function handleLogin() {
    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({
      email: email,
      password: password,
    });
    if (error) Alert.alert(error.message);
    setLoading(false);
  }

  const [email, onChangeEmail] = useState('');
  const [password, onChangePassword] = useState('');
  const passwordRef = useRef<TextInput>(null);
  const [loading, setLoading] = useState(false);

  return (
    <KeyboardAvoidingView style={styles.loginPage} behavior="padding">
      <ScrollView
        contentContainerStyle={[baseClasses.flex, baseClasses.flexGrow]}
      >
        <Text>Login</Text>

        <View style={[baseClasses.minHeight_150]}>
          <View style={[baseClasses.flex]}>
            <InputField
              heading="Email"
              baseValue={email}
              baseStateChange={onChangeEmail}
              keyboardType="email-address"
              returnKeyType="next"
              onSubmitEditing={changeFocusToPassword}
            />
            <InputField
              heading="Password"
              baseValue={password}
              baseStateChange={onChangePassword}
              keyboardType="default"
              returnKeyType="done"
              password
              ref={passwordRef}
              onSubmitEditing={handleLogin}
            />
          </View>
        </View>

        <AuthButtons
          navigationText="First Time, Let's Sign Up"
          mainButtonText="Login"
          loading={loading}
          navigation={navigateSignUp}
          handleMainTask={handleLogin}
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  loginPage: {
    flex: 1,
    padding: 10,
  },
  signUpButton: {
    padding: 5,
  },
  signUpButtonText: {
    textDecorationLine: 'underline',
  },
});

export default LoginScreen;
