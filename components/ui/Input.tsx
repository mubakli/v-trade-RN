import { styled } from 'nativewind';
import { useState } from 'react';
import { Text, TextInput, TextInputProps, View } from 'react-native';

const StyledInput = styled(TextInput);
const StyledLabel = styled(Text);

interface InputProps extends TextInputProps {
  label?: string;
  className?: string;
}

export default function Input({ label, className, ...props }: InputProps) {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <View className="mb-5 w-full">
      {label && <StyledLabel className="mb-2 font-semibold text-sm text-gray-600 ml-1">{label}</StyledLabel>}
      <StyledInput
        {...props}
        // Modern Stil: Gri-100 arka plan, odaklanınca beyaz ve turuncu kenarlık
        className={`bg-gray-50 border border-gray-200 rounded-xl px-4 py-4 text-base text-gray-900 ${isFocused ? 'bg-white border-orange-500' : ''} ${className}`}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        placeholderTextColor="#9ca3af"
      />
    </View>
  );
}