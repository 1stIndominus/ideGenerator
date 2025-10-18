import useAppNavigation from '@hooks/useAppNavigation';
import { ScreenList } from '@navigation/constants';
import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  Keyboard,
  Pressable,
  Image,
} from 'react-native';
import PhoneInput from 'react-native-phone-number-input';

const Login: React.FC = () => {
  const { navigate } = useAppNavigation();

  const phoneInput = useRef<PhoneInput>(null);
  const [phoneNumber, setPhoneNumber] = useState('');
  const [formattedValue, setFormattedValue] = useState('');

  const handleContinue = () => {
    navigate(ScreenList.LoginNavigator, {
      screen: ScreenList.OTPVerification,
    });
  };
  const renderDropdownImage = () => <View style={styles.dropdownChip} />;

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <Pressable
        style={styles.inner}
        onPress={Keyboard.dismiss}
      >
        <Text style={styles.title}>Login with Phone Number</Text>
        <PhoneInput
          ref={phoneInput}
          defaultCode="UA"
          value={phoneNumber}
          layout="second"
          placeholder="Enter phone number"
          containerStyle={styles.phoneContainer}
          textContainerStyle={styles.textContainer}
          onChangeText={setPhoneNumber}
          onChangeFormattedText={setFormattedValue}
          renderDropdownImage={renderDropdownImage}
          codeTextStyle={styles.codeText}
          textInputStyle={{ color: '#fff' }}
          textInputProps={{
            placeholderTextColor: '#888',
            keyboardType: 'number-pad',
            inputMode: 'numeric',
            autoCapitalize: 'none',
            autoCorrect: false,
          }}
          countryPickerProps={{
            withFilter: true,
            withFlag: true,
            withAlphaFilter: true,
          }}
        />

        <TouchableOpacity
          style={[styles.button, !formattedValue && { opacity: 0.5 }]}
          onPress={handleContinue}
          disabled={!formattedValue}
        >
          <Text style={styles.buttonText}>Continue</Text>
        </TouchableOpacity>
      </Pressable>
    </KeyboardAvoidingView>
  );
};

export default Login;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  inner: { flex: 1, justifyContent: 'center', paddingHorizontal: 24 },
  title: {
    fontSize: 22,
    fontWeight: '600',
    marginBottom: 24,
    textAlign: 'center',
    color: '#fff',
  },
  dropdownChip: {
    backgroundColor: '#861BF0',
    width: 20,
    height: 20,
  },
  phoneContainer: {
    width: '100%',
    height: 60,
    borderWidth: 1,
    borderColor: '#861BF0',
    borderRadius: 10,
    marginBottom: 24,
    backgroundColor: 'transparent',
  },
  textContainer: {
    borderTopRightRadius: 10,
    borderBottomRightRadius: 10,
    paddingVertical: 0,
    backgroundColor: 'transparent',
    color: '#fff',
  },
  textInput: {
    color: '#fff',
    fontSize: 16,
    paddingVertical: 0,
  },
  codeText: {
    color: '#fff',
  },
  button: {
    backgroundColor: '#861BF0',
    borderRadius: 10,
    height: 50,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dropDownImage: {
    width: 20,
    height: 20,
    tintColor: '#fff',
  },
  buttonText: { color: '#fff', fontWeight: '600', fontSize: 16 },
});
