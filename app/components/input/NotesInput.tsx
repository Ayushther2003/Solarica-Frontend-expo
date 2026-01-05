import React from "react";
import { Text, TextInput, View } from "react-native";

export default function NotesInput({ value, onChangeText }: any) {
  return (
    <View className="mb-4">
      <Text className="text-base font-semibold text-gray-900 mb-2">Notes</Text>

      <View className="bg-white rounded-xl px-4 py-3.5 border border-gray-200">
        <TextInput
          className="text-base text-gray-900 min-h-[100px]"
          placeholder="Add any additional information..."
          placeholderTextColor="#9CA3AF"
          value={value}
          onChangeText={onChangeText}
          multiline
          textAlignVertical="top"
        />
      </View>
    </View>
  );
}
