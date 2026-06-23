import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { getStoredGolfer } from '../services/ghin';

export default function HomeScreen() {
  const [golfer, setGolfer] = useState(null);

  useFocusEffect(
    useCallback(() => {
      getStoredGolfer().then(setGolfer);
    }, [])
  );

  const handicap = golfer?.handicap_index ?? '--';
  const name = golfer ? `Welcome back, ${golfer.first_name}!` : 'Golf Hub';
  const subtitle = golfer ? `GHIN #${golfer.ghin}` : 'Your personal golf dashboard';

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>{name}</Text>
        <Text style={styles.subtitle}>{subtitle}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardLabel}>Current Handicap Index</Text>
        <Text style={styles.handicap}>{handicap}</Text>
        {!golfer && <Text style={styles.cardNote}>Tap "GHIN" tab to connect your account</Text>}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Recent Rounds</Text>
        <Text style={styles.empty}>No rounds logged yet. Tap "Rounds" to add one.</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Strokes Gained Summary</Text>
        <View style={styles.sgRow}>
          <SGStat label="Off the Tee" value="--" />
          <SGStat label="Approach" value="--" />
          <SGStat label="Around Green" value="--" />
          <SGStat label="Putting" value="--" />
        </View>
      </View>
    </ScrollView>
  );
}

function SGStat({ label, value }) {
  return (
    <View style={styles.sgStat}>
      <Text style={styles.sgValue}>{value}</Text>
      <Text style={styles.sgLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  header: { backgroundColor: '#2d6a4f', padding: 24, paddingTop: 48 },
  title: { fontSize: 26, fontWeight: 'bold', color: '#fff' },
  subtitle: { fontSize: 14, color: '#b7e4c7', marginTop: 4 },
  card: {
    backgroundColor: '#fff',
    margin: 16,
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  cardLabel: { fontSize: 13, color: '#888', textTransform: 'uppercase', letterSpacing: 1 },
  handicap: { fontSize: 56, fontWeight: 'bold', color: '#2d6a4f', marginVertical: 8 },
  cardNote: { fontSize: 13, color: '#aaa' },
  section: { margin: 16, marginTop: 0 },
  sectionTitle: { fontSize: 17, fontWeight: '600', color: '#222', marginBottom: 10 },
  empty: { color: '#aaa', fontSize: 14 },
  sgRow: { flexDirection: 'row', justifyContent: 'space-between' },
  sgStat: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 12,
    alignItems: 'center',
    flex: 1,
    marginHorizontal: 4,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  sgValue: { fontSize: 20, fontWeight: 'bold', color: '#2d6a4f' },
  sgLabel: { fontSize: 10, color: '#888', textAlign: 'center', marginTop: 4 },
});
