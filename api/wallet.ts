import AsyncStorage from '@react-native-async-storage/async-storage';
import axios, { AxiosError } from 'axios';

const API_URL = 'https://vtrade.bupropious.xyz/api';

const getAuthHeader = async () => {
  const token = await AsyncStorage.getItem('userToken');
  return { Authorization: `Bearer ${token}` };
};

export const getWallet = async () => {
  try {
    const headers = await getAuthHeader();
    const response = await axios.get(`${API_URL}/wallet`, { headers });
    return response.data;
  } catch (err) {
    const error = err as AxiosError<{ message: string }>;
    throw new Error(error.response?.data?.message || 'Cüzdan bilgisi alınamadı');
  }
};

export const getPortfolio = async () => {
  try {
    const headers = await getAuthHeader();
    const response = await axios.get(`${API_URL}/portfolio`, { headers });
    return response.data; // { holdings: [...] } döner
  } catch (err) {
    const error = err as AxiosError<{ message: string }>;
    throw new Error(error.response?.data?.message || 'Portföy bilgisi alınamadı');
  }
};