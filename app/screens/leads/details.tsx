import FloatingButton from "@/app/components/Buttons/FloatingButton";
import LeadCard from "@/app/components/cards/LeadCard";
import Filters from "@/app/components/ui/Filters";
import SearchBar from "@/app/components/ui/SearchBar";
import { useAppDispatch, useAppSelector } from "@/app/store/hooks";
import { getLeads } from "@/app/store/slices/leadsSlice";
import { useRouter } from "expo-router";
import { Bell, User } from "lucide-react-native";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";


export default function LeadsScreen() {
  const router = useRouter();
  const dispatch = useAppDispatch();

  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");

  const { leads, loading } = useAppSelector((state) => state.leads);

  useEffect(() => {
    dispatch(getLeads());
  }, []);

  const filters = [
    { id: "all", label: "All Leads" },
    { id: "new", label: "New" },
    { id: "qualified", label: "Qualified" },
    { id: "contacted", label: "Contacted" },
  ];

  const handleNext = () => router.push("/screens/profile");

  return (
    <SafeAreaView edges={[]} className="flex-1 bg-gray-50">
      {/* Header */}
      <View className="bg-white px-6 pt-4 pb-4 border-b border-gray-200">
        <View className="flex-row items-start justify-between">
          <View className="flex-1">
            <Text className="text-3xl font-bold text-gray-900">Leads</Text>
            <Text className="text-base text-gray-500 mt-1">
              {leads?.length || 0} Active Opportunities
            </Text>
          </View>

          <View className="flex-row gap-3">
            <TouchableOpacity className="w-12 h-12 rounded-full bg-gray-100 items-center justify-center">
              <Bell size={20} color="#374151" />
            </TouchableOpacity>

            <TouchableOpacity
              onPress={handleNext}
              className="w-12 h-12 rounded-full bg-emerald-100 items-center justify-center"
            >
              <User size={20} color="#38e07b" />
            </TouchableOpacity>
          </View>
        </View>

        <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
      </View>

      {/* Filters */}
      <ScrollView className="flex-1 px-6">
        <Filters
          filters={filters}
          activeFilter={activeFilter}
          setActiveFilter={setActiveFilter}
        />

        {/* Loading State */}
        {loading && (
          <View className="mt-10 items-center">
            <ActivityIndicator size="large" color="#10B981" />
            <Text className="mt-3 text-gray-500">Loading leads...</Text>
          </View>
        )}

        {/* Empty State */}
        {!loading && leads?.length === 0 && (
          <View className="mt-10 items-center">
            <Text className="text-gray-500">No Leads Found</Text>
          </View>
        )}

        {/* Leads List */}
        {!loading &&
          leads?.map((lead: any) => (
            <LeadCard
              key={lead._id}
              lead={{
                id: lead._id,
                companyName: lead.companyName,
                initials: lead.companyName?.substring(0, 2) || "NA",
                initialsColor: "bg-blue-100",
                location: lead.location || "N/A",
                status: lead.status || "new",
                statusColor:
                  lead.status === "qualified"
                    ? "bg-emerald-100 text-emerald-700"
                    : lead.status === "contacted"
                    ? "bg-orange-100 text-orange-700"
                    : "bg-blue-100 text-blue-700",
                contactName: lead.contactPerson || "Unknown",
                source: lead.source || "Unknown",
                sourceIcon: "globe",
              }}
            />
          ))}
      </ScrollView>

      <FloatingButton onPress={() => router.push("./newLeads")} />
    </SafeAreaView>
  );
}
