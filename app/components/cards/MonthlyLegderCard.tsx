import { ChevronDown, ChevronUp } from "lucide-react-native";
import React, { useState } from "react";
import {
    LayoutAnimation,
    Platform,
    Text,
    TouchableOpacity,
    UIManager,
    View,
} from "react-native";

if (Platform.OS === "android" && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

interface Props {
  tag?: string;
  month?: string;
  revenue?: string;
  leads?: string;
  pipeline?: string;
  avgTicket?: string;
  success?: string;
  status?: string;
}

const MonthlyLedgerCard = ({
  tag = "DEC",
  month = "December 2025",
  revenue = "₹209.0L Revenue",
  leads = "36",
  pipeline = "₹209.0L",
  avgTicket = "₹5226k",
  success = "11%",
  status = "ON TRACK",
}: Props) => {
  const [open, setOpen] = useState(true);

  const toggle = () => {
    LayoutAnimation.easeInEaseOut();
    setOpen(!open);
  };

  return (
    <View className="bg-white rounded-3xl p-4 mb-4 shadow border border-gray-200">
      {/* Header */}
      <TouchableOpacity
        onPress={toggle}
        className="flex-row justify-between items-center"
      >
        <View className="flex-row items-center gap-3">
          <View className="bg-blue-100 rounded-xl px-3 py-2">
            <Text className="text-blue-600 font-semibold text-xs">{tag}</Text>
          </View>

          <View>
            <Text className="text-[15px] font-semibold text-gray-900">
              {month}
            </Text>
            <Text className="text-gray-500 text-sm">{revenue}</Text>
          </View>
        </View>

        {open ? (
          <ChevronUp size={20} color="#111" />
        ) : (
          <ChevronDown size={20} color="#111" />
        )}
      </TouchableOpacity>

      {/* Expanded Section */}
      {open && (
        <View className="mt-4 border-t pt-4">
          <View className="flex-row justify-between mb-3">
            <View>
              <Text className="text-gray-500 text-xs font-semibold">
                LEADS CONTACTED
              </Text>
              <Text className="text-[17px] font-bold mt-1">{leads}</Text>
            </View>

            <View>
              <Text className="text-gray-500 text-xs font-semibold">
                PIPELINE VALUE
              </Text>
              <Text className="text-[17px] font-bold mt-1">{pipeline}</Text>
            </View>
          </View>

          <View className="flex-row justify-between mb-4">
            <View>
              <Text className="text-gray-500 text-xs font-semibold">
                AVG. TICKET
              </Text>
              <Text className="text-[17px] font-bold mt-1">{avgTicket}</Text>
            </View>

            <View>
              <Text className="text-gray-500 text-xs font-semibold">
                SUCCESS RATE
              </Text>
              <View className="flex-row items-center gap-1 mt-1">
                <View className="w-2 h-2 bg-blue-500 rounded-full" />
                <Text className="text-[17px] font-bold">{success}</Text>
              </View>
            </View>
          </View>

          <View className="bg-gray-100 rounded-2xl px-4 py-3">
            <Text className="text-gray-500 text-xs font-semibold mb-2">
              ACHIEVEMENT STATUS
            </Text>

            <View className="self-start bg-blue-100 px-4 py-1 rounded-full">
              <Text className="text-blue-600 text-xs font-bold">{status}</Text>
            </View>
          </View>
        </View>
      )}
    </View>
  );
};

export default MonthlyLedgerCard;
