import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet, Alert, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import apiClient from '../services/apiClient';
import { primary, accent, background, textSecondary, shadow, spacing, fontSize } from '../services/theme';

const crops = ['Paddy', 'Ragi', 'Maize', 'Sugarcane', 'Groundnut', 'Cotton', 'Jowar', 'Tur', 'Greengram', 'Potato'];
const phases = ['Sowing', 'Growing', 'Flowering', 'Harvesting', 'Fallow'];

export default function DailyLogScreen({ route, navigation }) {
  const { mode, farmId } = route.params || {};
  const isStart = mode === 'start';
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({
    crop: '', area: '', location: '', phase: 'Sowing',
    date: new Date().toISOString().split('T')[0],
    notes: '',
    weather: '', irrigation: '', fertilizer: '', pesticide: '',
  });

  const update = (key, val) => setForm(prev => ({ ...prev, [key]: val }));

  useEffect(() => {
    if (farmId && !isStart) {
      // fetch existing farm data to populate
    }
  }, [farmId]);

  const submit = async () => {
    if (isStart && (!form.crop || !form.area)) return Alert.alert('Missing fields', 'Crop and area required');
    setSaving(true);
    try {
      const endpoint = isStart ? '/api/cultivation/start' : '/api/cultivation/update';
      const payload = isStart
        ? { crop: form.crop, area: form.area, location: form.location, planting_date: form.date, phase: form.phase }
        : { farm_id: farmId, ...form };
      await apiClient.post(endpoint, payload);
      Alert.alert('Success', isStart ? 'Cultivation started!' : 'Log saved!');
      navigation.goBack();
    } catch (err) {
      Alert.alert('Error', err.response?.data?.error || 'Failed to save');
    }
    setSaving(false);
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: background }}>
      <LinearGradient colors={[primary, '#0D3310']} style={styles.header}>
        <Text style={styles.headerTitle}>{isStart ? 'Start Cultivation' : 'Daily Log'}</Text>
        <Text style={styles.headerSub}>{isStart ? 'Register a new farm' : 'Update farm activity'}</Text>
      </LinearGradient>

      <View style={styles.card}>
        {isStart && (
          <>
            <Text style={styles.label}>Select Crop</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 12 }}>
              {crops.map(c => (
                <TouchableOpacity key={c} style={[styles.chip, form.crop === c && styles.chipActive]} onPress={() => update('crop', c)}>
                  <Text style={[styles.chipText, form.crop === c && { color: '#fff' }]}>{c}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </>
        )}

        {!isStart && (
          <>
            <Text style={styles.label}>Phase</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 12 }}>
              {phases.map(p => (
                <TouchableOpacity key={p} style={[styles.chip, form.phase === p && styles.chipActive]} onPress={() => update('phase', p)}>
                  <Text style={[styles.chipText, form.phase === p && { color: '#fff' }]}>{p}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </>
        )}

        <TextInput style={styles.input} placeholder="Area (acres)" value={form.area} onChangeText={v => update('area', v)} keyboardType="numeric" />
        <TextInput style={styles.input} placeholder="Location / City" value={form.location} onChangeText={v => update('location', v)} />
        <TextInput style={styles.input} placeholder="Date (YYYY-MM-DD)" value={form.date} onChangeText={v => update('date', v)} />
        <TextInput style={styles.input} placeholder="Weather conditions" value={form.weather} onChangeText={v => update('weather', v)} />
        <TextInput style={styles.input} placeholder="Irrigation details" value={form.irrigation} onChangeText={v => update('irrigation', v)} />
        <TextInput style={styles.input} placeholder="Fertilizer applied" value={form.fertilizer} onChangeText={v => update('fertilizer', v)} />
        <TextInput style={styles.input} placeholder="Pesticide used" value={form.pesticide} onChangeText={v => update('pesticide', v)} />
        <TextInput style={[styles.input, { height: 80 }]} placeholder="Notes / Observations" value={form.notes} onChangeText={v => update('notes', v)} multiline />

        <TouchableOpacity style={styles.submitBtn} onPress={submit} disabled={saving}>
          {saving ? (
            <ActivityIndicator size="small" color="#fff" />
          ) : (
            <><Ionicons name="checkmark-circle" size={20} color="#fff" /><Text style={{ color: '#fff', fontWeight: '700', fontSize: fontSize.md }}> {isStart ? 'Start Cultivation' : 'Save Log'}</Text></>
          )}
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  header: { padding: spacing.lg },
  headerTitle: { fontSize: fontSize.title, fontFamily: 'serif', color: '#fff', fontWeight: 'bold' },
  headerSub: { fontSize: fontSize.md, color: accent, marginTop: 4 },
  card: { backgroundColor: '#fff', margin: spacing.md, borderRadius: 16, padding: spacing.md, ...shadow },
  label: { fontSize: fontSize.md, fontWeight: '600', color: primary, marginBottom: 8 },
  chip: { paddingHorizontal: 14, paddingVertical: 7, borderRadius: 20, backgroundColor: '#f0f0f0', marginRight: 8 },
  chipActive: { backgroundColor: primary },
  chipText: { fontSize: fontSize.sm, color: '#333' },
  input: { backgroundColor: '#f5f5f5', padding: 14, borderRadius: 12, marginBottom: 12, fontSize: fontSize.md },
  submitBtn: { flexDirection: 'row', backgroundColor: accent, borderRadius: 12, padding: 14, justifyContent: 'center', alignItems: 'center', marginTop: 8, gap: 6 },
});
