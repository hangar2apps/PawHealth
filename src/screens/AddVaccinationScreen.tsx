import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, Alert } from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { useDatabase } from '../database/DatabaseContext';
import { RootStackParamList } from '../navigation/AppNavigator';

export default function AddVaccinationScreen() {
  const db = useDatabase();
  const navigation = useNavigation();
  const route = useRoute<RouteProp<RootStackParamList, 'AddVaccination'>>();
  const { petId } = route.params;

  const [vaccineName, setVaccineName] = useState('');
  const [dateAdministered, setDateAdministered] = useState(new Date().toISOString().split('T')[0]);
  const [expirationDate, setExpirationDate] = useState('');
  const [vetName, setVetName] = useState('');
  const [lotNumber, setLotNumber] = useState('');
  const [notes, setNotes] = useState('');

  async function handleSave() {
    if (!vaccineName.trim()) { Alert.alert('Error', 'Please enter vaccine name'); return; }
    await db.runAsync(
      'INSERT INTO vaccinations (pet_id, vaccine_name, date_administered, expiration_date, vet_name, lot_number, notes) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [petId, vaccineName.trim(), dateAdministered, expirationDate.trim() || null, vetName.trim() || null, lotNumber.trim() || null, notes.trim() || null]
    );
    navigation.goBack();
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.label}>Vaccine Name *</Text>
      <TextInput style={styles.input} value={vaccineName} onChangeText={setVaccineName} placeholder="e.g. Rabies, DHPP" />
      <Text style={styles.label}>Date Administered</Text>
      <TextInput style={styles.input} value={dateAdministered} onChangeText={setDateAdministered} placeholder="YYYY-MM-DD" />
      <Text style={styles.label}>Expiration Date</Text>
      <TextInput style={styles.input} value={expirationDate} onChangeText={setExpirationDate} placeholder="YYYY-MM-DD (optional)" />
      <Text style={styles.label}>Vet Name</Text>
      <TextInput style={styles.input} value={vetName} onChangeText={setVetName} placeholder="Dr. Smith (optional)" />
      <Text style={styles.label}>Lot Number</Text>
      <TextInput style={styles.input} value={lotNumber} onChangeText={setLotNumber} placeholder="Lot # (optional)" />
      <Text style={styles.label}>Notes</Text>
      <TextInput style={styles.input} value={notes} onChangeText={setNotes} placeholder="Additional notes (optional)" multiline />
      <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
        <Text style={styles.saveBtnText}>Save Vaccination</Text>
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
