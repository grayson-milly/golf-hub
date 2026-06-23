import AsyncStorage from '@react-native-async-storage/async-storage';

const BASE_URL = 'https://api2.ghin.com/api/v1';

export async function ghinLogin(ghinId, password) {
  const response = await fetch(`${BASE_URL}/golfers/login.json`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      user: { email_or_ghin: ghinId, password, remember_me: true },
    }),
  });

  if (!response.ok) throw new Error('Login failed. Check your GHIN ID and password.');

  const data = await response.json();
  const golfer = data.golfers?.[0];
  if (!golfer) throw new Error('No golfer found for that account.');

  await AsyncStorage.setItem('ghin_token', data.token);
  await AsyncStorage.setItem('ghin_golfer', JSON.stringify(golfer));

  return golfer;
}

export async function getStoredGolfer() {
  const raw = await AsyncStorage.getItem('ghin_golfer');
  return raw ? JSON.parse(raw) : null;
}

export async function getStoredToken() {
  return AsyncStorage.getItem('ghin_token');
}

export async function fetchHandicap(ghinId) {
  const token = await getStoredToken();
  const response = await fetch(`${BASE_URL}/golfers/${ghinId}.json`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!response.ok) throw new Error('Could not fetch handicap.');
  const data = await response.json();
  return data.golfer?.handicap_index ?? null;
}

export async function fetchScores(ghinId) {
  const token = await getStoredToken();
  const response = await fetch(`${BASE_URL}/golfers/${ghinId}/scores.json`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!response.ok) throw new Error('Could not fetch scores.');
  const data = await response.json();
  return data.scores ?? [];
}

export async function postScore(ghinId, { score, courseRating, slopeRating, date }) {
  const token = await getStoredToken();
  const response = await fetch(`${BASE_URL}/golfers/${ghinId}/scores.json`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    body: JSON.stringify({
      score: {
        adjusted_gross_score: score,
        course_rating: courseRating,
        slope_rating: slopeRating,
        played_at: date,
        score_type: 'H',
      },
    }),
  });
  if (!response.ok) throw new Error('Could not post score to GHIN.');
  return response.json();
}

export async function ghinLogout() {
  await AsyncStorage.removeItem('ghin_token');
  await AsyncStorage.removeItem('ghin_golfer');
}
