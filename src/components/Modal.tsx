import {
  View,
  StyleSheet,
  Dimensions,
  Platform,
  TouchableOpacity,
} from 'react-native';
import Modal from 'react-native-modal';
import { baseClasses, colors } from '../styles';
import Icon from 'react-native-vector-icons/Ionicons';

type Props = {
  showModal: boolean;
  setShowModal: (value: boolean) => void;
  children: React.ReactNode;
};

const ModalElement = (props: Props) => {
  const deviceWidth = Dimensions.get('window').width;
  const deviceHeight =
    Platform.OS === 'ios'
      ? Dimensions.get('window').height
      : require('react-native-extra-dimensions-android').get(
          'REAL_WINDOW_HEIGHT',
        );
  const USING_HEIGHT = deviceHeight / 2.1;

  return (
    <Modal
      isVisible={props.showModal}
      animationIn={'slideInUp'}
      animationInTiming={600}
      animationOut={'slideOutDown'}
      animationOutTiming={650}
      style={[styles.modal]}
      deviceHeight={deviceHeight}
      deviceWidth={deviceWidth}
      coverScreen
      onBackButtonPress={() => props.setShowModal(false)}
      onBackdropPress={() => props.setShowModal(false)}
      hasBackdrop={true}
      backdropColor={colors.black}
      useNativeDriverForBackdrop={true}
    >
      <View
        style={[
          styles.modalContainer,
          baseClasses.gap5,
          baseClasses.center,
          { height: USING_HEIGHT },
        ]}
      >
        <TouchableOpacity
          style={[styles.closeButton, baseClasses.center]}
          onPress={() => props.setShowModal(false)}
        >
          <Icon name="close-outline" size={30} color={colors.primaryColor} />
        </TouchableOpacity>

        <View style={styles.bar}>
          <View style={styles.barElement} />
        </View>

        <View>{props.children}</View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modal: {
    margin: 0,
    justifyContent: 'flex-end',
    borderRadius: 15,
    position: 'relative',
  },
  modalContainer: {
    padding: 15,
    backgroundColor: '#fafafa',
  },
  closeButton: {
    backgroundColor: colors.primary10,
    padding: 5,
    borderRadius: 6,
    position: 'absolute',
    top: 15,
    right: 10,
  },
  bar: {
    width: '100%',
    alignItems: 'center',
    paddingVertical: 10,
    position: 'absolute',
    top: 10,
  },
  barElement: {
    height: 5,
    backgroundColor: colors.scrollHandler,
    width: 65,
    borderRadius: 15,
  },
});

export default ModalElement;
