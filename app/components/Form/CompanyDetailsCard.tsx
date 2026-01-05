import { MaterialIcons } from "@expo/vector-icons";
import { Text, TextInput, TouchableOpacity, View } from "react-native";

export default function CompanyDetailsCard() {
  return (
    <View className="bg-white border border-gray-200 rounded-2xl p-4">
      {/* Header */}
      <View className="flex-row justify-between items-start mb-2">
        <View className="flex-row items-center gap-2">
          <View className="bg-blue-50 p-2 rounded-xl">
            <MaterialIcons name="business" size={20} color="#2563EB" />
          </View>
          <Text className="text-black font-semibold text-base">
            COMPANY DETAILS
          </Text>
        </View>

        <TouchableOpacity className="bg-green-50 px-3 py-2 rounded-xl">
                  <Text className="text-primary text-xs font-semibold">
                    Save Draft
                  </Text>
                </TouchableOpacity>
      </View>

      <Text className="text-gray-500 text-xs mb-4">
        Select the issuing entity and invoice basics.
      </Text>

      {/* Company Name */}
      <Field label="Company Name">
        <TextInput
          value="Solarica Energy India Pvt Ltd"
          className="bg-white border border-gray-300 rounded-xl px-3 py-2.5 text-sm"
        />
      </Field>

      {/* Invoice Row */}
      <View className="flex-1 space-x-3">
        <Field label="Invoice Number" className="flex-1">
          <View className="flex-row border border-gray-300 rounded-xl items-center px-2">
            <TextInput
              placeholder="Enter #"
              className="flex-1 py-2.5 px-1 text-sm"
            />
            <MaterialIcons name="tag" size={18} color="#9CA3AF" />
          </View>
        </Field>

        <Field label="Invoice Date" className="flex-1">
          <View className="flex-row border border-gray-300 rounded-xl items-center px-2">
            <TextInput
              value="29-12-2025"
              className="flex-1 py-2.5 px-1 text-sm"
            />
            <MaterialIcons name="calendar-today" size={18} color="#9CA3AF" />
          </View>
        </Field>
      </View>

      {/* GST */}
      <Field label="GSTIN No.">
        <TextInput
          value="27AAYCS3436C1Z9"
          className="bg-white border border-gray-300 rounded-xl px-3 py-2.5 text-sm"
        />
      </Field>

      {/* Bottom Row */}
      <View className="flex-1 space-x-3">
        <Field label="Payment Terms" className="flex-1">
          <TextInput
            placeholder="e.g. Net 30"
            className="bg-white border border-gray-300 rounded-xl px-3 py-2.5 text-sm"
          />
        </Field>

        <Field label="Mode of Dispatch" className="flex-1">
          <View className="flex-row border border-gray-300 rounded-xl items-center px-2">
            <TextInput
              value="Road Transport"
              className="flex-1 py-2.5 px-1 text-sm"
            />
            <MaterialIcons name="keyboard-arrow-down" size={20} color="#6B7280" />
          </View>
        </Field>
      </View>
    </View>
  );
}

/* ---------- Small Field Wrapper ---------- */
const Field = ({ label, children, className = "" }: any) => (
  <View className={`mb-3 ${className}`}>
    <Text className="text-[11px] text-gray-500 font-semibold mb-1">
      {label.toUpperCase()}
    </Text>
    {children}
  </View>
);
