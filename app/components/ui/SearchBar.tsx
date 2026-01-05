import { Search, SlidersHorizontal } from "lucide-react-native";
import { TextInput, TouchableOpacity, View } from "react-native";

interface Props {
  searchQuery: string;
  setSearchQuery: (v: string) => void;
}

export default function SearchBar({ searchQuery, setSearchQuery }: Props) {
  return (
    <View className="flex-row items-center gap-3 mt-4">
      <View className="flex-1 flex-row items-center bg-gray-100 border border-gray-300 rounded-xl px-4 py-1">
        <Search size={20} color="#9CA3AF" />
        <TextInput
          placeholder="Search companies or contacts..."
          placeholderTextColor="#9CA3AF"
          value={searchQuery}
          onChangeText={setSearchQuery}
          className="flex-1 ml-3 text-base text-gray-900"
        />

      <TouchableOpacity className="w-12 h-12 bg-gray-100 rounded-xl items-center justify-center">
        <SlidersHorizontal size={20} color="#374151" />
      </TouchableOpacity>
      </View>
    </View>
  );
}
