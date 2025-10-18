import React, { useMemo, useRef, useState } from 'react';
import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import useAppNavigation from '@hooks/useAppNavigation';
import { ScreenList } from '@navigation/constants';

const OTP_LENGTH = 4;

const OTPVerification: React.FC = () => {
  const { navigate } = useAppNavigation();

  const [digits, setDigits] = useState<string[]>(Array(OTP_LENGTH).fill(''));
  const inputs = useRef<TextInput[]>([]);

  const code = useMemo(() => digits.join(''), [digits]);
  const isReady = code.length === OTP_LENGTH;

  const focusAt = (i: number) => inputs.current[i]?.focus();

  const sanitize = (v: string) => v.replace(/\D/g, '');

  const handleChange = (value: string, index: number) => {
    const cleaned = sanitize(value);

    // Paste case or iOS OTP autofill (multiple chars at once)
    if (cleaned.length > 1) {
      const next = [...digits];
      for (let i = 0; i < OTP_LENGTH; i++) next[i] = cleaned[i] ?? '';
      setDigits(next);
      // focus last filled
      const lastIdx = Math.min(OTP_LENGTH - 1, cleaned.length - 1);
      focusAt(lastIdx);
      return;
    }

    // Single char input
    const next = [...digits];
    next[index] = cleaned;
    setDigits(next);

    if (cleaned && index < OTP_LENGTH - 1) {
      focusAt(index + 1);
    }
  };

  const handleKeyPress = (e: any, index: number) => {
    if (e.nativeEvent.key === 'Backspace') {
      if (digits[index]) {
        // deleting current digit – just clear it
        const next = [...digits];
        next[index] = '';
        setDigits(next);
        return;
      }
      // move focus back if current is empty
      if (index > 0) {
        focusAt(index - 1);
        const next = [...digits];
        next[index - 1] = '';
        setDigits(next);
      }
    }
  };

  const handleVerify = () => {
    Keyboard.dismiss();
    // TODO: call your backend
    // navigate to next screen for demo:
    navigate(ScreenList.LoginNavigator, { screen: ScreenList.Login });
  };

  const handleClear = () => {
    setDigits(Array(OTP_LENGTH).fill(''));
    focusAt(0);
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <Pressable
        style={styles.inner}
        onPress={Keyboard.dismiss}
      >
        <Text style={styles.title}>Enter the 4-digit code</Text>
        <Text style={styles.subtitle}>We sent an SMS with a verification code.</Text>

        <View style={styles.inputsRow}>
          {Array.from({ length: OTP_LENGTH }).map((_, i) => (
            <TextInput
              key={i}
              ref={el => {
                if (el) inputs.current[i] = el;
              }}
              value={digits[i]}
              onChangeText={v => handleChange(v, i)}
              onKeyPress={e => handleKeyPress(e, i)}
              style={[styles.input, digits[i] ? styles.inputFilled : null]}
              maxLength={1}
              keyboardType={Platform.select({ ios: 'number-pad', android: 'number-pad' })}
              inputMode="numeric"
              textContentType="oneTimeCode" // iOS autofill
              returnKeyType={i === OTP_LENGTH - 1 ? 'done' : 'next'}
              autoCapitalize="none"
              autoCorrect={false}
              placeholder=""
              selectionColor="#861BF0"
            />
          ))}
        </View>

        <TouchableOpacity
          style={[styles.button, !isReady && { opacity: 0.5 }]}
          disabled={!isReady}
          onPress={handleVerify}
        >
          <Text style={styles.buttonText}>Verify</Text>
        </TouchableOpacity>

        <View style={styles.actionsRow}>
          <TouchableOpacity onPress={handleClear}>
            <Text style={styles.link}>Clear</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => {
              /* trigger resend here */
            }}
          >
            <Text style={styles.link}>Resend code</Text>
          </TouchableOpacity>
        </View>
      </Pressable>
    </KeyboardAvoidingView>
  );
};

export default OTPVerification;

const BOX_SIZE = 56;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  inner: { flex: 1, paddingHorizontal: 24, justifyContent: 'center' },
  title: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    color: '#aaa',
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 24,
  },
  inputsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
    marginBottom: 24,
  },
  input: {
    width: BOX_SIZE,
    height: BOX_SIZE,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#333',
    textAlign: 'center',
    color: '#fff',
    fontSize: 20,
    fontWeight: '700',
    backgroundColor: '#0A0A0A',
  },
  inputFilled: {
    borderColor: '#861BF0',
  },
  button: {
    backgroundColor: '#861BF0',
    height: 50,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
  },
  buttonText: { color: '#fff', fontWeight: '600', fontSize: 16 },
  actionsRow: {
    marginTop: 16,
    flexDirection: 'row',
    gap: 24,
    justifyContent: 'center',
  },
  link: {
    color: '#bbb',
    textDecorationLine: 'underline',
  },
});
