// components/SectionCard.tsx
import { Text, View } from "react-native";

export default function SectionCard({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <View className="bg-white rounded-2xl p-4 mb-4 border border-slate-200">
      <Text className="text-slate-600 font-semibold tracking-wider mb-3">
        {title}
      </Text>
      {children}
    </View>
  );
}
