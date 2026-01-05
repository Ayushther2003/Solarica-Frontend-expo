import { Ionicons } from "@expo/vector-icons";
import React from "react";
import {
    Text,
    TextInput,
    TextInputProps,
    View,
} from "react-native";

interface InputProps extends Omit<TextInputProps, "value" | "onChangeText"> {
  label: string;
  placeholder: string;
  value: string;
  icon: keyof typeof Ionicons.glyphMap;
  focused: boolean;
  onChangeText: (text: string) => void;
  onFocus?: TextInputProps["onFocus"];
  onBlur?: TextInputProps["onBlur"];

  /** Custom props */
  inputHeight?: number;
  bgColor?: string;
}

export default function Input({
  label,
  placeholder,
  value,
  onChangeText,
  onFocus,
  onBlur,
  focused,
  icon,
  inputHeight = 56,        // default bigger height
  bgColor = "#F3F4F6",      // soft gray background
  ...rest
}: InputProps) {
  return (
    <>
      <Text className="text-text-main font-semibold mb-2">{label}</Text>

      <View
        style={{
          height: inputHeight,
          backgroundColor: bgColor,
        }}
        className={`flex-row items-center rounded-xl px-3 mb-5 border ${
          focused ? "border-primary" : "border-slate-300"
        }`}
      >
        <Ionicons name={icon} size={20} color="#94A3B8" />

        <TextInput
          value={value}
          onChangeText={onChangeText}
          onFocus={onFocus}
          onBlur={onBlur}
          placeholder={placeholder}
          placeholderTextColor="#94A3B8"
          className="flex-1 ml-2 text-slate-700 text-base p-0"
          autoCapitalize="none"
          {...rest}
        />
      </View>
    </>
  );
}
