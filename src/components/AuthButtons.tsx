import {
  View,
  Text,
  Pressable,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import { baseClasses, colors } from '../styles';
import ReactNativeHapticFeedback from 'react-native-haptic-feedback';

type Props = {
  navigationText: string;
  mainButtonText: string;
  loading: boolean;
  navigation: () => void;
  handleMainTask: () => void;
};

const AuthButtons = (props: Props) => {
  function handleVibration() {
    ReactNativeHapticFeedback.impact('impactMedium');
    props.handleMainTask();
  }

  return (
    <View style={[baseClasses.gap5]}>
      <Pressable
        style={({ pressed }) => {
          return [
            styles.navigationButton,
            pressed ? { opacity: 0.5 } : { opacity: 1 },
          ];
        }}
        onPress={props.navigation}
      >
        <Text style={styles.navigationButtonText}>{props.navigationText}</Text>
      </Pressable>
      <Pressable
        style={[baseClasses.primaryBtn, baseClasses.center]}
        onPress={handleVibration}
      >
        <Text style={baseClasses.primaryBtnText}>
          {props.loading ? (
            <ActivityIndicator color={colors.primaryColorText} />
          ) : (
            props.mainButtonText
          )}
        </Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  navigationButton: {
    padding: 5,
  },
  navigationButtonText: {
    textDecorationLine: 'underline',
  },
});

export default AuthButtons;
