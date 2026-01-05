import AmountWordsCard from "@/app/components/cards/AmountWordsCard";
import BankDetailsCard from "@/app/components/cards/BankDetailsCard";
import SummaryCard from "@/app/components/cards/InvoiceSummary";
import TaxBreakdownCard from "@/app/components/cards/TaxBreakdownCard";
import TermsCard from "@/app/components/cards/TermsCard.";
import AddressFormCard from "@/app/components/Form/AddressCard";
import CompanyDetailsCard from "@/app/components/Form/CompanyDetailsCard";
import { MaterialIcons } from "@expo/vector-icons";
import {
  Download,
  FileText,
  Mail,
  Plus,
  Printer,
  Save,
  Truck,
} from "lucide-react-native";
import React, { useState } from "react";
import {
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

export default function InvoiceEntryScreen() {
  const [cashDiscount, setCashDiscount] = useState("0");
  const [roundOff, setRoundOff] = useState("0");

  return (
    <SafeAreaView edges={[]} className="flex-1 bg-slate-50">
      {/* Header */}
      <View className="bg-white border-b border-gray-200">
        {/* Top Row */}
        <View className="flex-row items-center justify-between px-4 py-3">
          {/* Left Back Button */}
          <TouchableOpacity className="p-2 rounded-full bg-gray-200">
            <MaterialIcons name="arrow-back" size={22} color="#374151" />
          </TouchableOpacity>

          {/* Center Title */}
          <View className="flex-1 items-start mx-4">
            <Text className="text-lg font-bold text-gray-900">
              Invoice Entry
            </Text>
            <Text className="text-xs text-gray-500 uppercase">
              Quotation Management
            </Text>
          </View>

          {/* Right Side Icons */}
          <View className="flex-row items-center space-x-4 gap-3">
            <View className="relative">
              <MaterialIcons name="notifications" size={22} color="#6B7280" />
              <View className="w-2 h-2 bg-red-500 rounded-full absolute right-0 top-0" />
            </View>

            <View className="w-8 h-8 bg-black rounded-full items-center justify-center">
              <Text className="text-white text-xs font-bold">TS</Text>
            </View>
          </View>
        </View>
      </View>

      <ScrollView className="p-4">
        {/* COMPANY SECTION */}
        <CompanyDetailsCard />

        {/* BILL TO */}
        <AddressFormCard
          title="BILLING DETAILS"
          icon={<FileText color="#4F46E5" size={20} />}
          rightContent={
            <TouchableOpacity className="bg-indigo-50 px-3 py-2 rounded-xl">
              <Text className="text-indigo-600 text-xs font-semibold">
                Select Customer
              </Text>
            </TouchableOpacity>
          }
          fields={[
            { label: "CUSTOMER NAME", placeholder: "Enter customer name" },
            { label: "ADDRESS", placeholder: "Enter address", multiline: true },
            { label: "CONTACT NO.", placeholder: "Contact Number", half: true },
            { label: "GSTIN/UIN", placeholder: "Enter GSTIN", half: true },
          ]}
        />

        {/* SHIP TO */}
        <AddressFormCard
          title="SHIPPING DETAILS"
          icon={<Truck color="#4F46E5" size={20} />}
          rightContent={
            <View className="flex-row items-center gap-2">
              <View className="w-4 h-4 rounded-full border border-gray-400" />
              <Text className="text-gray-600 text-xs">Same as Bill To</Text>
            </View>
          }
          fields={[
            { label: "RECIPIENT NAME", placeholder: "Enter recipient name" },
            {
              label: "SHIPPING ADDRESS",
              placeholder: "Enter address",
              multiline: true,
            },
            { label: "STATE CODE", placeholder: "State Code", half: true },
            {
              label: "PLACE OF SUPPLY",
              placeholder: "Place of Supply",
              half: true,
            },
          ]}
        />

        {/* Item Section Title */}
        <View className="py-3 flex-row items-center gap-2">
          <Text className="text-lg font-semibold">Item Details</Text>
        </View>

        {/* Add Buttons */}
        <View className="flex-row justify-between gap-3 mb-3">
          <TouchableOpacity className="flex-row items-center w-[50%] justify-center px-3 py-2 rounded-xl border border-gray-300 bg-white">
            <Plus size={18} color="#000" />
            <Text className="font-medium text-black">Add Item</Text>
          </TouchableOpacity>

          <TouchableOpacity className="flex-row items-center gap-2 px-3 py-2 rounded-xl border border-green-300 bg-green-50">
            <Download size={18} color="green" />
            <Text className="font-medium text-green-600">Add from Catalog</Text>
          </TouchableOpacity>
        </View>

        {/* ------- ITEM CARD 2 ------- */}
        <View className="bg-white rounded-2xl p-4 mb-4 shadow">
          <View className="flex-row justify-between">
            <Text className="font-semibold text-gray-500">
              ITEM DESCRIPTION
            </Text>
            <Text className="font-semibold text-gray-400">#1</Text>
          </View>

          <TextInput
            value="Hosting Setup"
            className="mt-2 bg-gray-100 rounded-xl px-3 py-2 font-semibold"
          />

          <View className="flex-row gap-3 mt-3">
            <TextInput
              value="9984"
              className="flex-1 bg-gray-100 rounded-xl px-3 py-2"
            />
            <TextInput
              value="1"
              className="flex-1 bg-gray-100 rounded-xl px-3 py-2"
            />
            <View className="flex-1 bg-gray-100 rounded-xl px-3 py-2 justify-center">
              <Text>Unit</Text>
            </View>
          </View>

          <View className="flex-row gap-3 mt-3">
            <TextInput
              value="$ 100.00"
              className="flex-1 bg-gray-100 rounded-xl px-3 py-2"
            />
            <TextInput
              value="0"
              className="flex-1 bg-gray-100 rounded-xl px-3 py-2"
            />
          </View>

          <View className="flex-row justify-between items-center mt-3">
            <TouchableOpacity>
              <Text className="text-red-500 text-sm">Delete</Text>
            </TouchableOpacity>

            <Text className="font-bold text-xl">$100.00</Text>
          </View>
        </View>
        <TermsCard />
        <BankDetailsCard />

        {/* TOTAL */}
        <SummaryCard
          netAmount={1000}
          cgst={90}
          sgst={90}
          cashDiscount={cashDiscount}
          setCashDiscount={setCashDiscount}
          roundOff={roundOff}
          setRoundOff={setRoundOff}
          onSave={() => console.log("Save")}
          onPrint={() => console.log("Print")}
          onEmail={() => console.log("Email")}
        />

        <AmountWordsCard />

        <TaxBreakdownCard />
      </ScrollView>
      <View className="bg-white w-full flex-row items-center gap-3 pt-4 pb-4 px-4 mb-12">
        {/* Print */}
        <TouchableOpacity className="w-12 h-12 rounded-xl bg-green-100 items-center justify-center">
          <Printer size={20} color="#000" />
        </TouchableOpacity>

        {/* Mail */}
        <TouchableOpacity className="w-12 h-12 rounded-xl bg-green-100 items-center justify-center">
          <Mail size={20} color="#000" />
        </TouchableOpacity>

        {/* Save Invoice (Auto Expands Width) */}
        <TouchableOpacity className="flex-1 flex-row items-center justify-center gap-2 h-12 rounded-xl bg-primary shadow-lg">
          <Save size={20} color="black" />
          <Text className="text-black font-semibold text-sm">SAVE INVOICE</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}