import { Text, TouchableOpacity } from "react-native";

interface PrimaryButtonProps {
  loading: boolean;
  onPress: () => void;
  title: string;
}

export default function PrimaryButton({ loading, onPress, title }: PrimaryButtonProps) {
  return (
    <TouchableOpacity
      disabled={loading}
      onPress={onPress}
      className="bg-primary py-4 rounded-2xl items-center mt-4"
    >
      {/*{loading ? (
        <ActivityIndicator color="black" />
      ) : (
        <Text className="text-black font-semibold text-lg">{title}</Text>
      )}*/}

      <Text className="text-black font-semibold text-lg">{title}</Text>
    </TouchableOpacity>
  );
}
