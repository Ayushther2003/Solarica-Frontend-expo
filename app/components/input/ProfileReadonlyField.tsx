import { Briefcase, Lock } from "lucide-react-native";
import { Text, View } from "react-native";

interface Props {
  label: string;
  value: string;
}

export default function ProfileReadonlyField({ label, value}: Props) {
  return (
    <View className="mb-4">
      <Text className="text-slate-500 font-bold text-xs uppercase mb-2 ml-1">
        {label}
      </Text>

      <View className="flex-row items-center bg-slate-50 border border-slate-200 rounded-2xl px-4 py-4">
        <Briefcase size={20} color="#94a3b8" />
        <Text className="flex-1 ml-3 text-slate-400 font-medium">
          {value}
        </Text>
        <Lock size={18} color="#94a3b8" />
      </View>
    </View>
  );
}
