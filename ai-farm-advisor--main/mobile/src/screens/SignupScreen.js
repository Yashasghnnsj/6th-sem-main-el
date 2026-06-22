import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, Text, StyleSheet, Alert, ScrollView, ActivityIndicator, KeyboardAvoidingView, Platform } from 'react-native';
import { signup } from '../services/auth';
import { primary, accent } from '../services/theme';

export default function SignupScreen({ navigation, onLogin }) {
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', district: '' });
  const [loading, setLoading] = useState(false);

  const update = (key, val) => setForm(prev => ({ ...prev, [key]: val }));

  const handleSignup = async () => {
    if (!form.name || !form.email || !form.password) return Alert.alert('Missing fields', 'Name, email, and password are required.');
    setLoading(true);
    try {
      const user = await signup(form);
      onLogin(user);
    } catch (err) {
      Alert.alert('Signup failed', err.response?.data?.error || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.card}>
          <Text style={styles.title}>Create Account</Text>
          <Text style={styles.subtitle}>Join KrishiVigyan AI</Text>
          <TextInput style={styles.input} placeholder="Full Name" placeholderTextColor="#999" value={form.name} onChangeText={v => update('name', v)} />
          <TextInput style={styles.input} placeholder="Email" placeholderTextColor="#999" value={form.email} onChangeText={v => update('email', v)} autoCapitalize="none" keyboardType="email-address" />
          <TextInput style={styles.input} placeholder="Phone" placeholderTextColor="#999" value={form.phone} onChangeText={v => update('phone', v)} keyboardType="phone-pad" />
          <TextInput style={styles.input} placeholder="District" placeholderTextColor="#999" value={form.district} onChangeText={v => update('district', v)} />
          <TextInput style={styles.input} placeholder="Password" placeholderTextColor="#999" secureTextEntry value={form.password} onChangeText={v => update('password', v)} />
          {loading ? (
            <ActivityIndicator size="large" color={accent} style={{ marginVertical: 12 }} />
          ) : (
            <TouchableOpacity style={styles.button} onPress={handleSignup}>
              <Text style={styles.buttonText}>Sign Up</Text>
            </TouchableOpacity>
          )}
          <TouchableOpacity onPress={() => navigation.goBack()} style={{ marginTop: 16 }}>
            <Text style={styles.link}>Already have an account? Login</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: primary },
  scroll: { flexGrow: 1, justifyContent: 'center', padding: 24 },
  card: { backgroundColor: '#fff', borderRadius: 24, padding: 28, alignItems: 'center' },
  title: { fontSize: 28, fontFamily: 'serif', color: primary, fontWeight: 'bold', marginBottom: 4 },
  subtitle: { fontSize: 14, color: '#666', marginBottom: 20 },
  input: { backgroundColor: '#f5f5f5', width: '100%', padding: 14, borderRadius: 12, marginBottom: 12, fontSize: 16 },
  button: { backgroundColor: accent, padding: 16, borderRadius: 12, width: '100%', alignItems: 'center' },
  buttonText: { color: '#000', fontWeight: '700', fontSize: 16 },
  link: { color: primary, fontWeight: '600' },
});
