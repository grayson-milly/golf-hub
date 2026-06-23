import React, { useState } from 'react';
import {
  View, Text, StyleSheet, FlatList, TouchableOpacity,
  Modal, TextInput, ScrollView, Alert,
} from 'react-native';

const EMPTY_ROUND = {
  date: '',
  course: '',
  score: '',
  notes: '',
  sg: { offTee: '', approach: '', aroundGreen: '', putting: '' },
};

export default function RoundsScreen() {
  const [rounds, setRounds] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [form, setForm] = useState(EMPTY_ROUND);

  function saveRound() {
    if (!form.course || !form.score) {
      Alert.alert('Missing info', 'Please enter at least a course and score.');
      return;
    }
    setRounds([{ ...form, id: Date.now().toString() }, ...rounds]);
    setForm(EMPTY_ROUND);
    setModalVisible(false);
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Rounds</Text>
        <TouchableOpacity style={styles.addBtn} onPress={() => setModalVisible(true)}>
          <Text style={styles.addBtnText}>+ Log Round</Text>
        </TouchableOpacity>
      </View>

      {rounds.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyIcon}>⛳</Text>
          <Text style={styles.emptyText}>No rounds logged yet.</Text>
          <Text style={styles.emptySubtext}>Tap "Log Round" to add your first round.</Text>
        </View>
      ) : (
        <FlatList
          data={rounds}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ padding: 16 }}
          renderItem={({ item }) => (
            <View style={styles.roundCard}>
              <View style={styles.roundTop}>
                <Text style={styles.courseName}>{item.course}</Text>
                <Text style={styles.score}>{item.score}</Text>
              </View>
              {item.date ? <Text style={styles.date}>{item.date}</Text> : null}
              {item.notes ? <Text style={styles.notes}>{item.notes}</Text> : null}
            </View>
          )}
        />
      )}

      <Modal visible={modalVisible} animationType="slide">
        <ScrollView style={styles.modal}>
          <Text style={styles.modalTitle}>Log a Round</Text>

          <Label text="Course Name" />
          <TextInput
            style={styles.input}
            placeholder="e.g. Augusta National"
            value={form.course}
            onChangeText={(v) => setForm({ ...form, course: v })}
          />

          <Label text="Date" />
          <TextInput
            style={styles.input}
            placeholder="e.g. June 22, 2026"
            value={form.date}
            onChangeText={(v) => setForm({ ...form, date: v })}
          />

          <Label text="Score" />
          <TextInput
            style={styles.input}
            placeholder="e.g. 82"
            keyboardType="numeric"
            value={form.score}
            onChangeText={(v) => setForm({ ...form, score: v })}
          />

          <Label text="Strokes Gained / Lost" />
          <View style={styles.sgGrid}>
            {[
              ['offTee', 'Off the Tee'],
              ['approach', 'Approach'],
              ['aroundGreen', 'Around Green'],
              ['putting', 'Putting'],
            ].map(([key, label]) => (
              <View key={key} style={styles.sgInput}>
                <Text style={styles.sgLabel}>{label}</Text>
                <TextInput
                  style={styles.input}
                  placeholder="+1.2"
                  keyboardType="numeric"
                  value={form.sg[key]}
                  onChangeText={(v) => setForm({ ...form, sg: { ...form.sg, [key]: v } })}
                />
              </View>
            ))}
          </View>

          <Label text="Round Notes" />
          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="What happened out there?"
            multiline
            numberOfLines={4}
            value={form.notes}
            onChangeText={(v) => setForm({ ...form, notes: v })}
          />

          <TouchableOpacity style={styles.saveBtn} onPress={saveRound}>
            <Text style={styles.saveBtnText}>Save Round</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.cancelBtn} onPress={() => setModalVisible(false)}>
            <Text style={styles.cancelBtnText}>Cancel</Text>
          </TouchableOpacity>
        </ScrollView>
      </Modal>
    </View>
  );
}

function Label({ text }) {
  return <Text style={styles.label}>{text}</Text>;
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
  roundCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOpacity: 0.07,
    shadowRadius: 6,
    elevation: 2,
  },
  roundTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  courseName: { fontSize: 16, fontWeight: '600', color: '#222' },
  score: { fontSize: 22, fontWeight: 'bold', color: '#2d6a4f' },
  date: { fontSize: 13, color: '#aaa', marginTop: 4 },
  notes: { fontSize: 14, color: '#555', marginTop: 8, fontStyle: 'italic' },
  modal: { flex: 1, backgroundColor: '#f5f5f5', padding: 24, paddingTop: 56 },
  modalTitle: { fontSize: 24, fontWeight: 'bold', color: '#222', marginBottom: 20 },
  label: { fontSize: 13, fontWeight: '600', color: '#555', marginBottom: 6, marginTop: 14, textTransform: 'uppercase', letterSpacing: 0.5 },
  input: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 14,
    fontSize: 15,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  textArea: { height: 100, textAlignVertical: 'top' },
  sgGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  sgInput: { width: '48%' },
  sgLabel: { fontSize: 12, color: '#888', marginBottom: 4 },
  saveBtn: { backgroundColor: '#2d6a4f', borderRadius: 12, padding: 16, alignItems: 'center', marginTop: 24 },
  saveBtnText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  cancelBtn: { padding: 16, alignItems: 'center', marginBottom: 40 },
  cancelBtnText: { color: '#888', fontSize: 15 },
});
