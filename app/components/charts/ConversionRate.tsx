import { Text, View } from "react-native";
import Svg, { Circle } from "react-native-svg";

interface Props {
  accepted: number;
  rejected: number;
  percentage: number;
  duration?: string;
}

export default function ConversionRateCard({
  accepted,
  rejected,
  percentage,
  duration = "Last 30 Days",
}: Props) {
  const total = accepted + rejected;

  const radius = 55;
  const strokeWidth = 15;
  const circumference = 2 * Math.PI * radius;

  const acceptedStroke = (accepted / total) * circumference;
  const rejectedStroke = (rejected / total) * circumference;

  return (
    <View className="bg-white dark:bg-[#0f172a] rounded-2xl p-5 border border-gray-200 dark:border-white/10 mb-4">
      {/* Header */}
      <View className="flex-row justify-between items-center mb-4">
        <Text className="text-slate-500 dark:text-slate-400 text-sm font-semibold">
          Conversion Rate
        </Text>

        <Text className="text-xs font-bold bg-slate-100 dark:bg-white/10 px-2 py-1 rounded">
          {duration}
        </Text>
      </View>

      {/* Circle + Stats Row */}
      <View className="flex-row gap-6 items-center">
        {/* Progress Circle */}
        <View className="h-32 w-32 items-center justify-center relative">
          <Svg
            height="140"
            width="140"
            style={{ transform: [{ rotate: "-90deg" }] }}
          >
            {/* Background */}
            <Circle
              cx="70"
              cy="70"
              r={radius}
              stroke="#e5e7eb"
              strokeWidth={strokeWidth}
              fill="transparent"
            />

            {/* Rejected */}
            <Circle
              cx="70"
              cy="70"
              r={radius}
              stroke="#ef4444"
              strokeWidth={strokeWidth}
              fill="transparent"
              strokeDasharray={`${rejectedStroke}, ${circumference}`}
              strokeLinecap="round"
            />

            {/* Accepted */}
            <Circle
              cx="70"
              cy="70"
              r={radius}
              stroke="#38e07b"
              strokeWidth={strokeWidth}
              fill="transparent"
              strokeDasharray={`${acceptedStroke}, ${circumference}`}
              strokeLinecap="round"
            />
          </Svg>

          {/* Center Text */}
          <View className="absolute inset-0 items-center justify-center">
            <Text className="text-xl font-bold">{percentage}%</Text>
            <Text className="text-[10px] text-slate-400 uppercase tracking-widest">
              Rate
            </Text>
          </View>
        </View>

        {/* Right Side Stats */}
        <View className="flex-1 gap-3">
          {/* Accepted */}
          <View className="flex-row justify-between items-center">
            <View className="flex-row items-center gap-2">
              <View className="w-3 h-3 rounded-full bg-primary" />
              <Text className="text-sm text-slate-700 dark:text-slate-300">
                Accepted
              </Text>
            </View>
            <Text className="text-sm font-bold">{accepted}</Text>
          </View>

          {/* Rejected */}
          <View className="flex-row justify-between items-center">
            <View className="flex-row items-center gap-2">
              <View className="w-3 h-3 rounded-full bg-red-500" />
              <Text className="text-sm text-slate-700 dark:text-slate-300">
                Rejected
              </Text>
            </View>
            <Text className="text-sm font-bold">{rejected}</Text>
          </View>

          <View className="w-full h-[1px] bg-slate-200 dark:bg-white/10" />

          {/* Total */}
          <View className="flex-row justify-between items-center">
            <Text className="text-xs text-slate-400">Total Quotes</Text>
            <Text className="text-sm font-bold">{total}</Text>
          </View>
        </View>
      </View>
    </View>
  );
}
