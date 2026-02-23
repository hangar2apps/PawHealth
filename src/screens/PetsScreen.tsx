import React, { useCallback, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useDatabase } from '../database/DatabaseContext';
import { Pet } from '../types';
import { RootStackParamList } from '../navigation/AppNavigator';

type NavProp = NativeStackNavigationProp<RootStackParamList>;

export default function PetsScreen() {
  const db = useDatabase();
  const navigation = useNavigation<NavProp>();
  const [pets, setPets] = useState<Pet[]>([]);

  useFocusEffect(
    useCallback(() => {
      loadPets();
    }, [])
  );

  async function loadPets() {
    const result = await db.getAllAsync<Pet>('SELECT * FROM pets ORDER BY name');
    setPets(result);
  }

  function renderPet({ item }: { item: Pet }) {
    return (
      <TouchableOpacity
        style={styles.petCard}
        onPress={() => navigation.navigate('PetDetail', { petId: item.id })}
      >
        {item.photo_uri ? (
          <Image source={{ uri: item.photo_uri }} style={styles.petPhoto} />
        ) : (
          <View style={[styles.petPhoto, styles.petPhotoPlaceholder]}>
            <Text style={styles.petPhotoEmoji}>🐾</Text>
          </View>
        )}
        <View style={styles.petInfo}>
          <Text style={styles.petName}>{item.name}</Text>
          <Text style={styles.petBreed}>{item.breed || item.species}</Text>
          {item.weight && <Text style={styles.petWeight}>{item.weight} lbs</Text>}
        </View>
      </TouchableOpacity>
    );
  }

  return (
    <View style={styles.container}>
      {pets.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyEmoji}>🐾</Text>
          <Text style={styles.emptyText}>No pets yet!</Text>
          <Text style={styles.emptySubtext}>Tap + to add your first pet</Text>
        </View>
      ) : (
        <FlatList data={pets} renderItem={renderPet} keyExtractor={(p) => p.id.toString()} />
      )}
      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate('AddPet')}
      >
        <Text style={styles.fabText}>+</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5F5' },
  petCard: { flexDirection: 'row', backgroundColor: '#fff', marginHorizontal: 16, marginTop: 12, borderRadius: 12, padding: 12, elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.1, shadowRadius: 3 },
  petPhoto: { width: 60, height: 60, borderRadius: 30 },
  petPhotoPlaceholder: { backgroundColor: '#E8F0FE', justifyContent: 'center', alignItems: 'center' },
  petPhotoEmoji: { fontSize: 28 },
  petInfo: { marginLeft: 12, justifyContent: 'center' },
  petName: { fontSize: 18, fontWeight: '600', color: '#333' },
  petBreed: { fontSize: 14, color: '#666', marginTop: 2 },
  petWeight: { fontSize: 13, color: '#888', marginTop: 2 },
  emptyState: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  emptyEmoji: { fontSize: 64 },
  emptyText: { fontSize: 20, fontWeight: '600', marginTop: 16, color: '#333' },
  emptySubtext: { fontSize: 14, color: '#888', marginTop: 4 },
  fab: { position: 'absolute', right: 20, bottom: 20, width: 56, height: 56, borderRadius: 28, backgroundColor: '#4A90D9', justifyContent: 'center', alignItems: 'center', elevation: 4 },
  fabText: { fontSize: 28, color: '#fff', fontWeight: '300' },
});
