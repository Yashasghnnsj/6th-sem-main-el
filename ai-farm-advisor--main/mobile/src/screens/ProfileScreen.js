import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ScrollView, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { getProfile, updateProfile, logout } from '../services/auth';
import { primary, accent, background, textSecondary, shadow, spacing, fontSize } from '../services/theme';

export default function ProfileScreen() {
  const [user, setUser] = useState(null);
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    getProfile().then(u => { setUser(u); setForm({ name: u.name, phone: u.phone || '', district: u.district || '' }); }).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const save = async () => {
    setSaving(true);
    try {
      const u = await updateProfile(form);
      setUser(u);
      setEditing(false);
      Alert.alert('Saved', 'Profile updated successfully');
    } catch (err) {
      Alert.alert('Error', 'Failed to update profile');
    }
    setSaving(false);
  };

  if (loading) return <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: background }}><ActivityIndicator size="large" color={primary} /></View>;
  if (!user) return <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: background }}><Text>No profile data</Text></View>;

  return (
    <ScrollView style={{ flex: 1, backgroundColor: background }}>
      <View style={styles.profileHeader}>
        <View style={styles.avatar}><Ionicons name="person" size={48} color="#fff" /></View>
        <Text style={styles.name}>{user.name}</Text>
        <Text style={styles.email}>{user.email}</Text>
      </View>

      <View style={styles.card}>
        <View style={styles.row}><Text style={styles.label}>Email</Text><Text style={styles.value}>{user.email}</Text></View>
        <View style={styles.row}><Text style={styles.label}>Phone</Text>{editing ? <TextInput style={styles.input} value={form.phone} onChangeText={v => setForm(p => ({ ...p, phone: v }))} /> : <Text style={styles.value}>{user.phone || '--'}</Text>}</View>
        <View style={styles.row}><Text style={styles.label}>District</Text>{editing ? <TextInput style={styles.input} value={form.district} onChangeText={v => setForm(p => ({ ...p, district: v }))} /> : <Text style={styles.value}>{user.district || '--'}</Text>}</View>
        <View style={styles.row}><Text style={styles.label}>Role</Text><Text style={styles.value}>{user.role || 'farmer'}</Text></View>
      </View>

      {editing ? (
        <View style={styles.btnRow}>
          <TouchableOpacity style={styles.cancelBtn} onPress={() => setEditing(false)}><Text style={{ color: textSecondary }}>Cancel</Text></TouchableOpacity>
          <TouchableOpacity style={styles.saveBtn} onPress={save} disabled={saving}>
            {saving ? <ActivityIndicator size="small" color="#fff" /> : <Text style={{ color: '#fff', fontWeight: '700' }}>Save</Text>}
          </TouchableOpacity>
        </View>
      ) : (
        <TouchableOpacity style={styles.editBtn} onPress={() => setEditing(true)}><Ionicons name="create" size={20} color="#fff" /><Text style={{ color: '#fff', fontWeight: '600' }}> Edit Profile</Text></TouchableOpacity>
      )}

      <TouchableOpacity style={styles.logoutBtn} onPress={async () => { await logout(); global.navigateToLogin(); }}>
        <Ionicons name="log-out" size={20} color="#DC2626" /><Text style={{ color: '#DC2626', fontWeight: '600' }}> Logout</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  profileHeader: { alignItems: 'center', backgroundColor: primary, padding: spacing.xl, paddingTop: 60 },
  avatar: { width: 80, height: 80, borderRadius: 40, backgroundColor: 'rgba(255,255,255,0.2)', justifyContent: 'center', alignItems: 'center' },
  name: { fontSize: fontSize.xxl, fontFamily: 'serif', color: '#fff', fontWeight: 'bold', marginTop: 8 },
  email: { fontSize: fontSize.md, color: accent, marginTop: 4 },
  card: { backgroundColor: '#fff', margin: spacing.md, borderRadius: 16, padding: spacing.md, ...shadow },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#f0f0f0' },
  label: { fontSize: fontSize.md, color: textSecondary },
  value: { fontSize: fontSize.md, color: '#1a1a1a', fontWeight: '500' },
  input: { backgroundColor: '#f5f5f5', padding: 8, borderRadius: 8, fontSize: fontSize.md, width: 180, textAlign: 'right' },
  btnRow: { flexDirection: 'row', marginHorizontal: spacing.md, gap: 12 },
  cancelBtn: { flex: 1, backgroundColor: '#e0e0e0', borderRadius: 12, padding: 14, alignItems: 'center' },
  saveBtn: { flex: 1, backgroundColor: primary, borderRadius: 12, padding: 14, alignItems: 'center' },
  editBtn: { flexDirection: 'row', backgroundColor: primary, borderRadius: 12, padding: 14, justifyContent: 'center', alignItems: 'center', margin: spacing.md, gap: 6 },
  logoutBtn: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', padding: 16, marginBottom: 40, gap: 6 },
});
