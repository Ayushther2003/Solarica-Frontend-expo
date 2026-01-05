import { useRouter } from "expo-router";
import { LogOut } from "lucide-react-native";
import { Text, TouchableOpacity } from "react-native";

export default function LogoutButton() {
  const router = useRouter();

  const handleLogout = () => {
    // TODO: clear auth token / storage here if needed
    // await AsyncStorage.removeItem("token");

    router.replace("/auth/login");
  };

  return (
    <TouchableOpacity
      onPress={handleLogout}
      className="flex-row justify-center items-center mt-4 mb-8"
      activeOpacity={0.8}
    >
      <LogOut size={20} color="#64748b" />
      <Text className="text-slate-500 font-bold text-lg ml-2">
        Log Out
      </Text>
    </TouchableOpacity>
  );
}
