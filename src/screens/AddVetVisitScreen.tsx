import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, Alert } from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { useDatabase } from '../database/DatabaseContext';
import { RootStackParamList } from '../navigation/AppNavigator';

export default function AddVetVisitScreen() {
  const db = useDatabase();
  const navigation = useNavigation();
  const route = useRoute<RouteProp<RootStackParamList, 'AddVetVisit'>>();
  const { petId } = route.params;

  const [visitDate, setVisitDate] = useState(new Date().toISOString().split('T')[0]);
  const [reason, setReason] = useState('');
  const [vetName, setVetName] = useState('');
  const [clinic, setClinic] = useState('');
  const [diagnosis, setDiagnosis] = useState('');
  const [notes, setNotes] = useState('');
  const [cost, setCost] = useState('');

  async function handleSave() {
    if (!reason.trim()) { Alert.alert('Error', 'Please enter a reason'); return; }
    await db.runAsync(
      'INSERT INTO vet_visits (pet_id, visit_date, reason, vet_name, clinic, diagnosis, notes, cost) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [petId, visitDate, reason.trim(), vetName.trim() || null, clinic.trim() || null, diagnosis.trim() || null, notes.trim() || null, cost ? parseFloat(cost) : null]
    );
    navigation.goBack();
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.label}>Date *</Text>
      <TextInput style={styles.input} value={visitDate} onChangeText={setVisitDate} placeholder="YYYY-MM-DD" />
      <Text style={styles.label}>Reason *</Text>
      <TextInput style={styles.input} value={reason} onChangeText={setReason} placeholder="Annual checkup, illness, etc." />
      <Text style={styles.label}>Vet Name</Text>
      <TextInput style={styles.input} value={vetName} onChangeText={setVetName} placeholder="Dr. Smith (optional)" />
      <Text style={styles.label}>Clinic</Text>
      <TextInput style={styles.input} value={clinic} onChangeText={setClinic} placeholder="Clinic name (optional)" />
      <Text style={styles.label}>Diagnosis</Text>
      <TextInput style={styles.input} value={diagnosis} onChangeText={setDiagnosis} placeholder="Diagnosis (optional)" multiline />
      <Text style={styles.label}>Notes</Text>
      <TextInput style={styles.input} value={notes} onChangeText={setNotes} placeholder="Additional notes (optional)" multiline />
      <Text style={styles.label}>Cost ($)</Text>
      <TextInput style={styles.input} value={cost} onChangeText={setCost} placeholder="0.00" keyboardType="numeric" />
      <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
        <Text style={styles.saveBtnText}>Save Visit</Text>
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
