import React, { useState } from 'react'
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native'
import * as SecureStore from 'expo-secure-store'
import { loginUser } from '../services/api'

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const onLogin = async () => {
    const result = await loginUser(email, password)
    if (result?.access_token) {
      await SecureStore.setItemAsync('access_token', result.access_token)
      navigation.replace('Dashboard')
    } else {
      setError(result?.detail || 'Login failed')
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>AI Interview Analyzer</Text>
      <Text style={styles.subtitle}>Sign in to unlock AI feedback.</Text>
      <TextInput value={email} onChangeText={setEmail} placeholder="Email" placeholderTextColor="#7b88a0" style={styles.input} keyboardType="email-address" autoCapitalize="none" />
      <TextInput value={password} onChangeText={setPassword} placeholder="Password" placeholderTextColor="#7b88a0" style={styles.input} secureTextEntry />
      {error ? <Text style={styles.error}>{error}</Text> : null}
      <TouchableOpacity style={styles.button} onPress={onLogin}>
        <Text style={styles.buttonText}>Login</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => navigation.navigate('Signup')}>
        <Text style={styles.link}>Create a new account</Text>
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#090f1a',
    padding: 24,
    justifyContent: 'center',
  },
  title: {
    color: '#ffffff',
    fontSize: 32,
    fontWeight: '700',
    marginBottom: 8,
  },
  subtitle: {
    color: '#8a98b8',
    fontSize: 16,
    marginBottom: 24,
  },
  input: {
    backgroundColor: '#0f172a',
    color: '#fff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 14,
  },
  button: {
    backgroundColor: '#36d7b7',
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: '#0f172a',
    fontWeight: '700',
    fontSize: 16,
  },
  link: {
    color: '#7c3aed',
    textAlign: 'center',
    marginTop: 18,
  },
  error: {
    color: '#f87171',
    marginBottom: 10,
  },
})
