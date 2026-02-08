import { styled } from 'nativewind';
import { Text, TouchableOpacity } from 'react-native';

const StyledButton = styled(TouchableOpacity);
const StyledText = styled(Text);

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary';
  className?: string;
}

export default function Button({ title, onPress, variant = 'primary', className }: ButtonProps) {
  const isPrimary = variant === 'primary';
  // Modern gradient hissi veren canlı turuncu veya yumuşak beyaz
  const bgClass = isPrimary ? 'bg-orange-600' : 'bg-gray-100';
  const textClass = isPrimary ? 'text-white' : 'text-gray-900';

  return (
    <StyledButton
      onPress={onPress}
      // Modern Stil: Yuvarlak köşeler, hafif gölge (shadow-sm), kenarlık yok
      className={`${bgClass} rounded-2xl px-6 py-4 shadow-sm active:opacity-90 ${className}`}
    >
      <StyledText className={`${textClass} text-center font-bold text-lg`}>
        {title}
      </StyledText>
    </StyledButton>
  );
}