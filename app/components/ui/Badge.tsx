import { BadgeCheck } from "lucide-react-native";
import { Text, View } from "react-native";

export default function Badge() {
  return (
    <View className="flex-row items-center gap-1.5 mt-2 bg-green-50 px-3 py-1 rounded-full border border-green-200">
      <BadgeCheck size={16} color="#38e07b" />
      <Text className="text-xs font-bold text-primary uppercase">
        Sales Team
      </Text>
    </View>
  );
}
