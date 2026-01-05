import { Text, TextInput, View } from "react-native";

export default function ProfileFieldInput({ label, icon, value }: any) {
  const Icon = icon;

  return (
    <View className="mb-4">
      <Text className="text-slate-500 font-bold text-xs uppercase mb-2 ml-1">
        {label}
      </Text>

      <View className="flex-row items-center bg-slate-50 border border-slate-200 rounded-2xl px-4 py-1">
        <Icon size={20} color="#94a3b8" />
        <TextInput
          className="flex-1 ml-3 text-slate-800 font-medium"
          defaultValue={value}
        />
      </View>
    </View>
  );
}
