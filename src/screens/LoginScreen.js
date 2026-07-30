import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform, ScrollView, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons'; 
import { useTranslation } from 'react-i18next';

export default function LoginScreen({ navigation }) {
  const { t } = useTranslation();
  const [isLogin, setIsLogin] = useState(true); 
  const [username, setUsername] = useState(''); 
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [securePassword, setSecurePassword] = useState(true);
  const [secureConfirmPassword, setSecureConfirmPassword] = useState(true);

  const validateForm = () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim() || !password) {
      Alert.alert('Error', 'Please fill in all email and password fields.');
      return false;
    }
    if (!emailRegex.test(email.trim())) {
      Alert.alert('Invalid Email', 'Please enter a valid email address.');
      return false;
    }
    return true;
  };

  // 🌐 CONNECTED HANDSHAKE: Communicates with your Node.js auth database
  const handleSubmit = async () => {
    if (!validateForm()) return;

    // Use localhost loop to hit your Node.js backend port
    const endpoint = isLogin ? 'http://localhost:5000/api/auth/login' : 'http://localhost:5000/api/auth/register';
    const payload = isLogin ? { email, password } : { username, email, password };

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const data = await response.json();

      if (response.ok && data.success) {
        // Clear inputs on success and route to the dashboard
        setEmail('');
        setPassword('');
        setUsername('');
        setConfirmPassword('');
        navigation.replace('Home', { userParam: data.username });
      } else {
        // 🛑 AUTH FAIL CRASH CAPTURE: Wipes out the data fields on failure
        Alert.alert('Authentication Failed', data.message || 'Error connecting to database.');
        
        // 🧼 Clear both input fields instantly for user privacy
        setEmail('');
        setPassword('');
        setConfirmPassword('');
      }
    } catch (error) {
      console.error(error);
      Alert.alert('Connection Error', 'Could not establish network contact with the security database server.');
      setEmail('');
      setPassword('');
    }
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        
        <Text style={styles.title}>{isLogin ? t('welcomeBack') : t('createAccount')}</Text>
        <Text style={styles.subtitle}>{isLogin ? t('signinSubtitle') : t('signupSubtitle')}</Text>

        <View style={styles.form}>
          {!isLogin && (
            <TextInput
              style={[styles.inputContainer, { paddingHorizontal: 16 }]}
              placeholder={t('username')}
              placeholderTextColor="#666"
              value={username}
              onChangeText={setUsername}
              autoCapitalize="words"
            />
          )}

          <TextInput
            style={[styles.inputContainer, { paddingHorizontal: 16 }]}
            placeholder={t('email')}
            placeholderTextColor="#666"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <View style={styles.inputContainer}>
            <TextInput
              style={styles.inputWithIcon}
              placeholder={t('password')}
              placeholderTextColor="#666"
              value={password}
              onChangeText={setPassword}
              secureTextEntry={securePassword}
              autoCapitalize="none"
            />
            <TouchableOpacity style={styles.iconButton} onPress={() => setSecurePassword(!securePassword)}>
              <Ionicons name={securePassword ? 'eye-off-outline' : 'eye-outline'} size={22} color="#666" />
            </TouchableOpacity>
          </View>

          {!isLogin && (
            <View style={styles.inputContainer}>
              <TextInput
                style={styles.inputWithIcon}
                placeholder={t('confirmPassword')}
                placeholderTextColor="#666"
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                secureTextEntry={secureConfirmPassword}
                autoCapitalize="none"
              />
              <TouchableOpacity style={styles.iconButton} onPress={() => setSecureConfirmPassword(!secureConfirmPassword)}>
                <Ionicons name={secureConfirmPassword ? 'eye-off-outline' : 'eye-outline'} size={22} color="#666" />
              </TouchableOpacity>
            </View>
          )}

          <TouchableOpacity style={styles.primaryButton} onPress={handleSubmit}>
            <Text style={styles.buttonText}>{isLogin ? t('loginBtn') : t('signupBtn')}</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.switchContainer}>
          <Text style={styles.switchText}>{isLogin ? t('noAccount') : t('hasAccount')}</Text>
          <TouchableOpacity onPress={() => setIsLogin(!isLogin)}>
            <Text style={styles.switchLink}>{isLogin ? t('signupBtn') : t('loginBtn')}</Text>
          </TouchableOpacity>
        </View>

      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  scrollContainer: { flexGrow: 1, justifyContent: 'center', paddingHorizontal: 30 },
  title: { color: '#fff', fontSize: 32, fontWeight: 'bold', marginBottom: 8 },
  subtitle: { color: '#aaa', fontSize: 16, marginBottom: 40 },
  form: { width: '100%' },
  inputContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#111', height: 55, borderRadius: 8, marginBottom: 16, borderWidth: 1, borderColor: '#222', color: '#fff' },
  inputWithIcon: { flex: 1, color: '#fff', height: '100%', paddingHorizontal: 16, fontSize: 16 },
  iconButton: { paddingHorizontal: 16, justifyContent: 'center', alignItems: 'center', height: '100%' },
  primaryButton: { backgroundColor: '#B22222', height: 55, borderRadius: 8, justifyContent: 'center', alignItems: 'center', marginTop: 10 },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: 'bold', letterSpacing: 1 },
  switchContainer: { flexDirection: 'row', justifyContent: 'center', marginTop: 30 },
  switchText: { color: '#aaa', fontSize: 15 },
  switchLink: { color: '#B22222', fontSize: 15, fontWeight: 'bold' },
});
