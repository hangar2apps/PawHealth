import React, { useCallback, useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Alert, Image } from 'react-native';
import { useFocusEffect, useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useDatabase } from '../database/DatabaseContext';
import { Pet, VetVisit, Medication, Vaccination, WeightLog } from '../types';
import { RootStackParamList } from '../navigation/AppNavigator';

type NavProp = NativeStackNavigationProp<RootStackParamList>;

export default function PetDetailScreen() {
  const db = useDatabase();
  const navigation = useNavigation<NavProp>();
  const route = useRoute<RouteProp<RootStackParamList, 'PetDetail'>>();
  const { petId } = route.params;

  const [pet, setPet] = useState<Pet | null>(null);
  const [visits, setVisits] = useState<VetVisit[]>([]);
  const [medications, setMedications] = useState<Medication[]>([]);
  const [vaccinations, setVaccinations] = useState<Vaccination[]>([]);

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [])
  );

  async function loadData() {
    const p = await db.getFirstAsync<Pet>('SELECT * FROM pets WHERE id = ?', [petId]);
    setPet(p);
    setVisits(await db.getAllAsync<VetVisit>('SELECT * FROM vet_visits WHERE pet_id = ? ORDER BY visit_date DESC', [petId]));
    setMedications(await db.getAllAsync<Medication>('SELECT * FROM medications WHERE pet_id = ? ORDER BY start_date DESC', [petId]));
    setVaccinations(await db.getAllAsync<Vaccination>('SELECT * FROM vaccinations WHERE pet_id = ? ORDER BY date_administered DESC', [petId]));
  }

  async function handleDelete() {
    Alert.alert('Delete Pet', `Are you sure you want to delete ${pet?.name}?`, [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: async () => {
        await db.runAsync('DELETE FROM pets WHERE id = ?', [petId]);
        navigation.goBack();
      }},
    ]);
  }

  if (!pet) return null;

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        {pet.photo_uri ? (
          <Image source={{ uri: pet.photo_uri }} style={styles.photo} />
        ) : (
          <View style={[styles.photo, styles.photoPlaceholder]}>
            <Text style={{ fontSize: 48 }}>🐾</Text>
          </View>
        )}
        <Text style={styles.name}>{pet.name}</Text>
        <Text style={styles.breed}>{pet.breed || pet.species}</Text>
        {pet.weight && <Text style={styles.weight}>{pet.weight} lbs</Text>}
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>🏥 Vet Visits</Text>
          <TouchableOpacity onPress={() => navigation.navigate('AddVetVisit', { petId })}>
            <Text style={styles.addBtn}>+ Add</Text>
          </TouchableOpacity>
        </View>
        {visits.length === 0 ? (
          <Text style={styles.emptyText}>No vet visits recorded</Text>
        ) : visits.map((v) => (
          <View key={v.id} style={styles.card}>
            <Text style={styles.cardTitle}>{v.reason}</Text>
            <Text style={styles.cardDate}>{v.visit_date}{v.vet_name ? ` • ${v.vet_name}` : ''}</Text>
            {v.cost != null && <Text style={styles.cardCost}>${v.cost.toFixed(2)}</Text>}
          </View>
        ))}
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>💊 Medications</Text>
          <TouchableOpacity onPress={() => navigation.navigate('AddMedication', { petId })}>
            <Text style={styles.addBtn}>+ Add</Text>
          </TouchableOpacity>
        </View>
        {medications.length === 0 ? (
          <Text style={styles.emptyText}>No medications recorded</Text>
        ) : medications.map((m) => (
          <View key={m.id} style={styles.card}>
            <Text style={styles.cardTitle}>{m.name}</Text>
            <Text style={styles.cardDate}>{m.dosage ? `${m.dosage} • ` : ''}{m.frequency || ''}</Text>
          </View>
        ))}
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>💉 Vaccinations</Text>
          <TouchableOpacity onPress={() => navigation.navigate('AddVaccination', { petId })}>
            <Text style={styles.addBtn}>+ Add</Text>
          </TouchableOpacity>
        </View>
        {vaccinations.length === 0 ? (
          <Text style={styles.emptyText}>No vaccinations recorded</Text>
        ) : vaccinations.map((v) => (
          <View key={v.id} style={styles.card}>
            <Text style={styles.cardTitle}>{v.vaccine_name}</Text>
            <Text style={styles.cardDate}>{v.date_administered}{v.expiration_date ? ` • Expires: ${v.expiration_date}` : ''}</Text>
          </View>
        ))}
      </View>

      <TouchableOpacity style={styles.deleteBtn} onPress={handleDelete}>
        <Text style={styles.deleteBtnText}>Delete {pet.name}</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5F5' },
  header: { alignItems: 'center', padding: 20, backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#E0E0E0' },
  photo: { width: 100, height: 100, borderRadius: 50 },
  photoPlaceholder: { backgroundColor: '#E8F0FE', justifyContent: 'center', alignItems: 'center' },
  name: { fontSize: 24, fontWeight: '700', marginTop: 12, color: '#333' },
  breed: { fontSize: 16, color: '#666', marginTop: 4 },
  weight: { fontSize: 14, color: '#888', marginTop: 4 },
  section: { marginTop: 20, paddingHorizontal: 16 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  sectionTitle: { fontSize: 18, fontWeight: '600', color: '#333' },
  addBtn: { fontSize: 16, color: '#4A90D9', fontWeight: '600' },
  card: { backgroundColor: '#fff', borderRadius: 8, padding: 12, marginBottom: 8, borderWidth: 1, borderColor: '#E0E0E0' },
  cardTitle: { fontSize: 16, fontWeight: '500', color: '#333' },
  cardDate: { fontSize: 13, color: '#888', marginTop: 4 },
  cardCost: { fontSize: 13, color: '#4A90D9', marginTop: 2 },
  emptyText: { fontSize: 14, color: '#999', fontStyle: 'italic', paddingVertical: 8 },
  deleteBtn: { margin: 16, padding: 14, borderRadius: 8, backgroundColor: '#fff', borderWidth: 1, borderColor: '#FF4444', alignItems: 'center', marginBottom: 40 },
  deleteBtnText: { color: '#FF4444', fontSize: 16, fontWeight: '500' },
});
