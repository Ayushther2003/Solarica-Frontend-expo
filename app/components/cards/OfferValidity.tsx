import { MaterialIcons } from "@expo/vector-icons";
import { useState } from "react";
import { Text, TextInput, TouchableOpacity, View } from "react-native";

export default function ValidityCard() {
  const [days, setDays] = useState(5);

  const quickOptions = [3, 5, 7, 15, 30];

  return (
    <View className="bg-white dark:bg-gray-800 rounded-3xl border border-gray-200 dark:border-gray-700 my-6 overflow-hidden shadow">
      
      {/* Header */}
      <View className="bg-green-50 dark:bg-blue-900/20 border-b border-gray-200 dark:border-gray-700 p-6 flex-row items-center justify-between">
        <View className="flex-row items-center space-x-3">
          <View className="w-10 h-10 rounded-full bg-white dark:bg-gray-900 shadow flex items-center justify-center">
            <MaterialIcons name="calendar-today" size={22} color="#38e07b" />
          </View>

          <View>
            <Text className="text-xs font-semibold text-gray-500 uppercase">
              Expires On
            </Text>
            <Text className="text-lg font-bold text-gray-900 dark:text-white">
              03 Jan 2026
            </Text>
          </View>
        </View>

        <View className="px-2.5 py-1 rounded-full bg-red-100 dark:bg-red-900/30">
          <Text className="text-xs font-semibold text-red-600 dark:text-red-300">
            Ends soon
          </Text>
        </View>
      </View>

      {/* Body */}
      <View className="p-6">
        <Text className="text-sm font-medium text-gray-500 text-center mb-6">
          Set Validity Period (Days)
        </Text>

        {/* Counter */}
        <View className="flex-row items-center justify-center space-x-6 mb-8">
          
          <TouchableOpacity
            onPress={() => setDays(prev => Math.max(1, prev - 1))}
            className="w-14 h-14 rounded-2xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 flex items-center justify-center shadow active:scale-95"
          >
            <MaterialIcons name="remove" size={26} color="#111" />
          </TouchableOpacity>

          <View className="w-24 items-center">
            <TextInput
              value={String(days)}
              keyboardType="numeric"
              onChangeText={(v) => setDays(Number(v) || 0)}
              className="text-5xl font-bold text-primary text-center"
            />
          </View>

          <TouchableOpacity
            onPress={() => setDays(prev => prev + 1)}
            className="w-14 h-14 rounded-2xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 flex items-center justify-center shadow active:scale-95"
          >
            <MaterialIcons name="add" size={26} color="#111" />
          </TouchableOpacity>
        </View>

        {/* Divider */}
        <View className="flex-row items-center mb-6">
          <View className="flex-1 border-t border-gray-300 dark:border-gray-700" />
          <Text className="mx-3 text-xs font-semibold text-gray-500 uppercase">
            Quick Select
          </Text>
          <View className="flex-1 border-t border-gray-300 dark:border-gray-700" />
        </View>

        {/* Quick Select Grid */}
        <View className="flex-row flex-wrap justify-between">
          {quickOptions.map(num => (
            <TouchableOpacity
              key={num}
              onPress={() => setDays(num)}
              className={`w-[30%] px-5 py-2.5 rounded-xl mb-3 border text-center ${
                days === num
                  ? "border-green-500 bg-green-100 text-primary"
                  : "border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800"
              }`}
            >
              <Text className={`text-sm font-medium ${
                days === num ? "text-primary" : "text-gray-800 dark:text-white"
              }`}>
                {num} Days
              </Text>
            </TouchableOpacity>
          ))}

          {/* Custom */}
          <TouchableOpacity className="w-[30%] flex-row items-center justify-center py-2.5 rounded-xl border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 mb-3">
            <Text className="text-sm font-medium mr-1 dark:text-white">
              Custom
            </Text>
            <MaterialIcons name="edit" size={16} color="#666" />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}
