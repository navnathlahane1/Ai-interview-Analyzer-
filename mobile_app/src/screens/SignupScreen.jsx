import React, { useState } from 'react'
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native'
import { signupUser } from '../services/api'

export default function SignupScreen({ navigation }) {
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const onSignup = async () => {
    const result = await signupUser({ full_name: fullName, email, password })
    if (result?.email) {
      navigation.replace('Login')
    } else {
      setError(result?.detail || 'Signup failed')
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Create your account</Text>
      <TextInput value={fullName} onChangeText={setFullName} placeholder="Full Name" placeholderTextColor="#7b88a0" style={styles.input} />
      <TextInput value={email} onChangeText={setEmail} placeholder="Email" placeholderTextColor="#7b88a0" style={styles.input} keyboardType="email-address" autoCapitalize="none" />
      <TextInput value={password} onChangeText={setPassword} placeholder="Password" placeholderTextColor="#7b88a0" style={styles.input} secureTextEntry />
      {error ? <Text style={styles.error}>{error}</Text> : null}
      <TouchableOpacity style={styles.button} onPress={onSignup}>
        <Text style={styles.buttonText}>Sign Up</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => navigation.navigate('Login')}>
        <Text style={styles.link}>Already have an account? Log in</Text>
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
    fontSize: 30,
    fontWeight: '700',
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
