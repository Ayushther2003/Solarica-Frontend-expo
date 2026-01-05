import { ChevronDown } from "lucide-react-native";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";

export default function DropdownField({ label, value }: any) {
  return (
    <View className="flex-1">
      <Text className="text-base font-semibold text-gray-900 mb-2">{label}</Text>

      <TouchableOpacity className="flex-row items-center justify-between bg-white rounded-xl px-4 py-3.5 border border-gray-200">
        <Text className={`text-base ${value ? "text-gray-900" : "text-gray-400"}`}>
          {value || "Select..."}
        </Text>
        <ChevronDown size={20} color="#9CA3AF" />
      </TouchableOpacity>
    </View>
  );
}
