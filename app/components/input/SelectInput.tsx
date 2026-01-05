import { ChevronDown } from "lucide-react-native";
import { Text, TouchableOpacity, View } from "react-native";

interface Props {
  label: string;
  value?: string;
  placeholder?: string;
  onPress?: () => void;
}

export default function SelectInput({
  label,
  value,
  placeholder = "Select...",
  onPress
}: Props) {
  const isSelected = Boolean(value);

  return (
    <View className="flex-1">
      <Text className="text-base font-semibold text-[#111827] mb-2">
        {label}
      </Text>

      <TouchableOpacity
        onPress={onPress}
        activeOpacity={0.8}
        className="bg-white rounded-xl px-4 py-4 flex-row items-center justify-between border border-gray-200"
      >
        <Text
          className={`text-base ${
            isSelected ? "text-[#111827]" : "text-[#9CA3AF]"
          }`}
        >
          {isSelected ? value : placeholder}
        </Text>

        <ChevronDown size={20} color="#6B7280" />
      </TouchableOpacity>
    </View>
  );
}
