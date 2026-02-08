import { register } from '@/api/auth';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import { router } from 'expo-router';
import { styled } from 'nativewind';
import { useState } from 'react';
import { ActivityIndicator, Alert, KeyboardAvoidingView, Platform, SafeAreaView, Text, TouchableOpacity, View } from 'react-native';

const StyledView = styled(View);
const StyledText = styled(Text);

export default function RegisterScreen() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    if (!name || !email || !password) {
      Alert.alert('Hata', 'Lütfen tüm alanları doldurunuz.');
      return;
    }

    setLoading(true);
    try {
      const data = await register(name, email, password);
      console.log('Kayıt Başarılı:', data);
      Alert.alert('Başarılı', `Aramıza hoş geldin, ${name}!`, [
        { text: 'Tamam', onPress: () => router.replace('/(tabs)/home') }
      ]);
    } catch (error: any) {
      Alert.alert('Kayıt Hatası', error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <KeyboardAvoidingView 
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        className="flex-1 justify-center px-8"
      >
        {/* Logo Alanı */}
        <StyledView className="mb-10 items-center">
          <StyledText className="text-4xl font-extrabold text-gray-900 tracking-tight mb-2">vTrade</StyledText>
          <StyledText className="text-base font-medium text-gray-500 uppercase">Yeni Hesap</StyledText>
        </StyledView>

        {/* Form Alanı */}
        <StyledView className="w-full">
          <Input 
            label="Ad Soyad"
            placeholder="Adınız Soyadınız"
            value={name}
            onChangeText={setName}
            autoCapitalize="words"
          />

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

          <View className="mt-6">
            {loading ? (
              <ActivityIndicator size="large" color="#ea580c" />
            ) : (
              <Button title="Kayıt Ol" onPress={handleRegister} />
            )}
          </View>
        </StyledView>

        {/* Alt Bilgi */}
        <StyledView className="mt-10 flex-row justify-center items-center">
            <StyledText className="text-gray-500 font-medium mr-2">Zaten hesabın var mı?</StyledText>
            <TouchableOpacity onPress={() => router.back()}>
                <StyledText className="text-orange-600 font-bold">Giriş Yap</StyledText>
            </TouchableOpacity>
        </StyledView>

      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}