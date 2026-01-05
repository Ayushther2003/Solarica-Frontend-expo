import Tabs from "@/app/components/Buttons/Tabs";
import QuotationCard from "@/app/components/cards/QutationsCard";
import CompanySelectionModal from "@/app/components/ui/CompanySelectionPopup";
import SearchBar from "@/app/components/ui/SearchBar";
import { MaterialIcons } from "@expo/vector-icons";
import { router } from "expo-router";
import { Bell } from "lucide-react-native";
import React, { useState } from "react";
import {
  SafeAreaView,
  ScrollView,
  Text,
  TouchableOpacity,
  View
} from "react-native";

type StatCardProps = {
  title: string;
  value: string | number;
  icon: keyof typeof MaterialIcons.glyphMap;
  color: string;
  bg: string;
};

const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  icon,
  color,
  bg,
}) => (
  <View className="snap-start min-w-[130px] mx-1 bg-white dark:bg-gray-800 p-4 rounded-xl shadow border border-gray-100 dark:border-gray-700">
    
    {/* ICON RIGHT */}
    <View className="absolute top-3 right-3 p-1.5 rounded-lg">
      <MaterialIcons name={icon} size={18} color={color} />
    </View>

    {/* VALUE */}
    <Text className="text-2xl font-bold text-gray-900 dark:text-gray-50 mb-1">
      {value}
    </Text>

    {/* TITLE */}
    <Text className="text-[11px] font-medium text-gray-500 dark:text-gray-300 tracking-wide leading-4">
      {title}
    </Text>
  </View>
);


export default function QuotationDashboard() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("Quotations");
  const [visible, setVisible] = useState(false);

  const quotationCompanies = ["Solarica Systems Pvt Ltd.", "Solarica Greenwheels Pvt Ltd"];
  const invoiceCompanies = ["Solarica Energy India Pvt Ltd", "Solarica Fabtech Pvt Ltd", "Solarica Industries Pvt Ltd"];

  return (
    <SafeAreaView className="flex-1 bg-gray-100 dark:bg-gray-900">

      {/* HEADER */}
      <View className="bg-white px-6 pt-4 pb-4 border-b border-gray-200">
        <View className="flex-row items-start justify-between">
          <View className="flex-1">
            <Text className="text-3xl font-bold text-gray-900">
              Quotes Management
            </Text>
            <Text className="text-base text-gray-500 mt-1">
              Wednesday, December 21, 2025
            </Text>
          </View>

          <TouchableOpacity className="w-12 h-12 rounded-full bg-gray-100 items-center justify-center">
            <Bell size={20} color="#374151" />
          </TouchableOpacity>
        </View>

        <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
      </View>

      {/* MAIN */}
      <ScrollView className="px-4 mt-4">
        
        {/* STATS */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          className="flex-row space-x-3 pb-2"
        >
          <StatCard title="Total Quotations" value="49" icon="description" color="#2563EB" bg="" />
          <StatCard title="Pending Action" value="39" icon="schedule" color="#F59E0B" bg="" />
          <StatCard title="Accepted" value="8" icon="check-circle" color="#10B981" bg="" />
          <StatCard title="Rejected" value="2" icon="cancel" color="#EF4444" bg="" />
        </ScrollView>

        {/* CREATE BUTTON */}
        <TouchableOpacity
          onPress={() => setVisible(true)}
          className="mt-2 w-full bg-primary py-3.5 rounded-xl flex-row items-center justify-center gap-2 active:scale-95"
        >
          <MaterialIcons name="add" size={22} color="black" />
          <Text className="text-black font-semibold text-base">
            Create New Quotation
          </Text>
        </TouchableOpacity>

        {/* TABS */}
        <View>
          <Tabs
            tabs={["Quotations", "Invoices"]}
            onChange={(tab) => setActiveTab(tab)}
          />

          {activeTab === "Quotations" && (
            <Text className="mt-4 text-gray-700 dark:text-gray-200">
              {[1,2,3,4].map((i) => (
  <QuotationCard
    key={i}
    companyName="Solarica Systems Pvt Ltd"
    quotationId={`#Q-2023-00${i}`}
    status={i === 1 ? "Accepted" : i === 3 ? "Rejected" : "Pending"}
    clientName="Prola Fallows Chords"
    date="21 Oct, 2023"
    system="2 KW"
    amount="₹ 1,17,000"
    createdBy="Kaizen"
    createdByInitials="KB"
    onMorePress={() => console.log("More pressed")}
  />
))}

            </Text>
          )}

          {activeTab === "Invoices" && (
            <Text className="mt-4 text-gray-700 dark:text-gray-200">
              {[1,2,3,4].map((i) => (
  <QuotationCard
    key={i}
    companyName="Solarica Systems Pvt Ltd"
    quotationId={`#Q-2023-00${i}`}
    status={i === 1 ? "Accepted" : i === 3 ? "Rejected" : "Pending"}
    clientName="Prola Fallows Chords"
    date="21 Oct, 2023"
    system="2 KW"
    amount="₹ 1,17,000"
    createdBy="Kaizen"
    createdByInitials="KB"
    onMorePress={() => console.log("More pressed")}
  />
))}

            </Text>
          )}
        </View>

        {/* QUOTATION CARDS 
        {[1,2,3,4].map((i) => (
  <QuotationCard
    key={i}
    companyName="Solarica Systems Pvt Ltd"
    quotationId={`#Q-2023-00${i}`}
    status={i === 1 ? "Accepted" : i === 3 ? "Rejected" : "Pending"}
    clientName="Prola Fallows Chords"
    date="21 Oct, 2023"
    system="2 KW"
    amount="₹ 1,17,000"
    createdBy="Kaizen"
    createdByInitials="KB"
    onMorePress={() => console.log("More pressed")}
  />
))}*/}

      </ScrollView>

      {/* POPUP MODAL */}
      <CompanySelectionModal
        visible={visible}
        onClose={() => setVisible(false)}
        quotationCompanies={quotationCompanies}
        invoiceCompanies={invoiceCompanies}
        onSelectQuotation={() => router.push("/screens/quotations/newQuotations")}
        onSelectInvoice={() => router.push("/screens/quotations/InvoiceForm")}
      />
    </SafeAreaView>
  );
}
