import React, { useState } from 'react'
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native'
import * as DocumentPicker from 'expo-document-picker'
import { uploadVideo } from '../services/api'

export default function InterviewScreen({ navigation }) {
  const [title, setTitle] = useState('Mock Technical Interview')
  const [language, setLanguage] = useState('en')
  const [videoFile, setVideoFile] = useState(null)

  const pickVideo = async () => {
    const result = await DocumentPicker.getDocumentAsync({ type: 'video/*' })
    if (result.type === 'success') {
      setVideoFile(result)
    }
  }

  const submitInterview = async () => {
    if (!videoFile) {
      Alert.alert('Video required', 'Please select a video file to upload.')
      return
    }
    const response = await uploadVideo({ title, language, videoFile })
    if (response?.report_id) {
      Alert.alert('Success', `Interview uploaded with score ${response.overall_score}%`) }
    else {
      Alert.alert('Upload Failed', response?.detail || 'Unable to upload the file.')
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Record and analyze your interview</Text>
      <TextInput value={title} onChangeText={setTitle} placeholder="Interview title" placeholderTextColor="#7b88a0" style={styles.input} />
      <View style={styles.languageRow}>
        <TouchableOpacity style={[styles.languagePill, language === 'en' ? styles.languageActive : {}]} onPress={() => setLanguage('en')}>
          <Text style={styles.languageText}>EN</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.languagePill, language === 'es' ? styles.languageActive : {}]} onPress={() => setLanguage('es')}>
          <Text style={styles.languageText}>ES</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.languagePill, language === 'hi' ? styles.languageActive : {}]} onPress={() => setLanguage('hi')}>
          <Text style={styles.languageText}>HI</Text>
        </TouchableOpacity>
      </View>
      <TouchableOpacity style={styles.uploadButton} onPress={pickVideo}>
        <Text style={styles.uploadText}>{videoFile ? videoFile.name : 'Select interview video'}</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.actionButton} onPress={submitInterview}>
        <Text style={styles.actionText}>Upload and Analyze</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Text style={styles.backLink}>Back to dashboard</Text>
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#090f1a',
    padding: 24,
  },
  heading: {
    color: '#fff',
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 24,
  },
  input: {
    backgroundColor: '#0f172a',
    color: '#fff',
    padding: 16,
    borderRadius: 18,
    marginBottom: 18,
  },
  languageRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 24,
  },
  languagePill: {
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 16,
    backgroundColor: '#0f172a',
  },
  languageActive: {
    backgroundColor: '#36d7b7',
  },
  languageText: {
    color: '#fff',
    fontWeight: '700',
  },
  uploadButton: {
    backgroundColor: '#111827',
    borderRadius: 18,
    padding: 18,
    marginBottom: 18,
  },
  uploadText: {
    color: '#cbd5e1',
  },
  actionButton: {
    backgroundColor: '#36d7b7',
    borderRadius: 18,
    paddingVertical: 16,
    alignItems: 'center',
    marginBottom: 14,
  },
  actionText: {
    color: '#0f172a',
    fontWeight: '700',
  },
  backLink: {
    color: '#7c3aed',
    textAlign: 'center',
    marginTop: 12,
  },
})
