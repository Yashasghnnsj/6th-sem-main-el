import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';

const BASE_URL = Platform.select({
  android: 'http://192.168.0.107:5001',
  default: 'http://192.168.0.107:5001',
});

const apiClient = axios.create({
  baseURL: BASE_URL,
  timeout: 20000,
  headers: { 'Content-Type': 'application/json' },
});

apiClient.interceptors.request.use(async (config) => {
  const token = await AsyncStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401 && global.navigateToLogin) {
      AsyncStorage.multiRemove(['token', 'user']);
      global.navigateToLogin();
    }
    return Promise.reject(error);
  }
);

export default apiClient;
