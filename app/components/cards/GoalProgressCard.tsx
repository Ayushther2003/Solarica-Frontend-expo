import { Text, View } from "react-native";

interface GoalProgressProps {
  progress: number;
  revenue: string;
  target: string;
  success: string;
  converted: string | number;
}

const GoalProgressCard: React.FC<GoalProgressProps> = ({
  progress,
  revenue,
  target,
  success,
  converted,
}) => (
  <View className="mt-6 bg-white rounded-3xl p-5 shadow">
    <View className="items-center">
      <View className="w-36 h-36 rounded-full border-[10px] border-blue-400 items-center justify-center">
        <Text className="text-4xl font-bold text-gray-900">{progress}%</Text>
        <Text className="text-gray-500 text-xs mt-1">Goal Achieved</Text>
      </View>
    </View>

    <Text className="text-lg font-bold text-gray-900 mt-4">
      Quarterly Mission Insight
    </Text>
    <Text className="text-gray-500 mt-1">
      {"You've reached {progress}% of your quarterly revenue goal."}
    </Text>

    <View className="mt-5 flex-row flex-wrap gap-3">
      <View className="bg-gray-100 p-4 rounded-2xl w-[48%]">
        <Text className="text-gray-500 text-xs">REVENUE</Text>
        <Text className="text-xl font-bold">{revenue}</Text>
      </View>

      <View className="bg-gray-100 p-4 rounded-2xl w-[48%]">
        <Text className="text-gray-500 text-xs">TARGET</Text>
        <Text className="text-xl font-bold">{target}</Text>
      </View>

      <View className="bg-blue-50 p-4 rounded-2xl w-[48%]">
        <Text className="text-gray-500 text-xs">SUCCESS</Text>
        <Text className="text-xl font-bold">{success}</Text>
      </View>

      <View className="bg-green-50 p-4 rounded-2xl w-[48%]">
        <Text className="text-gray-500 text-xs">CONVERTED</Text>
        <Text className="text-xl font-bold">{converted}</Text>
      </View>
    </View>
  </View>
);

export default GoalProgressCard;
