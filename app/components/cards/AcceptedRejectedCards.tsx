import { Ionicons } from "@expo/vector-icons";
import { Text, View } from "react-native";

export default function AcceptedRejectedCards() {
  return (
    <View className="flex-row justify-between mb-8 px-4">
      {/* Accepted */}
      <View className="bg-green-50 w-[48%] px-4 py-4 rounded-3xl flex-row justify-between items-center border border-primary">
        <View>
          <Text className="text-primary text-[10px] font-bold tracking-widest">
            ACCEPTED
          </Text>
          <Text className="text-2xl font-bold text-primary">28</Text>
        </View>

        <View className="bg-green-200 p-2 rounded-full">
          <Ionicons name="checkmark" size={16} color="#059669" />
        </View>
      </View>

      {/* Rejected */}
      <View className="bg-red-50 w-[48%] px-4 py-4 rounded-3xl flex-row justify-between items-center border border-red-400">
        <View>
          <Text className="text-red-400 text-[10px] font-bold tracking-widest">
            REJECTED
          </Text>
          <Text className="text-2xl font-bold text-red-500">17</Text>
        </View>

        <View className="bg-red-200 p-2 rounded-full">
          <Ionicons name="close" size={16} color="#dc2626" />
        </View>
      </View>
    </View>
  );
}
