import React from "react";
import { Text, View } from "react-native";

const TaxBreakdownCard = () => {
  return (
    <View className="bg-white dark:bg-[#0B1220] rounded-2xl shadow border border-gray-100 dark:border-gray-700 overflow-hidden mb-10">

      {/* Header */}
      <View className="px-5 py-4 border-b border-gray-100 dark:border-gray-700 flex-row items-center gap-2">
        <View className="w-2 h-2 rounded-full bg-green-500" />
        <Text className="text-sm font-bold uppercase tracking-wider text-gray-500 dark:text-gray-300">
          Tax Breakdown (GST Logic)
        </Text>
      </View>

      {/* Body */}
      <View className="p-5">
        <View className="gap-y-6">

          {/* HSN */}
          <View className="flex-row justify-between items-center pb-4 border-b border-dashed border-gray-300 dark:border-gray-700">
            <Text className="text-sm font-medium text-gray-500 dark:text-gray-300">
              HSN/SAC
            </Text>
            <Text className="text-sm font-semibold text-gray-900 dark:text-gray-100">
              998413
            </Text>
          </View>

          {/* Taxable Value */}
          <View className="flex-row justify-between items-center pb-4 border-b border-dashed border-gray-300 dark:border-gray-700">
            <Text className="text-sm font-medium text-gray-500 dark:text-gray-300">
              Taxable Value
            </Text>
            <Text className="text-base font-bold text-gray-900 dark:text-gray-100">
              ₹0.00
            </Text>
          </View>

          {/* Item Total Tax */}
          <View className="flex-row justify-between items-center pt-2">
            <Text className="text-sm font-medium text-gray-500 dark:text-gray-300">
              Item Total Tax
            </Text>
            <Text className="text-sm font-bold text-gray-900 dark:text-gray-100">
              ₹0.00
            </Text>
          </View>
        </View>
      </View>

      {/* Footer */}
      <View className="bg-green-500/5 dark:bg-green-400/10 border-t border-green-200 dark:border-green-700 p-5 gap-y-3">
        <View className="flex-row justify-between items-end">
          <Text className="text-sm font-medium text-gray-600 dark:text-gray-300">
            Net Total
          </Text>
          <Text className="text-lg font-bold text-gray-900 dark:text-gray-100">
            ₹0.00
          </Text>
        </View>

        <View className="flex-row justify-between items-end">
          <Text className="text-sm font-bold text-green-600 dark:text-green-400">
            GST Total
          </Text>
          <Text className="text-lg font-bold text-green-600 dark:text-green-400">
            ₹0.00
          </Text>
        </View>

        <View className="my-2 border-t border-dashed border-green-300 dark:border-green-700" />

        <View className="flex-row justify-between items-center pt-1">
          <Text className="text-base font-bold text-gray-900 dark:text-gray-100">
            Grand Total
          </Text>
          <Text className="text-2xl font-bold text-green-600 dark:text-green-400">
            ₹0.00
          </Text>
        </View>
      </View>
    </View>
  );
};

export default TaxBreakdownCard;
