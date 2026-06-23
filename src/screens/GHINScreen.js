import React, { useState, useEffect } from 'react';
import {
  View, Text, StyleSheet, TextInput, TouchableOpacity,
  ScrollView, Alert, ActivityIndicator,
} from 'react-native';
import { ghinLogin, getStoredGolfer, fetchScores, ghinLogout } from '../services/ghin';

export default function GHINScreen() {
  const [golfer, setGolfer] = useState(null);
  const [scores, setScores] = useState([]);
  const [ghinId, setGhinId] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [checkingSession, setCheckingSession] = useState(true);

  useEffect(() => {
    getStoredGolfer().then((g) => {
      if (g) {
        setGolfer(g);
        loadScores(g.id);
      }
      setCheckingSession(false);
    });
  }, []);

  async function loadScores(id) {
    try {
      const s = await fetchScores(id);
      setScores(s.slice(0, 20));
    } catch (_) {}
  }

  async function handleLogin() {
    if (!ghinId || !password) {
      Alert.alert('Missing info', 'Please enter your GHIN ID and password.');
      return;
    }
    setLoading(true);
    try {
      const g = await ghinLogin(ghinId, password);
      setGolfer(g);
      loadScores(g.id);
    } catch (e) {
      Alert.alert('Login failed', e.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleLogout() {
    await ghinLogout();
    setGolfer(null);
    setScores([]);
  }

  if (checkingSession) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator color="#2d6a4f" size="large" />
      </View>
    );
  }

  if (!golfer) {
    return (
      <ScrollView style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>GHIN</Text>
          <Text style={styles.subtitle}>Connect your handicap account</Text>
        </View>

        <View style={styles.loginCard}>
          <Text style={styles.loginTitle}>Sign in to GHIN</Text>
          <Text style={styles.loginNote}>
            Your credentials are stored only on this device and never shared.
          </Text>

          <Text style={styles.label}>GHIN ID</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g. 1234567"
            keyboardType="numeric"
            value={ghinId}
            onChangeText={setGhinId}
            autoCapitalize="none"
          />

          <Text style={styles.label}>Password</Text>
          <TextInput
            style={styles.input}
            placeholder="Your GHIN password"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />

          <TouchableOpacity style={styles.loginBtn} onPress={handleLogin} disabled={loading}>
            {loading
              ? <ActivityIndicator color="#fff" />
              : <Text style={styles.loginBtnText}>Connect GHIN Account</Text>
            }
          </TouchableOpacity>

          <Text style={styles.helpText}>
            Your GHIN ID is the number on your GHIN card or inside the GHIN mobile app under "My Profile."
          </Text>
        </View>
      </ScrollView>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>GHIN</Text>
        <Text style={styles.subtitle}>Connected</Text>
      </View>

      <View style={styles.profileCard}>
        <Text style={styles.golferName}>
          {golfer.first_name} {golfer.last_name}
        </Text>
        <Text style={styles.ghinIdText}>GHIN #{golfer.ghin}</Text>
        <View style={styles.handicapRow}>
          <View style={styles.handicapBox}>
            <Text style={styles.handicapValue}>{golfer.handicap_index ?? '--'}</Text>
            <Text style={styles.handicapLabel}>Handicap Index</Text>
          </View>
          <View style={styles.handicapBox}>
            <Text style={styles.handicapValue}>{golfer.low_handicap_index ?? '--'}</Text>
            <Text style={styles.handicapLabel}>Low Index</Text>
          </View>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Recent Scores from GHIN</Text>
        {scores.length === 0 ? (
          <Text style={styles.empty}>No scores found.</Text>
        ) : (
          scores.map((s, i) => (
            <View key={i} style={styles.scoreRow}>
              <View>
                <Text style={styles.courseName}>{s.course_name || 'Unknown Course'}</Text>
                <Text style={styles.scoreDate}>{s.played_at}</Text>
              </View>
              <Text style={styles.scoreValue}>{s.adjusted_gross_score}</Text>
            </View>
          ))
        )}
      </View>

      <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
        <Text style={styles.logoutText}>Disconnect GHIN Account</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  centered: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  header: { backgroundColor: '#2d6a4f', padding: 24, paddingTop: 48 },
  title: { fontSize: 28, fontWeight: 'bold', color: '#fff' },
  subtitle: { fontSize: 14, color: '#b7e4c7', marginTop: 4 },
  loginCard: { margin: 16, backgroundColor: '#fff', borderRadius: 12, padding: 20, shadowColor: '#000', shadowOpacity: 0.07, shadowRadius: 6, elevation: 2 },
  loginTitle: { fontSize: 20, fontWeight: '700', color: '#222', marginBottom: 6 },
  loginNote: { fontSize: 13, color: '#888', marginBottom: 16, lineHeight: 18 },
  label: { fontSize: 13, fontWeight: '600', color: '#555', marginBottom: 6, marginTop: 12, textTransform: 'uppercase', letterSpacing: 0.5 },
  input: { backgroundColor: '#f9f9f9', borderRadius: 10, padding: 14, fontSize: 15, borderWidth: 1, borderColor: '#e0e0e0' },
  loginBtn: { backgroundColor: '#2d6a4f', borderRadius: 12, padding: 16, alignItems: 'center', marginTop: 20 },
  loginBtnText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  helpText: { fontSize: 12, color: '#aaa', marginTop: 16, lineHeight: 18 },
  profileCard: { margin: 16, backgroundColor: '#fff', borderRadius: 12, padding: 20, shadowColor: '#000', shadowOpacity: 0.07, shadowRadius: 6, elevation: 2 },
  golferName: { fontSize: 22, fontWeight: 'bold', color: '#222' },
  ghinIdText: { fontSize: 13, color: '#aaa', marginTop: 2, marginBottom: 16 },
  handicapRow: { flexDirection: 'row', gap: 12 },
  handicapBox: { flex: 1, backgroundColor: '#f0faf3', borderRadius: 10, padding: 14, alignItems: 'center' },
  handicapValue: { fontSize: 32, fontWeight: 'bold', color: '#2d6a4f' },
  handicapLabel: { fontSize: 12, color: '#888', marginTop: 4 },
  section: { margin: 16 },
  sectionTitle: { fontSize: 17, fontWeight: '600', color: '#222', marginBottom: 10 },
  empty: { color: '#aaa', fontSize: 14 },
  scoreRow: { backgroundColor: '#fff', borderRadius: 10, padding: 14, marginBottom: 8, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 4, elevation: 1 },
  courseName: { fontSize: 15, fontWeight: '600', color: '#222' },
  scoreDate: { fontSize: 12, color: '#aaa', marginTop: 2 },
  scoreValue: { fontSize: 24, fontWeight: 'bold', color: '#2d6a4f' },
  logoutBtn: { margin: 16, padding: 16, alignItems: 'center' },
  logoutText: { color: '#e63946', fontSize: 15 },
});
