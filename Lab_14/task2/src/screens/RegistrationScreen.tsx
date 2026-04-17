import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  StyleSheet, 
  KeyboardAvoidingView, 
  Platform, 
  ScrollView, 
  Keyboard, 
  TouchableWithoutFeedback,
  Alert
} from 'react-native';

export default function RegistrationScreen() {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [errors, setErrors] = useState({ email: '' });

  const validateEmail = (text: string) => {
    // Email форматын тексеретін Regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    setForm({ ...form, email: text });
    
    if (text.length > 0 && !emailRegex.test(text)) {
      setErrors({ email: 'Email форматы қате (мысалы: user@test.com)' });
    } else {
      setErrors({ email: '' });
    }
  };

  const handleRegister = () => {
    Keyboard.dismiss();
    Alert.alert("Сәтті!", `Қош келдіңіз, ${form.name}!`);
  };

  // Батырманы қосу/өшіру шарты (бәрі толтырылуы тиіс)
  const isFormValid = form.name.length > 0 && 
                      form.email.length > 0 && 
                      form.password.length >= 6 && 
                      errors.email === '';

  return (
    // Экранның бос жерін басқанда пернетақта жабылады
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <KeyboardAvoidingView 
        style={styles.container}
        // iOS-та padding, Android-та height қолданылады
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 100 : 0}
      >
        <ScrollView 
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          // Пернетақта шыққанда форманы жоғары жылжытады
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.headerArea}>
            <Text style={styles.title}>Registration</Text>
            <Text style={styles.subtitle}>Fill in the fields to start</Text>
          </View>

          {/* Аты-жөні */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Full Name</Text>
            <TextInput 
              style={styles.input} 
              placeholder="Your Name"
              value={form.name}
              onChangeText={(t) => setForm({...form, name: t})}
            />
          </View>

          {/* Email */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Email Address</Text>
            <TextInput 
              style={[styles.input, errors.email ? styles.inputError : null]}
              placeholder="id@almau.edu.kz"
              keyboardType="email-address"
              autoCapitalize="none"
              value={form.email}
              onChangeText={validateEmail}
            />
            {errors.email ? <Text style={styles.errorText}>{errors.email}</Text> : null}
          </View>

          {/* Құпия сөз */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Password (min 6 chars)</Text>
            <TextInput 
              style={styles.input} 
              placeholder="******"
              secureTextEntry={true}
              value={form.password}
              onChangeText={(t) => setForm({...form, password: t})}
            />
          </View>

          {/* Тіркелу батырмасы */}
          <TouchableOpacity 
            style={[styles.btn, !isFormValid ? styles.btnDisabled : null]}
            onPress={handleRegister}
            disabled={!isFormValid}
          >
            <Text style={styles.btnText}>Create Account</Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#ffffff' },
  scrollContent: { 
    flexGrow: 1, 
    padding: 25, 
    justifyContent: 'center',
    paddingBottom: 50 // Астында бос орын болуы үшін
  },
  headerArea: { marginBottom: 30 },
  title: { fontSize: 28, fontWeight: 'bold', color: '#1a1a1a' },
  subtitle: { fontSize: 14, color: '#666', marginTop: 5 },
  inputGroup: { marginBottom: 20 },
  label: { fontSize: 14, fontWeight: '600', color: '#333', marginBottom: 8 },
  input: { 
    height: 50, 
    backgroundColor: '#f9f9f9', 
    borderRadius: 10, 
    borderWidth: 1, 
    borderColor: '#e0e0e0', 
    paddingHorizontal: 15,
    fontSize: 16
  },
  inputError: { borderColor: '#ff4d4d' },
  errorText: { color: '#ff4d4d', fontSize: 12, marginTop: 5 },
  btn: { 
    backgroundColor: '#007AFF', 
    height: 55, 
    borderRadius: 10, 
    justifyContent: 'center', 
    alignItems: 'center', 
    marginTop: 15 
  },
  btnDisabled: { backgroundColor: '#cccccc' },
  btnText: { color: '#fff', fontSize: 16, fontWeight: 'bold' }
});