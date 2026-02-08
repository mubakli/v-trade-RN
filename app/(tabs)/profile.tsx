import { logout } from '@/api/auth';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router, useFocusEffect } from 'expo-router';
import { styled } from 'nativewind';
import { useCallback, useState } from 'react';
import { Alert, SafeAreaView, ScrollView, Text, TouchableOpacity, View } from 'react-native';

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledTouchableOpacity = styled(TouchableOpacity);

export default function ProfileScreen() {
  const [user, setUser] = useState({ name: '', email: '' });

  useFocusEffect(
    useCallback(() => {
      loadUser();
    }, [])
  );

  const loadUser = async () => {
    try {
      const userData = await AsyncStorage.getItem('userData');
      if (userData) {
        setUser(JSON.parse(userData));
      }
    } catch (e) {
      console.log('Kullanıcı verisi alınamadı');
    }
  };

  const handleLogout = () => {
    Alert.alert(
      "Çıkış Yap",
      "Hesabınızdan çıkış yapmak istediğinize emin misiniz?",
      [
        { text: "Vazgeç", style: "cancel" },
        { 
          text: "Çıkış Yap", 
          style: "destructive",
          onPress: async () => {
            await logout();
            router.replace('/');
          }
        }
      ]
    );
  };

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>
        
        {/* Üst Başlık */}
        <View className="px-6 py-4 bg-white border-b border-gray-100 mb-6">
            <StyledText className="text-2xl font-bold text-gray-900">Profilim</StyledText>
        </View>

        {/* Profil Kartı */}
        <View className="mx-6 bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex-row items-center mb-8">
            <View className="w-16 h-16 bg-orange-100 rounded-full items-center justify-center mr-4">
                <StyledText className="text-2xl font-bold text-orange-600">
                    {user.name ? user.name.substring(0,1).toUpperCase() : 'K'}
                </StyledText>
            </View>
            <View>
                <StyledText className="text-xl font-bold text-gray-900">{user.name || 'Kullanıcı'}</StyledText>
                <StyledText className="text-gray-500">{user.email || 'e-posta yok'}</StyledText>
            </View>
        </View>

        {/* Menü Seçenekleri */}
        <View className="mx-6 bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
            <MenuItem icon="settings-outline" title="Hesap Ayarları" onPress={() => {}} />
            <MenuItem icon="card-outline" title="Ödeme Yöntemleri" onPress={() => {}} />
            <MenuItem icon="notifications-outline" title="Bildirimler" onPress={() => {}} />
            <MenuItem icon="shield-checkmark-outline" title="Güvenlik" onPress={() => {}} />
            <MenuItem icon="help-circle-outline" title="Yardım ve Destek" onPress={() => {}} border={false} />
        </View>

        {/* Çıkış Yap Butonu */}
        <StyledTouchableOpacity 
            className="mx-6 mt-8 p-4 bg-red-50 rounded-2xl flex-row items-center justify-center border border-red-100"
            onPress={handleLogout}
        >
            <Ionicons name="log-out-outline" size={24} color="#ef4444" />
            <StyledText className="ml-2 text-red-600 font-bold text-lg">Çıkış Yap</StyledText>
        </StyledTouchableOpacity>
        
        <StyledText className="text-center text-gray-400 mt-6 text-xs">Versiyon 1.0.0</StyledText>

      </ScrollView>
    </SafeAreaView>
  );
}

// Menü Elemanı Bileşeni
const MenuItem = ({ icon, title, onPress, border = true }: any) => (
    <StyledTouchableOpacity 
        className={`flex-row items-center p-4 active:bg-gray-50 ${border ? 'border-b border-gray-100' : ''}`}
        onPress={onPress}
    >
        <Ionicons name={icon} size={24} color="#4b5563" />
        <StyledText className="flex-1 ml-4 text-gray-700 font-medium text-base">{title}</StyledText>
        <Ionicons name="chevron-forward" size={20} color="#9ca3af" />
    </StyledTouchableOpacity>
);