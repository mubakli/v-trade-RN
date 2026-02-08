import { executeTrade, getCryptos } from '@/api/trade';
import { getPortfolio, getWallet } from '@/api/wallet'; // Yeni importlar
import Button from '@/components/ui/Button';
import { Ionicons } from '@expo/vector-icons';
import { styled } from 'nativewind';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, FlatList, Modal, SafeAreaView, Text, TextInput, TouchableOpacity, View } from 'react-native';

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledTouchableOpacity = styled(TouchableOpacity);
const StyledTextInput = styled(TextInput);

export default function TradeScreen() {
  const [cryptos, setCryptos] = useState([]);
  const [filteredCryptos, setFilteredCryptos] = useState([]);
  const [selectedCrypto, setSelectedCrypto] = useState(null);
  const [loading, setLoading] = useState(true);
  
  // Bakiye Bilgileri
  const [walletBalance, setWalletBalance] = useState(0); // USD Bakiyesi
  const [cryptoBalance, setCryptoBalance] = useState(0); // Seçili Coin Bakiyesi
  
  const [tradeType, setTradeType] = useState('buy');
  const [amount, setAmount] = useState(''); // Kullanıcının girdiği değer
  const [inputType, setInputType] = useState('fiat'); // 'fiat' (USD) veya 'crypto' (Adet)
  const [tradeLoading, setTradeLoading] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Verileri Yükle
  useEffect(() => {
    loadData();
  }, []);

  // Seçili Kripto değiştiğinde bakiyesini güncelle
  useEffect(() => {
    if (selectedCrypto) {
      loadBalances();
    }
  }, [selectedCrypto]);

  const loadData = async () => {
    try {
      setLoading(true);
      await loadCryptos();
      await loadBalances();
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const loadCryptos = async () => {
    const data = await getCryptos();
    setCryptos(data.cryptos);
    setFilteredCryptos(data.cryptos);
    if (!selectedCrypto && data.cryptos.length > 0) {
      setSelectedCrypto(data.cryptos[0]);
    }
  };

  const loadBalances = async () => {
    try {
      // 1. Cüzdan (USD) Bakiyesini Çek
      const walletData = await getWallet();
      setWalletBalance(parseFloat(walletData.wallet.balance));

      // 2. Portföyden Seçili Coinin Miktarını Bul
      const portfolioData = await getPortfolio();
      const holding = portfolioData.holdings.find(h => h.cryptoId === selectedCrypto?.id);
      setCryptoBalance(holding ? parseFloat(holding.amount) : 0);
    } catch (error) {
      console.log('Bakiye çekilemedi, varsayılan 0');
    }
  };

  const handleExecuteTrade = async () => {
    if (!amount || parseFloat(amount) <= 0 || !selectedCrypto) {
      Alert.alert('Hata', 'Geçerli bir miktar giriniz.');
      return;
    }

    setTradeLoading(true);
    try {
      // Girilen miktarı her zaman 'Adet' (amount) cinsine çevirmemiz lazım API için
      // Eğer kullanıcı USD girdiyse: Dolar / Fiyat = Adet
      // Eğer kullanıcı Adet girdiyse: Direk kendisi
      const tradeAmount = inputType === 'fiat' 
        ? parseFloat(amount) / selectedCrypto.current_price 
        : parseFloat(amount);

      await executeTrade(
        selectedCrypto.id,
        tradeType,
        tradeAmount,
        selectedCrypto.current_price
      );
      
      Alert.alert('Başarılı', 'İşlem gerçekleşti!');
      setAmount('');
      loadBalances(); // İşlem sonrası bakiyeleri güncelle
    } catch (error: any) {
      Alert.alert('İşlem Başarısız', error.message);
    } finally {
      setTradeLoading(false);
    }
  };

  // Hesaplanan diğer değeri göster (Örn: Dolar girdiyse altında kaç BTC edeceğini)
  const getEstimatedValue = () => {
    if (!amount || !selectedCrypto) return '0.00';
    const val = parseFloat(amount);
    if (isNaN(val)) return '0.00';

    if (inputType === 'fiat') {
      // Dolar girildi -> Kaç Adet eder?
      return (val / selectedCrypto.current_price).toFixed(8) + ' ' + selectedCrypto.symbol.toUpperCase();
    } else {
      // Adet girildi -> Kaç Dolar eder?
      return '$' + (val * selectedCrypto.current_price).toFixed(2);
    }
  };

  const handleCryptoSelect = (item) => {
    setSelectedCrypto(item);
    setModalVisible(false);
    setSearchQuery('');
  };

  if (loading) {
    return <SafeAreaView className="flex-1 justify-center items-center"><ActivityIndicator size="large" color="#ea580c" /></SafeAreaView>;
  }

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <View className="p-6 flex-1">
        <StyledText className="text-3xl font-bold text-gray-900 mb-6">Al-Sat</StyledText>

        {/* Seçili Kripto Başlığı */}
        {selectedCrypto && (
          <StyledTouchableOpacity 
            className="flex-row items-center justify-between bg-white p-4 rounded-2xl shadow-sm border border-gray-200 mb-6"
            onPress={() => setModalVisible(true)}
          >
            <View>
                <StyledText className="text-gray-500 text-xs font-bold uppercase tracking-widest mb-1">Seçili Varlık</StyledText>
                <View className="flex-row items-center">
                    <StyledText className="text-2xl font-black text-gray-900 mr-2">{selectedCrypto.name}</StyledText>
                    <Ionicons name="chevron-down" size={20} color="gray" />
                </View>
            </View>
            <View className="items-end">
                 <StyledText className="text-xl font-bold text-orange-600">${selectedCrypto.current_price}</StyledText>
                 <StyledText className={`text-xs font-bold ${selectedCrypto.price_change_percentage_24h >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {selectedCrypto.price_change_percentage_24h > 0 ? '+' : ''}{selectedCrypto.price_change_percentage_24h}%
                 </StyledText>
            </View>
          </StyledTouchableOpacity>
        )}

        {selectedCrypto && (
            <StyledView className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex-1">
                {/* Al / Sat Sekmeleri */}
                <View className="flex-row bg-gray-100 p-1 rounded-xl mb-6">
                    <StyledTouchableOpacity 
                        className={`flex-1 py-3 rounded-lg ${tradeType === 'buy' ? 'bg-white shadow-sm' : ''}`}
                        onPress={() => setTradeType('buy')}
                    >
                        <StyledText className={`text-center font-bold ${tradeType === 'buy' ? 'text-green-600' : 'text-gray-500'}`}>AL</StyledText>
                    </StyledTouchableOpacity>
                    <StyledTouchableOpacity 
                        className={`flex-1 py-3 rounded-lg ${tradeType === 'sell' ? 'bg-white shadow-sm' : ''}`}
                        onPress={() => setTradeType('sell')}
                    >
                        <StyledText className={`text-center font-bold ${tradeType === 'sell' ? 'text-red-600' : 'text-gray-500'}`}>SAT</StyledText>
                    </StyledTouchableOpacity>
                </View>

                {/* Kullanılabilir Bakiye Bilgisi */}
                <View className="flex-row justify-between mb-4 px-2">
                    <StyledText className="text-gray-500 font-medium">Kullanılabilir Bakiye:</StyledText>
                    <StyledText className="font-bold text-gray-900">
                        {tradeType === 'buy' 
                            ? `$${walletBalance.toFixed(2)}` 
                            : `${cryptoBalance.toFixed(8)} ${selectedCrypto.symbol.toUpperCase()}`
                        }
                    </StyledText>
                </View>

                {/* Miktar Girişi */}
                <View className="mb-2 bg-gray-50 rounded-2xl border border-gray-200 p-4">
                    <View className="flex-row justify-between items-center mb-2">
                         <StyledText className="text-gray-400 font-bold text-xs uppercase">
                            {inputType === 'fiat' ? 'Tutar (USD)' : `Miktar (${selectedCrypto.symbol.toUpperCase()})`}
                         </StyledText>
                         
                         {/* Değiştirme Butonu */}
                         <TouchableOpacity onPress={() => setInputType(inputType === 'fiat' ? 'crypto' : 'fiat')}>
                            <Ionicons name="swap-vertical" size={20} color="#ea580c" />
                         </TouchableOpacity>
                    </View>
                    
                    <View className="flex-row items-center justify-center">
                        {inputType === 'fiat' && <StyledText className="text-3xl font-bold text-gray-900 mr-1">$</StyledText>}
                        <StyledTextInput 
                            className="text-4xl font-bold text-gray-900 min-w-[100px] text-center"
                            placeholder="0.00"
                            keyboardType="numeric"
                            value={amount}
                            onChangeText={setAmount}
                        />
                    </View>
                    
                    <StyledText className="text-center text-gray-400 mt-2 font-medium">
                        ≈ {getEstimatedValue()}
                    </StyledText>
                </View>
                
                {/* Yüzde Butonları (Opsiyonel - Şimdilik %100 ekleyelim) */}
                <View className="flex-row justify-end mb-8 space-x-2">
                    <TouchableOpacity 
                        className="bg-gray-100 px-3 py-1 rounded-lg"
                        onPress={() => {
                            if (tradeType === 'buy') setAmount(walletBalance.toString());
                            else setAmount(cryptoBalance.toString());
                            setInputType(tradeType === 'buy' ? 'fiat' : 'crypto');
                        }}
                    >
                        <StyledText className="text-xs font-bold text-gray-600">MAX</StyledText>
                    </TouchableOpacity>
                </View>

                {/* İşlem Butonu */}
                <View className="mt-auto">
                    {tradeLoading ? (
                        <ActivityIndicator size="large" color="#ea580c" />
                    ) : (
                        <Button 
                            title={`${selectedCrypto.symbol.toUpperCase()} ${tradeType === 'buy' ? 'AL' : 'SAT'}`} 
                            onPress={handleExecuteTrade}
                            variant={tradeType === 'buy' ? 'primary' : 'secondary'}
                            className={tradeType === 'buy' ? 'bg-green-600' : 'bg-red-600 border-0'}
                        />
                    )}
                </View>
            </StyledView>
        )}

        {/* Modal Kodu Aynen Kalıyor... */}
        <Modal
            animationType="slide"
            transparent={true}
            visible={modalVisible}
            onRequestClose={() => setModalVisible(false)}
        >
             <SafeAreaView className="flex-1 bg-white">
                <View className="p-4 border-b border-gray-100 flex-row items-center justify-between">
                    <StyledText className="text-lg font-bold">Kripto Varlık Seç</StyledText>
                    <TouchableOpacity onPress={() => setModalVisible(false)}>
                        <Ionicons name="close" size={24} color="black" />
                    </TouchableOpacity>
                </View>
                
                <View className="p-4">
                    <StyledTextInput 
                        className="bg-gray-50 border border-gray-200 rounded-xl p-3 text-base text-gray-900"
                        placeholder="Arama yap..."
                        value={searchQuery}
                        onChangeText={setSearchQuery}
                        autoFocus
                    />
                </View>

                <FlatList
                    data={filteredCryptos}
                    keyExtractor={(item) => item.id}
                    renderItem={({ item }) => (
                        <TouchableOpacity 
                            className="flex-row justify-between items-center p-4 border-b border-gray-50 active:bg-gray-50"
                            onPress={() => handleCryptoSelect(item)}
                        >
                            <View>
                                <StyledText className="font-bold text-gray-900 text-lg">{item.name}</StyledText>
                                <StyledText className="text-gray-500 text-sm">{item.symbol.toUpperCase()}</StyledText>
                            </View>
                            <View className="items-end">
                                <StyledText className="font-bold text-gray-900">${item.current_price}</StyledText>
                                <StyledText className={`text-xs ${item.price_change_percentage_24h >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                                    {item.price_change_percentage_24h > 0 ? '+' : ''}{item.price_change_percentage_24h}%
                                </StyledText>
                            </View>
                        </TouchableOpacity>
                    )}
                />
            </SafeAreaView>
        </Modal>

      </View>
    </SafeAreaView>
  );
}