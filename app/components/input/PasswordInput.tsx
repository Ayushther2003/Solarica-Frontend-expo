import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Pressable, Text, TextInput, TextInputProps, View } from "react-native";

interface PasswordInputProps
  extends Omit<TextInputProps, "value" | "onChangeText" | "secureTextEntry"> {
  label: string;
  value: string;
  focused: boolean;
  showPassword: boolean;
  onChangeText: (text: string) => void;
  setShowPassword: (v: boolean) => void;
  onFocus?: TextInputProps["onFocus"];
  onBlur?: TextInputProps["onBlur"];
}

export default function PasswordInput({
  label,
  value,
  focused,
  showPassword,
  setShowPassword,
  onChangeText,
  onFocus,
  onBlur,
  ...rest
}: PasswordInputProps) {
  return (
    <>
      <View className="flex-row justify-between items-center mb-2 mt-4">
        <Text className="text-textDark font-semibold">{label}</Text>

        <Text
          className="text-primary font-semibold"
          onPress={() => console.log("Forgot Password pressed")}
        >
          Forgot Password?
        </Text>
      </View>

      <View
        className={`flex-row items-center bg-slate-50 border rounded-2xl px-4 py-4 ${
          focused ? "border-green-500" : "border-slate-300"
        }`}
      >
        <Ionicons name="lock-closed-outline" size={18} color="#94A3B8" />

        <TextInput
          secureTextEntry={!showPassword}
          value={value}
          onChangeText={onChangeText}
          onFocus={onFocus}
          onBlur={onBlur}
          placeholder="••••••••"
          placeholderTextColor="#94A3B8"
          className="flex-1 ml-2 text-slate-400 text-base p-0"
          {...rest}
        />

        <Pressable onPress={() => setShowPassword(!showPassword)}>
          <Ionicons
            name={showPassword ? "eye-outline" : "eye-off-outline"}
            size={18}
            color="#94A3B8"
          />
        </Pressable>
      </View>
    </>
  );
}
