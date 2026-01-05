// components/AnalyticsCard.tsx
import { ReactNode } from "react";
import { Text, View } from "react-native";

interface AnalyticsCardProps {
  icon: ReactNode;
  cornerIcon?: ReactNode;
  title: string;
  value: string | number;
  trend?: string;
  trendColor?: string;
  progress?: number; // 0 - 100
}

export default function AnalyticsCard({
  icon,
  cornerIcon,
  title,
  value,
  trend,
  trendColor = "#22C55E",
  progress,
}: AnalyticsCardProps) {
  return (
    <View className="w-40 h-44 p-5 rounded-3xl bg-white dark:bg-[#0B1220] shadow-sm border border-slate-200 dark:border-white/5 relative overflow-hidden">

      {/* Floating Corner Icon */}
      {cornerIcon && (
        <View className="absolute top-0 right-0 p-4 opacity-10">
          {cornerIcon}
        </View>
      )}

      {/* Top Icon */}
      <View className="flex-row items-center gap-2">
        {icon}
      </View>

      {/* Content */}
      <View className="mt-auto">
        <Text className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-1">
          {title}
        </Text>

        <View className="flex-row items-end gap-2">
          <Text className="text-3xl font-bold text-slate-900 dark:text-white">
            {value}
          </Text>

          {trend && (
            <Text className="text-xs font-bold mb-1.5" style={{ color: trendColor }}>
              {trend}
            </Text>
          )}
        </View>

        {/* Progress Bar */}
        {progress !== undefined && (
          <>
            <View className="w-full bg-slate-100 dark:bg-white/10 rounded-full h-1.5 mt-2">
              <View
                className="h-1.5 rounded-full bg-yellow-400"
                style={{ width: `${progress}%` }}
              />
            </View>
            <Text className="text-[10px] text-slate-400 mt-1 text-right">
              {progress}% Reached
            </Text>
          </>
        )}
      </View>
    </View>
  );
}
