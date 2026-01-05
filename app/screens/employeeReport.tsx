import { Bell } from "lucide-react-native";
import React, { useState } from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import GoalProgressCard from "../components/cards/GoalProgressCard";
import MonthlyLedgerCard from "../components/cards/MonthlyLegderCard";
import RevenueTrajectoryCard from "../components/cards/RevenueTrajectoryCard";
import ConversionFunnelCard from "../components/charts/conversionFunnelCard";
import SearchBar from "../components/ui/SearchBar";

const PerformanceReport = () => {
    const [searchQuery, setSearchQuery] = useState("");
  return (
    <SafeAreaView edges={[]} className="flex-1 bg-gray-100 dark:bg-gray-900">
        {/* HEADER */}
      <View className="bg-white px-6 pt-4 pb-4 border-b border-gray-200">
        <View className="flex-row items-start justify-between  ">
          <View className="flex-1">
            <Text className="text-3xl font-bold text-gray-900">Performance Report</Text>
            <Text className="text-base text-gray-500 mt-1">
              Date
            </Text>
          </View>

          <View className="flex-row gap-3">
            <TouchableOpacity className="w-12 h-12 rounded-full bg-gray-100 items-center justify-center">
              <Bell size={20} color="#374151" />
            </TouchableOpacity>
          </View>
        </View>
        <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
      </View>

      <View className="flex-row gap-2 mt-3">
      <TouchableOpacity className="flex-1 bg-white rounded-2xl px-4 py-3 shadow">
        <Text className="text-gray-600 text-xs mb-1">ISSUING COMPANY</Text>
        <Text className="font-semibold">All Companies</Text>
      </TouchableOpacity>

      <TouchableOpacity className="flex-1 bg-white rounded-2xl px-4 py-3 shadow">
        <Text className="text-gray-600 text-xs mb-1">PERIOD</Text>
        <Text className="font-semibold">1 Month</Text>
      </TouchableOpacity>
    </View>
      <ScrollView
        showsVerticalScrollIndicator={false}
        className="flex-1 px-4 pb-10"
      >

        {/* GOAL CARD */}
        <GoalProgressCard
        progress={70}
        revenue="₹209.0L"
        target="₹300.0L"
        success="11%"
        converted="4"
      />

        {/* REVENUE GRAPH */}
        <RevenueTrajectoryCard/>

        <ConversionFunnelCard accepted={4} pending={16} rejected={1} />

        {/* TABLE SIMPLIFIED */}
        <ScrollView className="p-4 bg-white dark:bg-gray-800 rounded-3xl shadow mb-24">
          <Text className="text-2xl font-bold mb-1">Monthly Ledger</Text>
      <Text className="text-gray-500 mb-4">Detailed period-over-period breakdown</Text>

      <MonthlyLedgerCard />

      <MonthlyLedgerCard
        tag="NOV"
        month="November 2025"
        revenue="₹0.0L Revenue"
        leads="0"
        pipeline="₹0.0L"
        avgTicket="₹0"
        success="0%"
        status="NO DATA"
      />

      <MonthlyLedgerCard
        tag="OCT"
        month="October 2025"
        revenue="₹0.0L Revenue"
      />

    </ScrollView>
      </ScrollView>
    </SafeAreaView>
  );
};

export default PerformanceReport;
