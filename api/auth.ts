import AsyncStorage from '@react-native-async-storage/async-storage';
import axios, { AxiosError } from 'axios';

const API_URL = 'https://vtrade.bupropious.xyz/api';

export const login = async (email: string, password: string) => {
  try {
    const response = await axios.post(`${API_URL}/auth/login`, {
      email,
      password,
    });
    if (response.data.token) {
      // Gelen token'ı telefona kaydediyoruz
      await AsyncStorage.setItem('userToken', response.data.token);
      await AsyncStorage.setItem('userData', JSON.stringify(response.data.user));
    }
    return response.data;
  } catch (err) {
    // Hatayı AxiosError olarak algılamasını sağlıyoruz
    const error = err as AxiosError<{ message: string }>;

    if (error.response) {
        // Sunucudan gelen hata mesajını fırlat
        throw new Error(error.response.data?.message || 'Giriş başarısız');
    } else if (error.request) {
        // Sunucuya hiç ulaşılamadıysa
        throw new Error('Sunucuya bağlanılamadı. İnterneti kontrol et.');
    } else {
        throw new Error('Bir hata oluştu.');
    }
  }
};

export const logout = async () => {
    await AsyncStorage.removeItem('userToken');
    await AsyncStorage.removeItem('userData');
};

export const register = async (name: string, email: string, password: string) => {
  try {
    const response = await axios.post(`${API_URL}/auth/register`, {
      name,
      email,
      password,
    });
    

    if (response.data.token) {
      await AsyncStorage.setItem('userToken', response.data.token);
      await AsyncStorage.setItem('userData', JSON.stringify(response.data.user));
    }
    
    return response.data;
  } catch (err) {
    const error = err as AxiosError<{ message: string }>;
    if (error.response) {
        throw new Error(error.response.data?.message || 'Kayıt başarısız');
    } else {
        throw new Error('Bir hata oluştu.');
    }
  }
};