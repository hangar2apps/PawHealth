import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';

export default function SettingsScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>About</Text>
        <View style={styles.row}>
          <Text style={styles.rowLabel}>Version</Text>
          <Text style={styles.rowValue}>1.0.0</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.rowLabel}>Storage</Text>
          <Text style={styles.rowValue}>Local (SQLite)</Text>
        </View>
      </View>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Data</Text>
        <TouchableOpacity style={styles.row} onPress={() => Alert.alert('Coming Soon', 'PDF export will be available in v1.1')}>
          <Text style={styles.rowLabel}>Export to PDF</Text>
          <Text style={styles.rowChevron}>→</Text>
        </TouchableOpacity>
      </View>
      <Text style={styles.footer}>🐾 PawHealth — Your pet's health, on your phone.{'\n'}No cloud. No account. Just care.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5F5' },
  section: { marginTop: 20, backgroundColor: '#fff', borderTopWidth: 1, borderBottomWidth: 1, borderColor: '#E0E0E0' },
  sectionTitle: { fontSize: 13, fontWeight: '600', color: '#888', paddingHorizontal: 16, paddingTop: 16, paddingBottom: 8, textTransform: 'uppercase' },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 14, borderTopWidth: 1, borderTopColor: '#F0F0F0' },
  rowLabel: { fontSize: 16, color: '#333' },
  rowValue: { fontSize: 16, color: '#888' },
  rowChevron: { fontSize: 16, color: '#CCC' },
  footer: { textAlign: 'center', color: '#AAA', fontSize: 13, marginTop: 40, lineHeight: 20 },
});
