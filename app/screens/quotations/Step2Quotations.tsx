import BottomActions from "@/app/components/Buttons/BottomActions";
import FormInput from "@/app/components/input/FormInput";
import { useRouter } from "expo-router";
import {
  ArrowLeft,
  BadgeCheck,
  FileText,
  Hash,
  Mail,
  Phone,
  Receipt,
  User,
} from "lucide-react-native";
import React, { useState } from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Step2Screen() {
  const router = useRouter();
  const [CustomerName, setCustomerName] = useState("");
  const [emailAddress, setEmailAddress] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [currentStep] = useState(2);

  {
    /*const [formData, setFormData] = useState({
    name: '',
    consumerNumber: '',
    billingNumber: '',
    customerNo: '',
    gstNumber: '',
    email: '',
    phone: '',
  });


  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };
*/
  }

  const handleNext = () => {
    // Navigate to next step (Step 3)
    //console.log('Form data:', formData);
    router.push("/screens/quotations/Step3Quotaions");
  };

  const handlePrevious = () => {
    router.push("/screens/quotations/newQuotations");
  };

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
            <Text className="text-sm text-gray-500">Step 2 of 4</Text>
            <View className="py-2 flex-row items-center justify-center gap-2">
              {[1, 2, 3, 4].map((step) => (
                <View
                  key={step}
                  className={`
              h-1.5 rounded-full 
              ${
                step === currentStep
                  ? "w-4 bg-primary" // current → long pill
                  : step < currentStep
                  ? "w-1.5 bg-primary" // completed → green
                  : "w-1.5 bg-gray-300" // upcoming → gray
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

      <ScrollView className="flex-1 mb-28" showsVerticalScrollIndicator={true}>
        {/* Info Card */}
        <View className="mx-4  p-4 rounded-xl">
          <View className="flex-row items-center">
            <View className="w-10 h-10 bg-green-100 rounded-lg items-center justify-center mr-3">
              <User size={20} color="#38e07b" />
            </View>
            <View className="flex-1">
              <Text className="text-xl font-bold text-gray-900">
                Customer Details
              </Text>
            </View>
          </View>
        </View>

        <View className="px-4 pb-6">
          {/* Name Field */}
          <FormInput
            label="Name"
            value={CustomerName}
            onChangeText={setCustomerName}
            placeholder="Enter Customer Name"
            icon={User}
          />

          {/* Consumer Number Field */}
          <FormInput
            label="Consumer Number"
            value={CustomerName}
            onChangeText={setCustomerName}
            placeholder="Enter Consumer Number"
            icon={Hash}
          />

          {/* Billing Number Field */}
          <FormInput
            label="Enter Billing Number"
            value={CustomerName}
            onChangeText={setCustomerName}
            placeholder="Enter Billing Number"
            icon={FileText}
          />

          {/* Customer No. and GST Number - Two Column Layout */}
          <FormInput
            label="Customer No."
            value={phoneNumber}
            onChangeText={setPhoneNumber}
            placeholder="Enter Customer No."
            icon={BadgeCheck}
          />

          <FormInput
            label="GST Number"
            value={phoneNumber}
            onChangeText={setPhoneNumber}
            placeholder="Enter GST Number"
            icon={Receipt}
          />

          {/* Email Address Field */}
          <FormInput
            label="Email Address"
            value={emailAddress}
            onChangeText={setEmailAddress}
            placeholder="name@company.com"
            icon={Mail}
            keyboardType="email-address"
          />

          {/* Phone Number Field */}
          <FormInput
            label="Phone Number"
            value={phoneNumber}
            onChangeText={setPhoneNumber}
            placeholder="(555) 000-0000"
            icon={Phone}
            keyboardType="phone-pad"
          />
        </View>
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
