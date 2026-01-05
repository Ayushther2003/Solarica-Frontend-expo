import React from "react";
import { Text, TextInput, View } from "react-native";

export default function AddressFormCard({
  title,
  icon,
  rightContent,
  fields,
}: {
  title: string;
  icon?: React.ReactNode;
  rightContent?: React.ReactNode;
  fields: {
    label: string;
    placeholder?: string;
    multiline?: boolean;
    half?: boolean; // for 2-column layout
  }[];
}) {
  return (
    <View className="bg-white rounded-2xl border border-gray-200 p-4 mt-4 shadow-sm">
      
      {/* Header */}
      <View className="flex-row justify-between items-center mb-4">
        <View className="flex-row items-center gap-2">
          <View className="bg-indigo-50 p-2 rounded-xl">{icon}</View>
          <Text className="text-black font-semibold text-base">
            {title}
          </Text>
        </View>

        {rightContent}
      </View>

      {/* Fields Renderer */}
      <View className="flex-row flex-wrap justify-between">
  {fields.map((field, index) => (
    <View
      key={index}
      className={`${field.half ? "w-[48%]" : "w-full"} mb-3`}
    >
      <Text className="text-gray-500 text-xs font-semibold mb-1">
        {field.label}
      </Text>

      <TextInput
        placeholder={field.placeholder}
        placeholderTextColor="#9CA3AF"
        multiline={field.multiline}
        className="border border-gray-300 rounded-xl px-3 py-2 text-sm text-black bg-white"
      />
    </View>
  ))}
</View>
    </View>
  );
}
