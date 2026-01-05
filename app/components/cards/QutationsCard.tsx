import { MaterialIcons } from "@expo/vector-icons";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";

interface Props {
  companyName: string;
  quotationId: string;
  status: "Accepted" | "Pending" | "Rejected";
  clientName: string;
  date: string;
  system: string;
  amount: string;
  createdBy: string;
  createdByInitials: string;
  onMorePress?: () => void;
}

const statusColors: any = {
  Accepted: "text-green-600 bg-green-100",
  Pending: "text-yellow-600 bg-yellow-100",
  Rejected: "text-red-600 bg-red-100",
};

const QuotationCard: React.FC<Props> = ({
  companyName,
  quotationId,
  status,
  clientName,
  date,
  system,
  amount,
  createdBy,
  createdByInitials,
  onMorePress,
}) => {
  return (
    <View className="bg-white dark:bg-gray-800 rounded-xl p-4 border border-gray-100 dark:border-gray-700 my-4">
      {/* Top Section */}
      <View className="flex-row justify-between items-start mb-3">
        <View>
          <Text className="text-sm font-semibold text-gray-900 dark:text-gray-50">
            {companyName}
          </Text>
          <Text className="text-xs text-gray-500 dark:text-gray-400 mt-1">
            ID: {quotationId}
          </Text>
        </View>

        <View
          className={`px-3 py-1 rounded-full ${statusColors[status]}`}
        >
          <Text className="text-[10px] font-semibold">{status}</Text>
        </View>
      </View>

      {/* Details */}
      <View className="flex-row justify-between flex-wrap mb-3">
        <View className="w-1/2 mb-3">
          <Text className="text-[10px] text-gray-400 uppercase">Client</Text>
          <Text className="text-sm font-medium text-gray-900 dark:text-gray-50">
            {clientName}
          </Text>
        </View>

        <View className="w-1/2 mb-3">
          <Text className="text-[10px] text-gray-400 uppercase">Date</Text>
          <Text className="text-sm font-medium text-gray-900 dark:text-gray-50">
            {date}
          </Text>
        </View>

        <View className="w-1/2">
          <Text className="text-[10px] text-gray-400 uppercase">System</Text>
          <Text className="text-sm font-medium text-gray-900 dark:text-gray-50">
            {system}
          </Text>
        </View>

        <View className="w-1/2">
          <Text className="text-[10px] text-gray-400 uppercase">
            Net Amount
          </Text>
          <Text className="text-sm font-bold text-gray-900 dark:text-gray-50">
            {amount}
          </Text>
        </View>
      </View>

      {/* Footer */}
      <View className="flex-row justify-between items-center border-t border-gray-200 dark:border-gray-700 pt-3">
        <View className="flex-row items-center gap-2">
          <View className="h-6 w-6 rounded-full bg-gray-200 dark:bg-gray-600 items-center justify-center">
            <Text className="text-xs font-medium text-gray-700 dark:text-gray-200">
              {createdByInitials}
            </Text>
          </View>
          <Text className="text-xs text-gray-500 dark:text-gray-400">
            Created by {createdBy}
          </Text>
        </View>

        <TouchableOpacity onPress={onMorePress}>
          <MaterialIcons name="more-vert" size={22} color="#2563EB" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default QuotationCard;
