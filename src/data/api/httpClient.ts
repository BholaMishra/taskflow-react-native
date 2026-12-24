import axios from 'axios';
import * as Keychain from 'react-native-keychain';

export const httpClient = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' },
});
httpClient.interceptors.request.use(async config => {
  const credentials = await Keychain.getGenericPassword({
    service: 'com.taskflow.auth',
  });
  if (credentials && credentials.password)
    config.headers.Authorization = `Bearer ${credentials.password}`;
  return config;
});
