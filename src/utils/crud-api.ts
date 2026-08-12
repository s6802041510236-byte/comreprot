import axios from 'axios';
import Constants from 'expo-constants';
import { Platform } from 'react-native';

const expoHost = Constants.expoConfig?.hostUri?.split(':')[0];
const developmentBaseUrl = Platform.OS === 'web' || !expoHost ? 'http://localhost:3008' : `http://${expoHost}:3008`;

export const api = axios.create({ baseURL: process.env.EXPO_PUBLIC_API_URL ?? developmentBaseUrl, timeout: 8000, headers: { 'Content-Type': 'application/json' } });
export default api;
