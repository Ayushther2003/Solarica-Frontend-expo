import { MaterialIcons } from "@expo/vector-icons";
import React from "react";
import { Text, View } from "react-native";
import Svg, { Defs, LinearGradient, Path, Stop } from "react-native-svg";

interface Props {
  title?: string;
  subtitle?: string;
  growthText?: string;
  month?: string;
}

const RevenueTrajectoryCard: React.FC<Props> = ({
  title = "Revenue Trajectory",
  subtitle = "Growth Per Fiscal Period",
  growthText = "+14.2% MoM",
  month = "Mar",
}) => {
  return (
    <View className="bg-white dark:bg-gray-800 rounded-3xl p-6 shadow my-6">
      {/* Header */}
      <View className="flex-row justify-between items-center mb-3">
        <View>
          <Text className="text-lg font-bold text-gray-900 dark:text-white">
            {title}
          </Text>

          <Text className="text-[10px] uppercase text-gray-400 font-bold">
            {subtitle}
          </Text>
        </View>

        <View className="bg-green-100 dark:bg-green-900/20 px-2 py-1 rounded-lg flex-row items-center gap-1">
          <MaterialIcons name="trending-up" size={14} color="#10B981" />
          <Text className="text-[10px] text-green-500 font-bold">
            {growthText}
          </Text>
        </View>
      </View>

      {/* Chart */}
      <View className="h-40">
        <Svg width="100%" height="100%" viewBox="0 0 300 150">
          <Defs>
            <LinearGradient id="grad" x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0" stopColor="#2563EB" stopOpacity="0.2" />
              <Stop offset="1" stopColor="#2563EB" stopOpacity="0" />
            </LinearGradient>
          </Defs>

          {/* Filled Gradient Area */}
          <Path d="M0,150 L300,30 L300,150 Z" fill="url(#grad)" />

          {/* Line */}
          <Path
            d="M0,150 L300,30"
            stroke="#2563EB"
            strokeWidth={4}
            strokeLinecap="round"
            fill="none"
          />
        </Svg>
      </View>

      {/* Footer Month Text */}
      <Text className="text-right text-xs text-gray-400 font-bold mt-1">
        {month}
      </Text>
    </View>
  );
};

export default RevenueTrajectoryCard;
