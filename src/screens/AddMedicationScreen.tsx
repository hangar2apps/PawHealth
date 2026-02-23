import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, Alert } from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { useDatabase } from '../database/DatabaseContext';
import { RootStackParamList } from '../navigation/AppNavigator';

export default function AddMedicationScreen() {
  const db = useDatabase();
  const navigation = useNavigation();
  const route = useRoute<RouteProp<RootStackParamList, 'AddMedication'>>();
  const { petId } = route.params;

  const [name, setName] = useState('');
  const [dosage, setDosage] = useState('');
  const [frequency, setFrequency] = useState('');
  const [startDate, setStartDate] = useState(new Date().toISOString().split('T')[0]);
  const [endDate, setEndDate] = useState('');
  const [notes, setNotes] = useState('');

  async function handleSave() {
    if (!name.trim()) { Alert.alert('Error', 'Please enter medication name'); return; }
    await db.runAsync(
      'INSERT INTO medications (pet_id, name, dosage, frequency, start_date, end_date, notes) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [petId, name.trim(), dosage.trim() || null, frequency.trim() || null, startDate, endDate.trim() || null, notes.trim() || null]
    );
    navigation.goBack();
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.label}>Medication Name *</Text>
      <TextInput style={styles.input} value={name} onChangeText={setName} placeholder="Medication name" />
      <Text style={styles.label}>Dosage</Text>
      <TextInput style={styles.input} value={dosage} onChangeText={setDosage} placeholder="e.g. 50mg (optional)" />
      <Text style={styles.label}>Frequency</Text>
      <TextInput style={styles.input} value={frequency} onChangeText={setFrequency} placeholder="e.g. Twice daily (optional)" />
      <Text style={styles.label}>Start Date</Text>
      <TextInput style={styles.input} value={startDate} onChangeText={setStartDate} placeholder="YYYY-MM-DD" />
      <Text style={styles.label}>End Date</Text>
      <TextInput style={styles.input} value={endDate} onChangeText={setEndDate} placeholder="YYYY-MM-DD (optional)" />
      <Text style={styles.label}>Notes</Text>
      <TextInput style={styles.input} value={notes} onChangeText={setNotes} placeholder="Additional notes (optional)" multiline />
      <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
        <Text style={styles.saveBtnText}>Save Medication</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5F5', padding: 16 },
  label: { fontSize: 14, fontWeight: '600', color: '#333', marginTop: 16, marginBottom: 6 },
  input: { backgroundColor: '#fff', borderRadius: 8, padding: 12, fontSize: 16, borderWidth: 1, borderColor: '#E0E0E0' },
  saveBtn: { backgroundColor: '#4A90D9', borderRadius: 8, padding: 16, alignItems: 'center', marginTop: 24, marginBottom: 40 },
  saveBtnText: { color: '#fff', fontSize: 16, fontWeight: '600' },
});
