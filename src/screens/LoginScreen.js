import React, { useState, useContext } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert } from 'react-native';
import { AuthContext } from '../context/AuthContext';
import i18n from '../services/i18n';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { signIn, signUp } = useContext(AuthContext);

  const handleSignIn = async () => {
    try {
      await signIn(email, password);
    } catch (e) {
      Alert.alert('Erro', e.message);
    }
  };

  const handleSignUp = async () => {
    try {
      await signUp(email, password);
      Alert.alert('OK', 'Account created');
    } catch (e) {
      Alert.alert('Erro', e.message);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{i18n.t('login')}</Text>
      <TextInput style={styles.input} placeholder={i18n.t('email')} value={email} onChangeText={setEmail} autoCapitalize='none' />
      <TextInput style={styles.input} placeholder={i18n.t('password')} value={password} onChangeText={setPassword} secureTextEntry />
      <Button title={i18n.t('login')} onPress={handleSignIn} />
      <View style={{ height: 8 }} />
      <Button title='Criar conta' onPress={handleSignUp} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, justifyContent: 'center' },
  title: { fontSize: 24, marginBottom: 16, textAlign: 'center' },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 8, marginBottom: 8, borderRadius: 4 }
});
