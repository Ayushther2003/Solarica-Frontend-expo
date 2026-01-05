import { Plus } from "lucide-react-native";
import { TouchableOpacity } from "react-native";

export default function FloatingButton({ onPress }: { onPress: () => void }) {
  return (
    <TouchableOpacity
      className="absolute bottom-20 right-4 w-16 h-16 bg-primary rounded-full items-center justify-center shadow-lg"
      style={{
        shadowColor: "#059669",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
      }}
      onPress={onPress}
    >
      <Plus size={28} color="black" />
    </TouchableOpacity>
  );
}
