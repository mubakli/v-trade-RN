import { getCryptos } from '@/api/trade';
import { getPortfolio, getWallet } from '@/api/wallet';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router, useFocusEffect } from 'expo-router';
import { styled } from 'nativewind';
import { useCallback, useState } from 'react';
import { Image, RefreshControl, SafeAreaView, ScrollView, Text, TouchableOpacity, View } from 'react-native';

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledTouchableOpacity = styled(TouchableOpacity);

export default function HomeScreen() {
  const [balance, setBalance] = useState('0.00');
  const [username, setUsername] = useState('Kullanıcı');
  const [topCryptos, setTopCryptos] = useState([]);
  const [holdings, setHoldings] = useState([]); 
  const [totalPortfolioValue, setTotalPortfolioValue] = useState(0);
  const [refreshing, setRefreshing] = useState(false);

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [])
  );

  const loadData = async () => {
    try {
      const userData = await AsyncStorage.getItem('userData');
      if (userData) setUsername(JSON.parse(userData).name);

      const [walletData, portfolioData, cryptoData] = await Promise.all([
        getWallet(),
        getPortfolio(),
        getCryptos()
      ]).catch(err => {
        console.log("API İstek Hatası:", err);
        return [null, null, null];
      });

      if (!walletData || !portfolioData || !cryptoData) return;

      // Bakiyeler
      setBalance(walletData.wallet?.balance || '0.00');
      setTotalPortfolioValue(portfolioData.totalValue || 0);
      
      // Piyasa
      setTopCryptos(cryptoData.cryptos?.slice(0, 5) || []);

      // Portföy (API'den gelen 'portfolio' dizisini kullanıyoruz)
      // log'a göre gelen veri: [{ symbol: 'BTC', amount: ..., currentValue: ... }, ...]
      setHoldings(portfolioData.portfolio || []);

    } catch (error) {
      console.log('Veri işleme hatası:', error);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadData();
    setRefreshing(false);
  };

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <ScrollView 
        contentContainerStyle={{ paddingBottom: 20 }}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      >
        {/* Üst Başlık */}
        <View className="px-6 py-4 flex-row justify-between items-center bg-white border-b border-gray-100">
          <View>
            <StyledText className="text-gray-500 text-sm font-medium">Hoş geldin,</StyledText>
            <StyledText className="text-xl font-bold text-gray-900">{username}</StyledText>
          </View>
          <StyledTouchableOpacity 
            className="bg-gray-100 p-2 rounded-full"
            onPress={() => router.push('/(tabs)/profile')}
          >
             <Ionicons name="person" size={24} color="#ea580c" />
          </StyledTouchableOpacity>
        </View>

        {/* Toplam Bakiye Kartı */}
        <View className="mx-6 mt-6 bg-gray-900 p-6 rounded-3xl shadow-lg shadow-orange-500/20">
            <View className="mb-4">
                <StyledText className="text-gray-400 text-sm font-medium mb-1">Toplam Portföy Değeri</StyledText>
                <StyledText className="text-4xl font-bold text-white mb-2">
                    ${(parseFloat(balance) + totalPortfolioValue).toFixed(2)}
                </StyledText>
                <StyledText className="text-gray-500 text-xs font-medium">
                    Nakit: ${parseFloat(balance).toFixed(2)}  •  Kripto: ${totalPortfolioValue.toFixed(2)}
                </StyledText>
            </View>
            
            <View className="flex-row justify-between mt-2">
                <ActionButton icon="add" label="Yatır" onPress={() => {}} />
                <ActionButton icon="arrow-down" label="Çek" onPress={() => {}} />
                <ActionButton icon="swap-horizontal" label="Al-Sat" onPress={() => router.push('/(tabs)/trade')} />
                <ActionButton icon="wallet" label="Cüzdan" onPress={() => router.push('/(tabs)/portfolio')} />
            </View>
        </View>

        {/* VARLIKLARIM */}
        <View className="px-6 mt-8">
            <StyledText className="text-lg font-bold text-gray-900 mb-4">Varlıklarım</StyledText>
            
            {holdings.length > 0 ? (
                holdings.map((asset: any) => (
                    <StyledTouchableOpacity 
                        key={asset.id} // API'den gelen id
                        className="flex-row items-center justify-between bg-white p-4 rounded-2xl mb-3 shadow-sm border border-gray-100"
                        onPress={() => router.push('/(tabs)/portfolio')}
                    >
                        <View className="flex-row items-center">
                            <Image 
                                source={{ uri: `https://assets.coincap.io/assets/icons/${asset.symbol.toLowerCase()}@2x.png` }}
                                className="w-10 h-10 rounded-full mr-3 bg-gray-100"
                                resizeMode="cover"
                            />
                            <View>
                                {/* API'den name gelmiyor, o yüzden symbol kullanıyoruz veya coinId'yi düzeltiyoruz */}
                                <StyledText className="font-bold text-gray-900 text-base uppercase">{asset.coinId || asset.symbol}</StyledText>
                                <StyledText className="text-gray-500 text-xs">
                                    {parseFloat(asset.amount).toFixed(4)} {asset.symbol?.toUpperCase()}
                                </StyledText>
                            </View>
                        </View>
                        <View className="items-end">
                            <StyledText className="font-bold text-gray-900">${parseFloat(asset.currentValue).toFixed(2)}</StyledText>
                            <StyledText className={`text-xs font-medium ${asset.profitLossPercentage >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                                {asset.profitLossPercentage > 0 ? '+' : ''}{parseFloat(asset.profitLossPercentage).toFixed(2)}%
                            </StyledText>
                        </View>
                    </StyledTouchableOpacity>
                ))
            ) : (
                <View className="bg-white p-6 rounded-2xl items-center border border-gray-100 border-dashed">
                    <StyledText className="text-gray-400 text-center mb-2">Henüz kripto varlığın yok.</StyledText>
                    <TouchableOpacity onPress={() => router.push('/(tabs)/trade')}>
                        <StyledText className="text-orange-600 font-bold">Hemen Al-Sat Yap</StyledText>
                    </TouchableOpacity>
                </View>
            )}
        </View>

        {/* Piyasa Özeti */}
        <View className="px-6 mt-8">
            <StyledText className="text-lg font-bold text-gray-900 mb-4">Piyasa</StyledText>
            {topCryptos.map((coin: any) => (
                <StyledTouchableOpacity 
                    key={coin.id}
                    className="flex-row items-center justify-between bg-white p-4 rounded-2xl mb-3 shadow-sm border border-gray-100"
                    onPress={() => router.push('/(tabs)/trade')}
                >
                    <View className="flex-row items-center">
                        <Image 
                            source={{ uri: `https://assets.coincap.io/assets/icons/${coin.symbol.toLowerCase()}@2x.png` }}
                            className="w-10 h-10 rounded-full mr-3 bg-gray-100"
                            resizeMode="cover"
                        />
                        <View>
                             <StyledText className="font-bold text-gray-900 text-base">{coin.name}</StyledText>
                             <StyledText className="text-gray-500 text-xs">{coin.symbol.toUpperCase()}</StyledText>
                        </View>
                    </View>
                    <View className="items-end">
                        <StyledText className="font-bold text-gray-900">${coin.current_price}</StyledText>
                         <StyledText className={`text-xs font-medium ${coin.price_change_percentage_24h >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                            {coin.price_change_percentage_24h > 0 ? '+' : ''}{coin.price_change_percentage_24h}%
                        </StyledText>
                    </View>
                </StyledTouchableOpacity>
            ))}
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const ActionButton = ({ icon, label, onPress }: any) => (
    <StyledTouchableOpacity className="items-center" onPress={onPress}>
        <View className="w-12 h-12 bg-gray-800 rounded-2xl items-center justify-center mb-2">
            <Ionicons name={icon} size={24} color="white" />
        </View>
        <StyledText className="text-gray-400 text-xs font-medium">{label}</StyledText>
    </StyledTouchableOpacity>
);