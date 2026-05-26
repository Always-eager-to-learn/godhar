import {
  Text,
  View,
  TextInput,
  KeyboardTypeOptions,
  ReturnKeyTypeOptions,
  TextInputSubmitEditingEvent,
  StyleSheet,
} from 'react-native';
import { baseClasses, colors } from '../styles';
import { forwardRef } from 'react';

type Props = {
  heading: string;
  baseValue: string;
  baseStateChange: (value: string) => void;
  keyboardType: KeyboardTypeOptions;
  returnKeyType: ReturnKeyTypeOptions;
  password?: boolean;
  onSubmitEditing?: (e: TextInputSubmitEditingEvent) => void;
  autoCorrect?: boolean;
  autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters';
};

const InputField = forwardRef<TextInput, Props>((props, ref) => {
  return (
    <View
      style={[baseClasses.flexHalf, baseClasses.padding2, baseClasses.gap3]}
    >
      <Text>{props.heading}:</Text>
      <TextInput
        style={[baseClasses.textField, styles.inputField]}
        value={props.baseValue}
        onChangeText={props.baseStateChange}
        autoCapitalize="none"
        autoCorrect={props.autoCorrect}
        cursorColor={colors.primaryColor}
        keyboardType={props.keyboardType}
        returnKeyType={props.returnKeyType}
        onSubmitEditing={props.onSubmitEditing}
        secureTextEntry={props.password}
        ref={ref}
      />
    </View>
  );
});

const styles = StyleSheet.create({
  inputField: {
    padding: 7,
    fontSize: 16,
    minHeight: 40,
  },
});

export default InputField;
