import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useDatabase } from '../database/DatabaseContext';

export default function AddPetScreen() {
  const db = useDatabase();
  const navigation = useNavigation();
  const [name, setName] = useState('');
  const [species, setSpecies] = useState('dog');
  const [breed, setBreed] = useState('');
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [weight, setWeight] = useState('');

  async function handleSave() {
    if (!name.trim()) {
      Alert.alert('Error', 'Please enter a name');
      return;
    }
    await db.runAsync(
      'INSERT INTO pets (name, species, breed, date_of_birth, weight) VALUES (?, ?, ?, ?, ?)',
      [name.trim(), species, breed.trim() || null, dateOfBirth.trim() || null, weight ? parseFloat(weight) : null]
    );
    navigation.goBack();
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.label}>Name *</Text>
      <TextInput style={styles.input} value={name} onChangeText={setName} placeholder="Pet name" />

      <Text style={styles.label}>Species</Text>
      <View style={styles.speciesRow}>
        {['dog', 'cat', 'bird', 'other'].map((s) => (
          <TouchableOpacity key={s} style={[styles.speciesBtn, species === s && styles.speciesBtnActive]} onPress={() => setSpecies(s)}>
            <Text style={[styles.speciesBtnText, species === s && styles.speciesBtnTextActive]}>
              {s === 'dog' ? '🐕' : s === 'cat' ? '🐈' : s === 'bird' ? '🐦' : '🐾'} {s}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.label}>Breed</Text>
      <TextInput style={styles.input} value={breed} onChangeText={setBreed} placeholder="Breed (optional)" />

      <Text style={styles.label}>Date of Birth</Text>
      <TextInput style={styles.input} value={dateOfBirth} onChangeText={setDateOfBirth} placeholder="YYYY-MM-DD (optional)" />

      <Text style={styles.label}>Weight (lbs)</Text>
      <TextInput style={styles.input} value={weight} onChangeText={setWeight} placeholder="Weight (optional)" keyboardType="numeric" />

      <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
        <Text style={styles.saveBtnText}>Save Pet</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5F5', padding: 16 },
  label: { fontSize: 14, fontWeight: '600', color: '#333', marginTop: 16, marginBottom: 6 },
  input: { backgroundColor: '#fff', borderRadius: 8, padding: 12, fontSize: 16, borderWidth: 1, borderColor: '#E0E0E0' },
  speciesRow: { flexDirection: 'row', gap: 8 },
  speciesBtn: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20, backgroundColor: '#fff', borderWidth: 1, borderColor: '#E0E0E0' },
  speciesBtnActive: { backgroundColor: '#4A90D9', borderColor: '#4A90D9' },
  speciesBtnText: { fontSize: 14, color: '#666' },
  speciesBtnTextActive: { color: '#fff' },
  saveBtn: { backgroundColor: '#4A90D9', borderRadius: 8, padding: 16, alignItems: 'center', marginTop: 24, marginBottom: 40 },
  saveBtnText: { color: '#fff', fontSize: 16, fontWeight: '600' },
});
