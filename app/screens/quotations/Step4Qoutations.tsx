import BottomActions from "@/app/components/Buttons/BottomActions";
import BillOfMaterial from "@/app/components/cards/BillOfMaterial";
import { router } from "expo-router";
import { ArrowLeft, ChevronDown, User } from "lucide-react-native";
import React, { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function QuotationFormScreen() {
  const [systemCapacity, setSystemCapacity] = useState("1");
  const [phase] = useState("1 Ph");
  const [budget, setBudget] = useState("58295.96");
  const [gstRate] = useState("11.5%");
  const currentStep = 4;

  const handlePrevious = () => router.back();

  return (
    <SafeAreaView edges={[]} className="flex-1 bg-slate-100">
      {/* ---------------- Header ---------------- */}
      <View className="bg-white border-b border-gray-200 shadow-sm">
        <View className="flex-row items-start justify-between px-4 pt-3 pb-1">
          <TouchableOpacity className="p-2" onPress={handlePrevious}>
            <ArrowLeft size={24} color="#000" />
          </TouchableOpacity>

          <View className="flex-1 items-center">
            <Text className="text-lg font-bold text-gray-900">
              Quotation Form
            </Text>
            <Text className="text-sm text-gray-500">Step 4 of 4</Text>

            {/* Progress Steps */}
            <View className="py-2 flex-row gap-2">
              {[1, 2, 3, 4].map((step) => (
                <View
                  key={step}
                  className={`h-1.5 rounded-full ${
                    step === currentStep
                      ? "w-5 bg-primary"
                      : step < currentStep
                      ? "w-2 bg-primary"
                      : "w-2 bg-gray-300"
                  }`}
                />
              ))}
            </View>
          </View>

          <TouchableOpacity className="p-2">
            <Text className="text-red-600 font-semibold">Cancel</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Body */}
      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          className="flex-1"
          showsVerticalScrollIndicator={false}
        >
          {/* Section Header */}
          <View className="mx-4 rounded-2xl p-4">
            <View className="flex-row items-center">
              <View className="w-11 h-11 bg-green-100 rounded-xl items-center justify-center mr-3">
                <User size={22} color="#2ecc71" />
              </View>

              <View className="flex-1">
                <Text className="text-xl font-bold text-gray-900">
                  Service & Pricing
                </Text>
              </View>
            </View>
          </View>

          {/* Form */}
          <View className="px-4 pb-6">

            {/* ------------- System & Phase ------------- */}
            <View className="bg-white border border-gray-200 rounded-2xl p-4 mb-6 shadow-sm">
              <Text className="text-base font-semibold text-gray-900 mb-4">
                System Details
              </Text>

              <View className="flex-row gap-4">
                <View className="flex-1">
                  <Text className="text-xs font-semibold text-gray-600 mb-2">
                    SYSTEM CAPACITY (KW)
                  </Text>
                  <TextInput
                    value={systemCapacity}
                    onChangeText={setSystemCapacity}
                    keyboardType="numeric"
                    placeholder="Enter capacity"
                    className="bg-gray-50 border border-gray-300 rounded-xl px-4 py-3 text-base text-gray-900"
                  />
                </View>

                <View className="flex-1">
                  <Text className="text-xs font-semibold text-gray-600 mb-2">
                    PHASE
                  </Text>
                  <TouchableOpacity className="bg-gray-50 border border-gray-300 rounded-xl px-4 py-3 flex-row items-center justify-between">
                    <Text className="text-base text-gray-900">{phase}</Text>
                    <ChevronDown size={20} color="#6B7280" />
                  </TouchableOpacity>
                </View>
              </View>

            {/* ------------- Pricing Section ------------- */}
              <Text className="text-base mt-4 font-semibold text-gray-900 mb-4">
                Pricing Details
              </Text>

              {/* Budget */}
              <View className="mb-5">
                <Text className="text-xs font-semibold text-gray-600 mb-2">
                  BUDGET (₹)
                </Text>
                <TextInput
                  value={budget}
                  onChangeText={setBudget}
                  keyboardType="numeric"
                  placeholder="Enter base price"
                  className="bg-gray-50 border border-gray-300 rounded-xl px-4 py-3 text-base text-gray-900"
                />
                <Text className="text-xs text-gray-400 mt-1">
                  Editable base amount
                </Text>
              </View>

              {/* GST Amount */}
              <View className="mb-5">
                <Text className="text-xs font-semibold text-gray-600 mb-2">
                  GST AMOUNT (₹)
                </Text>

                <View className="bg-orange-50 border border-orange-200 rounded-xl px-4 py-3">
                  <Text className="text-lg font-bold text-orange-600">
                    ₹ 6,704.04
                  </Text>
                </View>

                <Text className="text-xs text-gray-400 mt-1">
                  Auto-calculated
                </Text>
              </View>

              {/* GST Rate */}
              <View>
                <Text className="text-xs font-semibold text-gray-600 mb-2">
                  GST RATE (%)
                </Text>
                <TouchableOpacity className="bg-gray-50 border border-gray-300 rounded-xl px-4 py-3 flex-row items-center justify-between">
                  <Text className="text-base text-gray-900">{gstRate}</Text>
                  <ChevronDown size={20} color="#6B7280" />
                </TouchableOpacity>
              </View>
            </View>

            {/* -------- Pricing Overview Card -------- */}
            <View className="bg-gray-900 rounded-3xl p-6 mb-6 shadow-md">
              <View className="flex-row justify-between items-center mb-4">
                <Text className="text-white text-base font-semibold">
                  PRICING OVERVIEW
                </Text>

                <View className="w-7 h-7 rounded-lg border border-white/40 items-center justify-center">
                  <Text className="text-white text-sm">≡</Text>
                </View>
              </View>

              <View className="flex-row justify-between mb-3">
                <View>
                  <Text className="text-gray-400 text-xs mb-1">
                    Base Budget
                  </Text>
                  <Text className="text-white text-xl font-semibold">
                    ₹ 58,295.96
                  </Text>
                </View>

                <View className="items-end">
                  <Text className="text-gray-400 text-xs mb-1">
                    GST (11.5%)
                  </Text>
                  <Text className="text-white text-xl font-semibold">
                    ₹ 6,704.04
                  </Text>
                </View>
              </View>

              <View className="border-t border-white/30 mt-3 pt-3 flex-row justify-between">
                <Text className="text-gray-300 text-sm font-semibold">
                  TOTAL NET PAYABLE
                </Text>
                <Text className="text-white text-3xl font-bold">₹ 65,000</Text>
              </View>
            </View>

            {/* Bill of Material */}
            <BillOfMaterial />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      {/* Bottom Navigation */}
      <BottomActions
        onSave={() => console.log("Save Draft")}
        onPress={()=> console.log("Generated Qoutation")}
        label="Generate"
      />
    </SafeAreaView>
  );
}
