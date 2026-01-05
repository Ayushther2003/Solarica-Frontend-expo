import BottomActions from "@/app/components/Buttons/BottomActions";
import { router } from "expo-router";
import {
  ArrowLeft,
  Battery,
  Building,
  Building2,
  Grid3x3,
  HelpCircle,
  Sun,
  User,
} from "lucide-react-native";
import React, { useState } from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const handleNext = () => {
  // Navigate to next step (Step 3)
  //console.log('Form data:', formData);
  router.push("/screens/quotations/Step4Qoutations");
};

const handlePrevious = () => {
  router.push('/screens/quotations/Step2Quotations');
};
export default function Step3CustomerTypeScreen() {
  const [selectedCategory, setSelectedCategory] = useState<
    "individual" | "society"
  >("individual");
  const [selectedSubsidy, setSelectedSubsidy] = useState<
    "subsidy" | "non-subsidy"
  >("non-subsidy");
  const [selectedSystemType, setSelectedSystemType] = useState<string>("");
   const [currentStep] = useState(3);

  const systemTypes = [
    {
      id: "on-grid",
      title: "On-Grid",
      description: "Connected to main utility power grid",
      icon: Grid3x3,
      color: "#2563EB",
      bgColor: "#EFF6FF",
    },
    {
      id: "off-grid",
      title: "Off-Grid with Batteries",
      description: "Standalone system with energy storage",
      icon: Battery,
      color: "#EA580C",
      bgColor: "#FFF7ED",
    },
    {
      id: "hybrid",
      title: "Hybrid",
      description: "Standalone system with energy storage",
      icon: Battery,
      color: "#EA580C",
      bgColor: "#FFF7ED",
    },
    {
      id: "solar-farming",
      title: "Solar Farming Systems",
      description: "Large scale solar power generation",
      icon: Sun,
      color: "#16A34A",
      bgColor: "#F0FDF4",
    },
    {
      id: "commercial",
      title: "Commercial Solar Systems",
      description: "Optimized for business premises",
      icon: Building2,
      color: "#7C3AED",
      bgColor: "#FAF5FF",
    },
  ];

  return (
    <SafeAreaView edges={[]} className="flex-1 bg-slate-50">
      {/* Header */}
      <View className="bg-white border-b border-gray-200">
                    <View className="flex-row items-start justify-between px-4 pt-3">
                      <TouchableOpacity className="p-2" onPress={handlePrevious}>
                        <ArrowLeft size={24} color="#000" />
                      </TouchableOpacity>
            
                      <View className="flex-1 items-center">
                        <Text className="text-lg font-bold text-gray-900">
                          Quotation Form
                        </Text>
                        <Text className="text-sm text-gray-500">Step 3 of 4</Text>
                        <View className="py-2 flex-row items-center justify-center gap-2">
              {[1, 2, 3, 4].map(step => (
                <View
                  key={step}
                  className={`
                    h-1.5 rounded-full 
                    ${
                      step === currentStep
                        ? "w-4 bg-primary"          // current → long pill
                        : step < currentStep
                        ? "w-1.5 bg-primary"      // completed → green
                        : "w-1.5 bg-gray-300"       // upcoming → gray
                    }
                  `}
                />
              ))}
            </View>
                      </View>
            
                      <TouchableOpacity className="p-2">
                        <Text className="text-red-600 font-semibold">Cancel</Text>
                      </TouchableOpacity>
                    </View>
            
                    {/* Progress Dots */}
                  </View>

      <ScrollView className="flex-1 mb-10" showsVerticalScrollIndicator={false}>
        {/* Customer Type Header */}
        <View className="mx-4 p-4 rounded-xl">
          <View className="flex-row items-center">
            <View className="w-10 h-10 bg-green-100 rounded-lg items-center justify-center mr-3">
              <User size={20} color="#38e07b" />
            </View>
            <View className="flex-1">
              <Text className="text-xl font-bold text-gray-900">
                Customer Type
              </Text>
            </View>
          </View>
        </View>

        {/* Category Selection */}
        <View className="px-4 mt-6">
          <Text className="text-xs font-semibold text-gray-500 mb-3 uppercase tracking-wide">
            CATEGORY
          </Text>

          <View className="flex-row gap-3 mb-6">
            {/* Individual */}
            <TouchableOpacity
              onPress={() => setSelectedCategory("individual")}
              className={`flex-1 rounded-xl border-2 py-6 items-center justify-center ${
                selectedCategory === "individual"
                  ? "bg-green-50 border-green-300"
                  : "bg-white border-gray-200"
              }`}
            >
              <User
                size={28}
                color={
                  selectedCategory === "individual" ? "#38e07b" : "#6B7280"
                }
              />
              <Text
                className={`mt-2 text-base font-semibold ${
                  selectedCategory === "individual"
                    ? "text-primary"
                    : "text-gray-600"
                }`}
              >
                Individual
              </Text>
            </TouchableOpacity>

            {/* Society / Apt. */}
            <TouchableOpacity
              onPress={() => setSelectedCategory("society")}
              className={`flex-1 rounded-xl border-2 py-6 items-center justify-center ${
                selectedCategory === "society"
                  ? "bg-green-50 border-green-400"
                  : "bg-white border-gray-200"
              }`}
            >
              <Building
                size={28}
                color={selectedCategory === "society" ? "#38e07b" : "#6B7280"}
              />
              <Text
                className={`mt-2 text-base font-semibold ${
                  selectedCategory === "society"
                    ? "text-primary"
                    : "text-gray-600"
                }`}
              >
                Society / Apt.
              </Text>
            </TouchableOpacity>
          </View>

          {/* Subsidy Options */}
          <View className="flex-row items-center justify-between mb-3">
            <Text className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
              SUBSIDY OPTIONS
            </Text>
            <TouchableOpacity>
              <HelpCircle size={16} color="#9CA3AF" />
            </TouchableOpacity>
          </View>

          <View className="flex-row gap-3 mb-6">
            {/* Subsidy */}
            <TouchableOpacity
              onPress={() => setSelectedSubsidy("subsidy")}
              className={`flex-1 rounded-xl border-2 py-6 items-center justify-center ${
                selectedSubsidy === "subsidy"
                  ? "bg-green-50 border-green-300"
                  : "bg-white border-gray-200"
              }`}
            >
              <Text
                className={`mt-2 text-base font-semibold ${
                  selectedSubsidy === "subsidy"
                    ? "text-primary"
                    : "text-gray-600"
                }`}
              >
                Subsidy
              </Text>
            </TouchableOpacity>

            {/* Non-Subsidy */}
            <TouchableOpacity
              onPress={() => setSelectedSubsidy("non-subsidy")}
              className={`flex-1 rounded-xl border-2 py-6 items-center justify-center ${
                selectedSubsidy === "non-subsidy"
                  ? "bg-green-50 border-green-300"
                  : "bg-white border-gray-200"
              }`}
            >
              <Text
                className={`mt-2 text-base font-semibold ${
                  selectedSubsidy === "non-subsidy"
                    ? "text-primary"
                    : "text-gray-600"
                }`}
              >
                Non-Subsidy
              </Text>
            </TouchableOpacity>
          </View>

          {/* Type of System to be Installed */}
          <Text className="text-xs font-semibold text-gray-500 mb-3 uppercase tracking-wide">
            TYPE OF SYSTEM TO BE INSTALLED
          </Text>

          {systemTypes.map((system, index) => (
            <TouchableOpacity
              key={system.id}
              onPress={() => setSelectedSystemType(system.id)}
              className={`bg-white rounded-xl p-4 flex-row items-center justify-between border border-slate-200 ${
                index < systemTypes.length - 1 ? "mb-3" : ""
              }`}
            >
              <View className="flex-row items-center flex-1">
                <View
                  className="w-10 h-10 rounded-lg items-center justify-center mr-3"
                  style={{ backgroundColor: system.bgColor }}
                >
                  <system.icon size={20} color={system.color} />
                </View>
                <View className="flex-1">
                  <Text className="text-base font-semibold text-gray-900 mb-1">
                    {system.title}
                  </Text>
                  <Text className="text-xs text-gray-500">
                    {system.description}
                  </Text>
                </View>
              </View>

              <View
                className={`w-6 h-6 rounded-full border-2 items-center justify-center ${
                  selectedSystemType === system.id
                    ? "border-blue-600"
                    : "border-gray-300"
                }`}
              >
                {selectedSystemType === system.id && (
                  <View className="w-3 h-3 rounded-full bg-blue-600" />
                )}
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Bottom Spacing */}
        <View className="h-32" />
      </ScrollView>

      {/* Bottom Action Buttons */}
      <BottomActions
        onSave={() => console.log("Save Draft")}
        onPress={handleNext}
        label="Next Step"
      />
    </SafeAreaView>
  );
}
