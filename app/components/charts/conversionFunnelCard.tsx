import React from "react";
import { Text, View } from "react-native";
import { PieChart } from "react-native-svg-charts";

interface Props {
  accepted: number;
  pending: number;
  rejected: number;
}

const ConversionFunnelCard: React.FC<Props> = ({
  accepted,
  pending,
  rejected,
}) => {
  const total = accepted + pending + rejected;

  const data = [
    {
      key: 1,
      value: accepted,
      svg: { fill: "#10B981" }, // green
    },
    {
      key: 2,
      value: pending,
      svg: { fill: "#F59E0B" }, // yellow
    },
    {
      key: 3,
      value: rejected,
      svg: { fill: "#EF4444" }, // red
    },
  ];

  return (
    <View className="bg-white dark:bg-gray-800 rounded-3xl p-6 shadow mb-6">
      {/* Header */}
      <Text className="text-lg font-bold text-gray-900 dark:text-white">
        Conversion funnel
      </Text>
      <Text className="text-[10px] uppercase text-gray-400 font-bold mb-4">
        Lead Transformation Stats
      </Text>

      {/* Donut Chart */}
      <View className="items-center justify-center">
        <View className="relative">
          <PieChart
            style={{ height: 180, width: 180 }}
            data={data}
            innerRadius={65}
            outerRadius={85}
            padAngle={0.02}
          />

          {/* Center Content */}
          <View
            style={{
              position: "absolute",
              top: "38%",
              left: "20%",
              alignItems: "center",
            }}
          >
            <Text className="text-3xl font-bold text-gray-900 dark:text-white">
              {total}
            </Text>
            <Text className="text-[10px] text-gray-500 font-semibold">
              TOTAL QUOTES
            </Text>
          </View>
        </View>
      </View>

      {/* Status List */}
      <View className="mt-6">
        <View className="flex-row justify-between items-center mb-2">
          <View className="flex-row items-center gap-2">
            <View className="w-3 h-3 rounded-full bg-green-500" />
            <Text className="text-gray-700 dark:text-gray-300 font-semibold">
              Accepted
            </Text>
          </View>
          <Text className="font-bold text-gray-900 dark:text-white">
            {accepted}
          </Text>
        </View>

        <View className="flex-row justify-between items-center mb-2">
          <View className="flex-row items-center gap-2">
            <View className="w-3 h-3 rounded-full bg-yellow-500" />
            <Text className="text-gray-700 dark:text-gray-300 font-semibold">
              Pending
            </Text>
          </View>
          <Text className="font-bold text-gray-900 dark:text-white">
            {pending}
          </Text>
        </View>

        <View className="flex-row justify-between items-center">
          <View className="flex-row items-center gap-2">
            <View className="w-3 h-3 rounded-full bg-red-500" />
            <Text className="text-gray-700 dark:text-gray-300 font-semibold">
              Rejected
            </Text>
          </View>
          <Text className="font-bold text-gray-900 dark:text-white">
            {rejected}
          </Text>
        </View>
      </View>
    </View>
  );
};

export default ConversionFunnelCard;
