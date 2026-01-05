// components/BankDetailsCard.tsx
import { Text, View } from "react-native";
import SectionCard from "./SectionCard";

type RowProps = {
  label: string;
  value: string;
  bold?: boolean;
};

export default function BankDetailsCard() {
  return (
    <SectionCard title="BANK DETAILS">
      <View className="mt-1">

        <Row label="BANK" value="HDFC Bank" />
        <Row label="A/C NO." value="50200022223344" bold />
        <Row label="IFSC" value="HDFC0001234" bold />

      </View>
    </SectionCard>
  );
}

const Row = ({ label, value, bold = false }: RowProps) => (
  <View className="flex-row justify-between py-3 border-b border-dashed border-slate-300">
    <Text className="text-slate-500">{label}</Text>
    <Text className={`${bold ? "font-bold" : "font-semibold"} text-slate-700`}>
      {value}
    </Text>
  </View>
);