import { login } from '@/api/auth'; // API fonksiyonunu import et
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import AsyncStorage from '@react-native-async-storage/async-storage'; // Eklendi
import { router } from 'expo-router';
import { styled } from 'nativewind';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, KeyboardAvoidingView, Platform, SafeAreaView, Text, TouchableOpacity, View } from 'react-native';

const StyledView = styled(View);
const StyledText = styled(Text);

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false); // Yükleniyor durumu

  // Otomatik Giriş Kontrolü
  useEffect(() => {
    checkLoginStatus();
  }, []);

  const checkLoginStatus = async () => {
    try {
      const token = await AsyncStorage.getItem('userToken');
      if (token) {
        // Token varsa direkt ana sayfaya git
        router.replace('/(tabs)/home');
      }
    } catch (e) {
      // Hata olursa bir şey yapma
    }
  };

 const handleLogin = async () => {
    // Basit bir doğrulama
    if (!email || !password) {
      Alert.alert('Hata', 'Lütfen e-posta ve şifrenizi giriniz.');
      return;
    }
    setLoading(true); // Yükleniyor ikonunu göster
    try {
      const data = await login(email, password);
      console.log('Başarılı:', data);
      router.replace('/(tabs)/home');
      // Burada daha sonra Ana Sayfaya yönlendirme yapacağız (router.replace)
    } catch (error: any) {
      Alert.alert('Giriş Hatası', error.message);
    } finally {
      setLoading(false); // İşlem bitince yükleniyor ikonunu kapat
    }
  };

 return (
    <SafeAreaView className="flex-1 bg-white">
      <KeyboardAvoidingView 
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        className="flex-1 justify-center px-8"
      >
        {/* Modern Logo Alanı - Sade ve Şık */}
        <StyledView className="mb-12 items-center">
          <StyledText className="text-4xl font-extrabold text-gray-900 tracking-tight mb-2">
            vTrade
          </StyledText>
          <StyledText className="text-base font-medium text-gray-500 tracking-wide uppercase">
            Sanal Borsa
          </StyledText>
        </StyledView>
        {/* Modern Form Alanı - Çerçevesiz, temiz */}
        <StyledView className="w-full">
            <StyledView className="mb-8">
                <StyledText className="text-2xl font-bold text-gray-900 mb-1">Giriş Yap</StyledText>
                <StyledText className="text-gray-500">Hesabına erişmek için bilgilerini gir.</StyledText>
            </StyledView>
          
          <Input 
            label="E-Posta"
            placeholder="ornek@vtrade.com"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />
          <Input 
            label="Şifre"
            placeholder="••••••••"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />
          
          <StyledView className="items-end mb-6">
            <StyledText className="text-orange-600 font-semibold text-sm">Şifremi Unuttum?</StyledText>
          </StyledView>
          <View className="mt-2">
            {/* Buton veya Yükleniyor İkonu */}
            {loading ? (
              <ActivityIndicator size="large" color="#ea580c" />
            ) : (
              <Button title="Giriş Yap" onPress={handleLogin} />
            )}
          </View>
        </StyledView>
        {/* Alt Bilgi */}
                {/* Alt Bilgi */}
        <StyledView className="mt-10 flex-row justify-center items-center">
            <StyledText className="text-gray-500 font-medium mr-2">Hesabın yok mu?</StyledText>
            <TouchableOpacity onPress={() => router.push('/register')}>
                <StyledText className="text-orange-600 font-bold">Kayıt Ol</StyledText>
            </TouchableOpacity>
        </StyledView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}