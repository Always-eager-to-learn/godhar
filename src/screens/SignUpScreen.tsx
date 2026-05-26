import {
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  ScrollView,
  View,
  TextInput,
  Alert,
  Pressable,
  AppState,
} from 'react-native';
import { SignUpNavigatorProp } from '../types/auth';
import { baseClasses } from '../styles';
import { InputField, AuthButtons, ModalElement } from '../components';
import React, { useRef, useState, useEffect } from 'react';
import { supabase } from '../services';
import useAuthStore from '../store/useAuthStore';

type Props = {
  navigation: SignUpNavigatorProp;
};

const SignUpScreen = ({ navigation }: Props) => {
  function redirectToLogin() {
    navigation.navigate('Login');
  }

  function changeFocusToElement(element: React.RefObject<TextInput | null>) {
    element?.current?.focus();
  }

  async function handleSignUp() {
    setLoading(true);
    const {
      data: { session },
      error,
    } = await supabase.auth.signUp({
      email: email,
      password: password,
    });
    if (error) {
      Alert.alert(error.message);
      return;
    }
    if (!session) {
      setLoading(false);
      setEmailValidateModal(true);
    }
  }

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const emailAddressField = useRef<TextInput>(null);
  const passwordField = useRef<TextInput>(null);
  const { setAuthentication } = useAuthStore();
  const [showValidatedMessage, setShowValidatedMessage] = useState(false);
  const [emailValidateModal, setEmailValidateModal] = useState(false);
  const appState = useRef(AppState.currentState);
  const emailRef = useRef('');
  const passwordRef = useRef('');

  useEffect(() => {
    if (showValidatedMessage) return;
    const timeOut = setTimeout(() => {
      setShowValidatedMessage(true);
    }, 6000);

    return () => {
      clearTimeout(timeOut);
    };
  }, [showValidatedMessage]);

  useEffect(() => {
    emailRef.current = email;
  }, [email]);

  useEffect(() => {
    passwordRef.current = password;
  }, [password]);

  useEffect(() => {
    const subscription = AppState.addEventListener(
      'change',
      async nextAppState => {
        if (
          appState.current.match(/inactive|background/) &&
          nextAppState === 'active'
        ) {
          console.log('App has come to foreground');
          const {
            data: { user },
            error,
          } = await supabase.auth.signInWithPassword(email, password);
          console.log(user);
          if (error) {
            Alert.alert('error occured');
          }
        }

        appState.current = nextAppState;
      },
    );

    return () => {
      subscription.remove();
    };
  }, []);

  return (
    <KeyboardAvoidingView style={[styles.container]}>
      <ScrollView
        contentContainerStyle={[baseClasses.flex, baseClasses.flexGrow]}
      >
        <Text>Sign Up</Text>
        <View style={styles.textContainer}>
          <InputField
            heading="Name"
            baseValue={name}
            baseStateChange={setName}
            keyboardType="default"
            returnKeyType="next"
            onSubmitEditing={() => changeFocusToElement(emailAddressField)}
          />
          <InputField
            heading="Email"
            baseValue={email}
            baseStateChange={setEmail}
            keyboardType="email-address"
            returnKeyType="next"
            ref={emailAddressField}
            onSubmitEditing={() => changeFocusToElement(passwordField)}
          />
          <InputField
            heading="Password"
            baseValue={password}
            baseStateChange={setPassword}
            keyboardType="default"
            returnKeyType="done"
            password
            ref={passwordField}
            onSubmitEditing={handleSignUp}
          />
        </View>

        <AuthButtons
          navigationText="Existing User, Continue to Login"
          mainButtonText="Sign Up"
          loading={loading}
          navigation={redirectToLogin}
          handleMainTask={handleSignUp}
        />

        <ModalElement
          showModal={emailValidateModal}
          setShowModal={setEmailValidateModal}
        >
          <View style={[baseClasses.gap3]}>
            <Text>A verification link has been sent to your email. </Text>
            <Text>Please verify before logging in.</Text>
          </View>
          <View>
            <Pressable
              disabled={showValidatedMessage}
              style={[baseClasses.secondaryBtn, baseClasses.center]}
            >
              <Text>Email has been verified</Text>
            </Pressable>
          </View>
        </ModalElement>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
  },
  redirectButton: {
    padding: 5,
  },
  redirectButtonText: {
    textDecorationLine: 'underline',
  },
  textContainer: {
    minHeight: 250,
    justifyContent: 'flex-start',
  },
});

export default SignUpScreen;
