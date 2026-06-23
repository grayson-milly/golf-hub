import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';

const CATEGORIES = [
  { key: 'offTee', label: 'Off the Tee', icon: '🏌️', description: 'How well you drive the ball vs. a scratch golfer' },
  { key: 'approach', label: 'Approach', icon: '🎯', description: 'Iron shots and approach play into the green' },
  { key: 'aroundGreen', label: 'Around the Green', icon: '⛳', description: 'Chipping, pitching, and bump-and-run shots' },
  { key: 'putting', label: 'Putting', icon: '🏆', description: 'Performance on the greens' },
];

export default function StatsScreen() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Statistics</Text>
        <Text style={styles.subtitle}>Track your game improvement over time</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Strokes Gained Categories</Text>
        <Text style={styles.sectionNote}>
          Strokes Gained measures how each part of your game compares to a scratch golfer.
          A positive number means you gained strokes; negative means you lost them.
        </Text>

        {CATEGORIES.map((cat) => (
          <View key={cat.key} style={styles.categoryCard}>
            <View style={styles.categoryTop}>
              <Text style={styles.categoryIcon}>{cat.icon}</Text>
              <View style={styles.categoryInfo}>
                <Text style={styles.categoryName}>{cat.label}</Text>
                <Text style={styles.categoryDesc}>{cat.description}</Text>
              </View>
              <Text style={styles.categoryValue}>--</Text>
            </View>
          </View>
        ))}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Round Averages</Text>
        <View style={styles.statsGrid}>
          <StatBox label="Avg Score" value="--" />
          <StatBox label="Best Round" value="--" />
          <StatBox label="Rounds Played" value="0" />
          <StatBox label="Handicap" value="--" />
        </View>
      </View>

      <View style={styles.tipCard}>
        <Text style={styles.tipTitle}>Getting Started</Text>
        <Text style={styles.tipText}>
          Log your rounds in the Rounds tab to start building your statistics.
          The more rounds you log, the more accurate your strokes gained data becomes.
        </Text>
      </View>
    </ScrollView>
  );
}

function StatBox({ label, value }) {
  return (
    <View style={styles.statBox}>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  header: { backgroundColor: '#2d6a4f', padding: 24, paddingTop: 48 },
  title: { fontSize: 28, fontWeight: 'bold', color: '#fff' },
  subtitle: { fontSize: 14, color: '#b7e4c7', marginTop: 4 },
  section: { margin: 16 },
  sectionTitle: { fontSize: 17, fontWeight: '600', color: '#222', marginBottom: 8 },
  sectionNote: { fontSize: 13, color: '#888', marginBottom: 12, lineHeight: 19 },
  categoryCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  categoryTop: { flexDirection: 'row', alignItems: 'center' },
  categoryIcon: { fontSize: 24, marginRight: 12 },
  categoryInfo: { flex: 1 },
  categoryName: { fontSize: 15, fontWeight: '600', color: '#222' },
  categoryDesc: { fontSize: 12, color: '#999', marginTop: 2 },
  categoryValue: { fontSize: 20, fontWeight: 'bold', color: '#2d6a4f' },
  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  statBox: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    width: '47%',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  statValue: { fontSize: 26, fontWeight: 'bold', color: '#2d6a4f' },
  statLabel: { fontSize: 12, color: '#888', marginTop: 4, textAlign: 'center' },
  tipCard: {
    backgroundColor: '#d8f3dc',
    margin: 16,
    marginTop: 0,
    borderRadius: 12,
    padding: 16,
    marginBottom: 32,
  },
  tipTitle: { fontSize: 14, fontWeight: '700', color: '#2d6a4f', marginBottom: 6 },
  tipText: { fontSize: 13, color: '#40916c', lineHeight: 19 },
});
