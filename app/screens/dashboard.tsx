import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import { router } from "expo-router";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import FloatingButton from "../components/Buttons/FloatingButton";
import AcceptedRejectedCards from "../components/cards/AcceptedRejectedCards";
import AnalyticsCard from "../components/cards/AnalyticsCard";
import QuotationBarGraph from "../components/charts/BarGraph";
import ConversionRateCard from "../components/charts/ConversionRate";
import { DailySalesChart } from "../components/charts/DailySalesChart";
import { useAppSelector } from "../store/hooks";

export default function Dashboard() {
const { user } = useAppSelector((state) => state.auth);
  // Mock data
  {
    /*const dailySalesData = [
    { day: "Mon", value: 45 },
    { day: "Tue", value: 52 },
    { day: "Wed", value: 48 },
    { day: "Thu", value: 65 },
    { day: "Fri", value: 58 },
    { day: "Sat", value: 70 },
    { day: "Sun", value: 75 },
  ];

  const maxValue = Math.max(...dailySalesData.map((d) => d.value));*/
  }
  return (
    <View className="flex-1 bg-white dark:bg-black">
      {/* Header */}
      <View className="flex-row justify-between items-center px-6 py-4">
        <View className="flex-row items-center">
          <View className="w-12 h-12 rounded-full bg-orange-100 items-center justify-center mr-3 border border-green-400">
            <Ionicons name="person" size={22} color="#334155" />
          </View>
          <View>
            <Text className="text-gray-400 text-sm">Welcome back,</Text>
            <Text className="text-lg font-bold text-slate-900">
              {user?.name||"User"}
            </Text>
          </View>
        </View>

        <TouchableOpacity className="relative">
          <Ionicons name="notifications-outline" size={24} color="#0f172a" />
          <View className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
        </TouchableOpacity>
      </View>

      {/* MAIN CONTENT */}
      <ScrollView
        className="flex-1 bg-slate-50"
        contentContainerStyle={{ paddingBottom: 120 }}
      >
        {/* Overview */}
        <View className="flex-row justify-between items-end mb-6 px-6">
          <View>
            <Text className="text-3xl font-bold text-slate-900">Overview</Text>
            <Text className="text-gray-400">Oct 24, 2023</Text>
          </View>

          <View className="flex-row items-center bg-green-50 px-3 py-1.5 rounded-full">
            <Ionicons name="calendar-outline" size={14} color="#10b981" />
            <Text className="text-green-600 text-xs font-semibold ml-1">
              This Month
            </Text>
          </View>
        </View>

        {/* Top Cards */}
        <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{paddingHorizontal: 16, // left + right margin
    paddingBottom: 16,     // bottom margin
    gap: 16 }}
    >
      {/* Card 1 — Today Sales */}
      <AnalyticsCard
        icon={
          <View className="p-2 bg-green-500/20 rounded-full">
            <MaterialIcons name="payments" size={20} color="#22C55E" />
          </View>
        }
        cornerIcon={<MaterialIcons name="bolt" size={48} color="#22C55E" />}
        title="Today's Sales"
        value="12"
        trend="20%"
        trendColor="#22C55E"
      />

      {/* Card 2 — Monthly Target */}
      <AnalyticsCard
        icon={
          <View className="p-2 bg-yellow-400/20 rounded-full">
            <MaterialIcons name="ads-click" size={20} color="#FACC15" />
          </View>
        }
        cornerIcon={<MaterialIcons name="track-changes" size={48} color="#FACC15" />}
        title="Monthly Target"
        value="₹120k"
        progress={75}
      />

      {/* Card 3 — Quotes Sent */}
      <AnalyticsCard
        icon={
          <View className="p-2 bg-blue-500/20 rounded-full">
            <MaterialIcons name="send" size={20} color="#3B82F6" />
          </View>
        }
        title="Quotes Sent"
        value="45"
        trend="+12%"
        trendColor="#3B82F6"
      />
    </ScrollView>

        {/* Accepted / Rejected */}
        <AcceptedRejectedCards />

        {/* ANALYTICS */}
        {/* Analytics Section */}
        <View className="px-4 pb-5">
          <Text className="text-xl font-bold text-gray-900 mb-3">
            Analytics
          </Text>

          {/* Daily Sales Trends */}
          <DailySalesChart/>

          {/*Bar Graph */}
          <QuotationBarGraph />

          {/* Conversion Rate */}
          <ConversionRateCard
  accepted={28}
  rejected={17}
  percentage={62}
/>

        </View>
      </ScrollView>

      {/* Floating Action Button */}
      <FloatingButton onPress={() => router.push("./newLeads")} />
    </View>
  );
}
