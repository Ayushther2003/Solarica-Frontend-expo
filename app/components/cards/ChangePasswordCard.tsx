import { ChevronRight, Lock } from "lucide-react-native";
import { Text, TouchableOpacity, View } from "react-native";

export default function ChangePasswordCard() {
  return (
    <TouchableOpacity className="flex-row items-center bg-white border border-slate-200 rounded-2xl px-4 py-3 shadow-sm">
      <View className="bg-slate-50 p-2 rounded-xl">
        <Lock size={20} color="#94a3b8" />
      </View>

      <View className="flex-1 ml-4">
        <Text className="text-slate-900 font-bold">Change Password</Text>
        <Text className="text-slate-400 text-xs">
          Last updated 3 months ago
        </Text>
      </View>

      <ChevronRight size={20} color="#cbd5e1" />
    </TouchableOpacity>
  );
}
