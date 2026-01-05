import React from "react";
import { Text, View } from "react-native";

export default function SectionHeader({ title }: { title: string }) {
  return (
    <View className="flex-row items-center gap-2 mb-4">
      <View className="w-1 h-5 bg-primary rounded-full" />
      <Text className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
        {title}
      </Text>
    </View>
  );
}
