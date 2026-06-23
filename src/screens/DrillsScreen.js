import React, { useState } from 'react';
import {
  View, Text, StyleSheet, FlatList, TouchableOpacity,
  Modal, TextInput, ScrollView, Alert,
} from 'react-native';

const CATEGORIES = ['Putting', 'Chipping', 'Pitching', 'Iron Play', 'Driver', 'Bunker', 'Mental'];

export default function DrillsScreen() {
  const [drills, setDrills] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [form, setForm] = useState({ name: '', category: '', description: '', notes: '' });

  function saveDrill() {
    if (!form.name) {
      Alert.alert('Missing info', 'Please enter a drill name.');
      return;
    }
    setDrills([{ ...form, id: Date.now().toString() }, ...drills]);
    setForm({ name: '', category: '', description: '', notes: '' });
    setModalVisible(false);
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Practice Drills</Text>
        <TouchableOpacity style={styles.addBtn} onPress={() => setModalVisible(true)}>
          <Text style={styles.addBtnText}>+ Add Drill</Text>
        </TouchableOpacity>
      </View>

      {drills.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyIcon}>🏌️</Text>
          <Text style={styles.emptyText}>No drills saved yet.</Text>
          <Text style={styles.emptySubtext}>Add drills to build your practice library.</Text>
        </View>
      ) : (
        <FlatList
          data={drills}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ padding: 16 }}
          renderItem={({ item }) => (
            <View style={styles.drillCard}>
              <View style={styles.drillTop}>
                <Text style={styles.drillName}>{item.name}</Text>
                {item.category ? (
                  <View style={styles.categoryBadge}>
                    <Text style={styles.categoryText}>{item.category}</Text>
                  </View>
                ) : null}
              </View>
              {item.description ? <Text style={styles.description}>{item.description}</Text> : null}
              {item.notes ? <Text style={styles.notes}>Notes: {item.notes}</Text> : null}
            </View>
          )}
        />
      )}

      <Modal visible={modalVisible} animationType="slide">
        <ScrollView style={styles.modal}>
          <Text style={styles.modalTitle}>Add a Drill</Text>

          <Text style={styles.label}>Drill Name</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g. 3-foot circle putting drill"
            value={form.name}
            onChangeText={(v) => setForm({ ...form, name: v })}
          />

          <Text style={styles.label}>Category</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryRow}>
            {CATEGORIES.map((cat) => (
              <TouchableOpacity
                key={cat}
                style={[styles.categoryChip, form.category === cat && styles.categoryChipActive]}
                onPress={() => setForm({ ...form, category: cat })}
              >
                <Text style={[styles.categoryChipText, form.category === cat && styles.categoryChipTextActive]}>
                  {cat}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          <Text style={styles.label}>Description</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="How do you do this drill?"
            multiline
            numberOfLines={4}
            value={form.description}
            onChangeText={(v) => setForm({ ...form, description: v })}
          />

          <Text style={styles.label}>Notes</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="What have you learned from this drill?"
            multiline
            numberOfLines={3}
            value={form.notes}
            onChangeText={(v) => setForm({ ...form, notes: v })}
          />

          <TouchableOpacity style={styles.saveBtn} onPress={saveDrill}>
            <Text style={styles.saveBtnText}>Save Drill</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.cancelBtn} onPress={() => setModalVisible(false)}>
            <Text style={styles.cancelBtnText}>Cancel</Text>
          </TouchableOpacity>
        </ScrollView>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  header: {
    backgroundColor: '#2d6a4f',
    padding: 24,
    paddingTop: 48,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  title: { fontSize: 28, fontWeight: 'bold', color: '#fff' },
  addBtn: { backgroundColor: '#fff', borderRadius: 20, paddingHorizontal: 14, paddingVertical: 8 },
  addBtnText: { color: '#2d6a4f', fontWeight: '600', fontSize: 14 },
  emptyState: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  emptyIcon: { fontSize: 48, marginBottom: 12 },
  emptyText: { fontSize: 18, fontWeight: '600', color: '#555' },
  emptySubtext: { fontSize: 14, color: '#aaa', marginTop: 4 },
  drillCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOpacity: 0.07,
    shadowRadius: 6,
    elevation: 2,
  },
  drillTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  drillName: { fontSize: 16, fontWeight: '600', color: '#222', flex: 1 },
  categoryBadge: { backgroundColor: '#d8f3dc', borderRadius: 20, paddingHorizontal: 10, paddingVertical: 4 },
  categoryText: { color: '#2d6a4f', fontSize: 12, fontWeight: '600' },
  description: { fontSize: 14, color: '#555', marginTop: 8 },
  notes: { fontSize: 13, color: '#888', marginTop: 6, fontStyle: 'italic' },
  modal: { flex: 1, backgroundColor: '#f5f5f5', padding: 24, paddingTop: 56 },
  modalTitle: { fontSize: 24, fontWeight: 'bold', color: '#222', marginBottom: 20 },
  label: { fontSize: 13, fontWeight: '600', color: '#555', marginBottom: 6, marginTop: 14, textTransform: 'uppercase', letterSpacing: 0.5 },
  input: { backgroundColor: '#fff', borderRadius: 10, padding: 14, fontSize: 15, borderWidth: 1, borderColor: '#e0e0e0' },
  textArea: { height: 100, textAlignVertical: 'top' },
  categoryRow: { marginBottom: 8 },
  categoryChip: { borderRadius: 20, paddingHorizontal: 14, paddingVertical: 8, backgroundColor: '#eee', marginRight: 8 },
  categoryChipActive: { backgroundColor: '#2d6a4f' },
  categoryChipText: { color: '#555', fontSize: 14 },
  categoryChipTextActive: { color: '#fff', fontWeight: '600' },
  saveBtn: { backgroundColor: '#2d6a4f', borderRadius: 12, padding: 16, alignItems: 'center', marginTop: 24 },
  saveBtnText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  cancelBtn: { padding: 16, alignItems: 'center', marginBottom: 40 },
  cancelBtnText: { color: '#888', fontSize: 15 },
});
