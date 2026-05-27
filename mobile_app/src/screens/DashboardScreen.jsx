import React, { useEffect, useState } from 'react'
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native'
import { fetchHistory } from '../services/api'

export default function DashboardScreen({ navigation }) {
  const [history, setHistory] = useState([])

  useEffect(() => {
    fetchHistory().then(setHistory)
  }, [])

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.heading}>Interview Dashboard</Text>
      <View style={styles.card}>
        <Text style={styles.cardTitle}>AI Score Summary</Text>
        <Text style={styles.cardText}>Track emotional intelligence, speech fluency, and confidence across interviews.</Text>
      </View>
      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Interview')}>
        <Text style={styles.buttonText}>Start New Mock Interview</Text>
      </TouchableOpacity>
      <Text style={styles.sectionTitle}>Interview History</Text>
      {history.length === 0 ? (
        <Text style={styles.emptyText}>No reports yet. Upload a session to generate a performance report.</Text>
      ) : (
        history.map((item) => (
          <View key={item._id} style={styles.reportCard}>
            <Text style={styles.reportTitle}>{item.title}</Text>
            <Text style={styles.reportScore}>Score: {item.overall_score}%</Text>
          </View>
        ))
      )}
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#090f1a',
  },
  content: {
    padding: 24,
  },
  heading: {
    fontSize: 32,
    color: '#ffffff',
    fontWeight: '700',
    marginBottom: 18,
  },
  card: {
    backgroundColor: '#101828',
    borderRadius: 24,
    padding: 20,
    marginBottom: 18,
  },
  cardTitle: {
    color: '#ffffff',
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 6,
  },
  cardText: {
    color: '#cbd5e1',
    lineHeight: 22,
  },
  button: {
    backgroundColor: '#36d7b7',
    padding: 16,
    borderRadius: 18,
    alignItems: 'center',
    marginBottom: 24,
  },
  buttonText: {
    color: '#0f172a',
    fontWeight: '700',
    fontSize: 16,
  },
  sectionTitle: {
    color: '#94a3b8',
    marginBottom: 12,
    fontSize: 16,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  emptyText: {
    color: '#64748b',
  },
  reportCard: {
    backgroundColor: '#111827',
    borderRadius: 18,
    padding: 18,
    marginBottom: 14,
  },
  reportTitle: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '700',
  },
  reportScore: {
    color: '#94a3b8',
    marginTop: 6,
  },
})
