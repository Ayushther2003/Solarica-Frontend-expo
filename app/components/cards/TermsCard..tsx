// components/TermsCard.tsx
import { Text, View } from "react-native";
import SectionCard from "./SectionCard";

export default function TermsCard() {
  return (
    <SectionCard title="TERMS & CONDITIONS">
      <View className="p-4">
        <Text className="text-slate-600 leading-6">
          1. Goods once sold will not be taken back.
          {"\n"}
          2. Payment: 100% advance.
        </Text>
      </View>
    </SectionCard>
  );
}
