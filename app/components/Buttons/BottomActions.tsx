import { ArrowRight } from "lucide-react-native";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";

export default function BottomActions({ onSave, onPress, label }: any) {
  return (
    <View className="absolute bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-4 py-4 mb-12">
      <View className="flex-row gap-3">
        <TouchableOpacity
          onPress={onSave}
          className="flex-1 bg-white border border-gray-200 rounded-xl py-4 items-center justify-center"
        >
          <Text className="text-base font-semibold text-gray-900">Save Draft</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={onPress}
          className="flex-1 bg-primary rounded-xl py-4 items-center justify-center flex-row gap-2"
        >
          <Text className="text-base font-semibold text-text-main">{label}</Text>
          <ArrowRight size={20} color="black" />
        </TouchableOpacity>
      </View>
    </View>
  );
}
