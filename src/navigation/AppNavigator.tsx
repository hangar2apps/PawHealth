import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Text } from 'react-native';
import PetsScreen from '../screens/PetsScreen';
import PetDetailScreen from '../screens/PetDetailScreen';
import AddPetScreen from '../screens/AddPetScreen';
import AddVetVisitScreen from '../screens/AddVetVisitScreen';
import AddMedicationScreen from '../screens/AddMedicationScreen';
import AddVaccinationScreen from '../screens/AddVaccinationScreen';
import SettingsScreen from '../screens/SettingsScreen';

export type RootStackParamList = {
  Main: undefined;
  PetDetail: { petId: number };
  AddPet: { petId?: number } | undefined;
  AddVetVisit: { petId: number };
  AddMedication: { petId: number };
  AddVaccination: { petId: number };
};

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator();

function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: '#4A90D9' },
        headerTintColor: '#fff',
        tabBarActiveTintColor: '#4A90D9',
      }}
    >
      <Tab.Screen 
        name="Pets" 
        component={PetsScreen}
        options={{ tabBarLabel: '🐾 Pets', title: 'My Pets' }}
      />
      <Tab.Screen 
        name="Settings" 
        component={SettingsScreen}
        options={{ tabBarLabel: '⚙️ Settings', title: 'Settings' }}
      />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: '#4A90D9' },
          headerTintColor: '#fff',
        }}
      >
        <Stack.Screen name="Main" component={TabNavigator} options={{ headerShown: false }} />
        <Stack.Screen name="PetDetail" component={PetDetailScreen} options={{ title: 'Pet Details' }} />
        <Stack.Screen name="AddPet" component={AddPetScreen} options={{ title: 'Add Pet' }} />
        <Stack.Screen name="AddVetVisit" component={AddVetVisitScreen} options={{ title: 'Add Vet Visit' }} />
        <Stack.Screen name="AddMedication" component={AddMedicationScreen} options={{ title: 'Add Medication' }} />
        <Stack.Screen name="AddVaccination" component={AddVaccinationScreen} options={{ title: 'Add Vaccination' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
