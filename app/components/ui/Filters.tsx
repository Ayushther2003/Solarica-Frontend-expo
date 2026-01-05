import { ScrollView, Text, TouchableOpacity } from "react-native";

interface Props {
  filters: { id: string; label: string }[];
  activeFilter: string;
  setActiveFilter: (v: string) => void;
}

export default function Filters({ filters, activeFilter, setActiveFilter }: Props) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      className="mt-3 -mx-6 px-6 mb-3"
      contentContainerStyle={{ gap: 12 }}
    >
      {filters.map(filter => (
        <TouchableOpacity
          key={filter.id}
          onPress={() => setActiveFilter(filter.id)}
          className={`px-5 py-2.5 rounded-full ${
            activeFilter === filter.id
              ? "bg-gray-900"
              : "bg-white border border-gray-200"
          }`}
        >
          <Text
            className={`text-sm font-semibold ${
              activeFilter === filter.id ? "text-white" : "text-gray-700"
            }`}
          >
            {filter.label}
          </Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}
