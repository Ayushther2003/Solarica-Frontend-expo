// components/AmountWordsCard.tsx
import { Text, View } from "react-native";
import SectionCard from "./SectionCard";

export default function AmountWordsCard() {
  return (
    <SectionCard title="AMOUNT IN WORDS">
      <View className="bg-slate-50 rounded-xl px-4 py-1 border border-slate-200">
        <View className="flex-row items-center">
          <Text className="text-slate-500">
            Calculated automatically based on grand total.
          </Text>
        </View>
      </View>
    </SectionCard>
  );
}
