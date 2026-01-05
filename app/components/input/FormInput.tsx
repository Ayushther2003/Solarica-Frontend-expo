import React, { useState } from "react";
import { Text, TextInput, View } from "react-native";

export default function FormInput({
  label,
  icon,
  value,
  placeholder,
  onChangeText,
  keyboardType,
}: any) {
  const Icon = icon;
  const [focused, setFocused] = useState(false);

  return (
    <View className="mb-4">
      <Text className="text-base font-semibold text-gray-900 mb-2">{label}</Text>

      <View
        className={`flex-row items-center bg-white rounded-xl px-4 py-1 border 
        ${focused || value ? "border-primary" : "border-gray-200"}`}
      >
        <Icon size={20} color="#9CA3AF" />

        <TextInput
          className="flex-1 ml-3 text-base text-gray-900"
          placeholder={placeholder}
          placeholderTextColor="#9CA3AF"
          value={value}
          onChangeText={onChangeText}
          keyboardType={keyboardType}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
        />
      </View>
    </View>
  );
}
