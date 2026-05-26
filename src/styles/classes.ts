import { StyleSheet } from 'react-native';
import { colors } from './colors';

const baseClasses = StyleSheet.create({
  flex: {
    flex: 1,
  },
  flexHalf: {
    flex: 1 / 2,
  },
  flex1_3: {
    flex: 1 / 3,
  },
  flex1_4: {
    flex: 1 / 4,
  },
  flexGrow: {
    flexGrow: 1,
  },
  center: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  minHeight_150: {
    minHeight: 150,
  },
  textField: {
    padding: 5,
    borderStyle: 'solid',
    borderWidth: 1.3,
    borderRadius: 5,
    borderColor: '#2D6A4F',
  },
  padding2: {
    padding: 2,
  },
  gap3: {
    gap: 3,
  },
  gap5: {
    gap: 5,
  },
  primaryBtn: {
    backgroundColor: colors.primaryColor,
    padding: 8,
    borderRadius: 10,
    minHeight: 45,
  },
  primaryBtnText: {
    color: colors.primaryColorText,
    fontSize: 20,
  },
  secondaryBtn: {
    backgroundColor: colors.secondaryColor,
    padding: 5,
    borderRadius: 8,
    minHeight: 40,
  },
});

export { baseClasses };
