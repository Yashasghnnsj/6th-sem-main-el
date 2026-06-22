import apiClient from './apiClient';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const login = async (email, password) => {
  const { data } = await apiClient.post('/api/auth/login', { email, password });
  await AsyncStorage.setItem('token', data.token);
  await AsyncStorage.setItem('user', JSON.stringify(data.user));
  return data.user;
};

export const signup = async (userData) => {
  const { data } = await apiClient.post('/api/auth/signup', userData);
  await AsyncStorage.setItem('token', data.token);
  await AsyncStorage.setItem('user', JSON.stringify(data.user));
  return data.user;
};

export const logout = async () => {
  await AsyncStorage.multiRemove(['token', 'user']);
};

export const getProfile = async () => {
  const { data } = await apiClient.get('/api/auth/profile');
  await AsyncStorage.setItem('user', JSON.stringify(data.user));
  return data.user;
};

export const updateProfile = async (updates) => {
  const { data } = await apiClient.put('/api/auth/profile', updates);
  await AsyncStorage.setItem('user', JSON.stringify(data.user));
  return data.user;
};
