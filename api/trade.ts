import AsyncStorage from '@react-native-async-storage/async-storage';
import axios, { AxiosError } from 'axios';

const API_URL = 'https://vtrade.bupropious.xyz/api';

// Yardımcı Fonksiyon: Token ile istek atmak için
const getAuthHeader = async () => {
  const token = await AsyncStorage.getItem('userToken');
  return { Authorization: `Bearer ${token}` };
};

export const getCryptos = async (query = '') => {
  try {
    const headers = await getAuthHeader();
    const response = await axios.get(`${API_URL}/crypto`, {
      headers,
      params: { query },
    });
    return response.data;
  } catch (err) {
    const error = err as AxiosError<{ message: string }>;
    throw new Error(error.response?.data?.message || 'Kripto verileri alınamadı');
  }
};

export const executeTrade = async (cryptoId: string, type: 'buy' | 'sell', amount: number, price: number) => {
  try {
    const headers = await getAuthHeader();
    const response = await axios.post(
      `${API_URL}/trade`,
      { cryptoId, type, amount, price },
      { headers }
    );
    return response.data;
  } catch (err) {
    const error = err as AxiosError<{ message: string }>;
    // Hata detayını gösterelim (örn: Yetersiz bakiye)
    throw new Error(error.response?.data?.message || 'İşlem başarısız');
  }
};