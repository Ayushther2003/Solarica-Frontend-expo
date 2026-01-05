import BottomActions from "@/app/components/Buttons/BottomActions";
import FormInput from "@/app/components/input/FormInput";
import { router } from "expo-router";
import {
  ArrowLeft,
  Building2,
  Factory,
  Mail,
  MapPin,
  Phone,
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

export default function QuotationFormScreen() {
  const [companyName, setCompanyName] = useState("Solarica Systems Pvt Ltd");
  const [emailAddresses, setEmailAddresses] = useState(
    "Eresh@solarica.in, Kiran@solarica.in"
  );
  const [corporateAddress, setCorporateAddress] = useState(
    "Audumbar Nivya Complex, Office No 203, Narhe, Shree Control Chowk, Near Canara Bank, Pune-411041"
  );
  const [factoryAddress, setFactoryAddress] = useState(
    "Shop No 2 Pari Chowk, Narhe, Sinhagad Road, Pune -411041"
  );
  const [sameAsCorpAddress, setSameAsCorpAddress] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState("");
  const [currentStep] = useState(1);
  
  const handleNext = () => {
    // Navigate to next step (Step 3)
    //console.log('Form data:', formData);
    router.push("/screens/quotations/Step2Quotations");
  };

  const handlePrevious = () => {
    router.back();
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
                        <Text className="text-sm text-gray-500">Step 1 of 4</Text>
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

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Company Details Header */}
        <View className="mx-4 p-4 rounded-xl">
          <View className="flex-row items-center">
            <View className="w-10 h-10 bg-green-100 rounded-lg items-center justify-center mr-3">
              <Building2 size={20} color="#38e07b" />
            </View>
            <View className="flex-1">
              <Text className="text-xl font-bold text-gray-900">
                Company Details
              </Text>
            </View>
          </View>
        </View>

        {/* Form Fields */}
        <View className="px-4 mt-2">
          {/* Company Name */}
          <FormInput
            label="Company Name"
            value={companyName}
            onChangeText={setCompanyName}
            placeholder="Apex Solar Solutions"
            icon={Building2}
          />

          {/* Email Addresses */}
          <FormInput
            label="Email Address"
            value={emailAddresses}
            onChangeText={setEmailAddresses}
            placeholder="name@company.com"
            icon={Mail}
            keyboardType="email-address"
          />

          {/* Corporate Office Address */}
          <View className="mb-6">
            <Text className="text-xs font-semibold text-gray-500 mb-2 uppercase tracking-wide">
              Corporate Office Address
            </Text>
            <View className="bg-white rounded-xl border border-gray-200 px-4 py-4">
              <View className="flex-row items-start">
                <MapPin size={20} color="#9CA3AF" />
                <TextInput
                  value={corporateAddress}
                  onChangeText={setCorporateAddress}
                  placeholder="Enter corporate office address"
                  placeholderTextColor="#9CA3AF"
                  multiline
                  numberOfLines={3}
                  className="flex-1 ml-3 text-base text-gray-900"
                />
              </View>
            </View>
          </View>

          {/* Factory Address */}
          <View className="mb-6">
            <Text className="text-xs font-semibold text-gray-500 mb-2 uppercase tracking-wide">
              Factory Address
            </Text>
            <View className="bg-white rounded-xl border border-gray-200 px-4 py-4">
              <View className="flex-row items-start">
                <Factory size={20} color="#9CA3AF" />
                <TextInput
                  value={factoryAddress}
                  onChangeText={setFactoryAddress}
                  placeholder="Enter factory address"
                  placeholderTextColor="#9CA3AF"
                  multiline
                  numberOfLines={3}
                  className="flex-1 ml-3 text-base text-gray-900"
                  editable={!sameAsCorpAddress}
                />
              </View>
            </View>

            {/* Checkbox */}
            <TouchableOpacity
              onPress={() => {
                setSameAsCorpAddress(!sameAsCorpAddress);
                if (!sameAsCorpAddress) {
                  setFactoryAddress(corporateAddress);
                }
              }}
              className="flex-row items-center mt-3"
            >
              <View
                className={`w-5 h-5 rounded border-2 ${
                  sameAsCorpAddress
                    ? "bg-blue-600 border-blue-600"
                    : "border-gray-300 bg-white"
                } items-center justify-center mr-2`}
              >
                {sameAsCorpAddress && (
                  <View className="w-2 h-2 bg-white rounded-sm" />
                )}
              </View>
              <Text className="text-sm text-gray-600">
                Same as corporate address
              </Text>
            </TouchableOpacity>
          </View>

          {/* Contact Numbers */}
          <FormInput
            label="Phone Number"
            value={phoneNumber}
            onChangeText={setPhoneNumber}
            placeholder="(555) 000-0000"
            icon={Phone}
            keyboardType="phone-pad"
          />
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
