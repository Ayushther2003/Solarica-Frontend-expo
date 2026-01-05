import { Dimensions } from "react-native";

export const screenWidth = Dimensions.get("window").width;

export const chartConfig = {
  backgroundGradientFrom: "#ffffff",
  backgroundGradientTo: "#ffffff",
  decimalPlaces: 0,
  color: (opacity = 1) => `rgba(34, 197, 94, ${opacity})`,
  labelColor: () => "#94A3B8",
  propsForDots: {
    r: "5",
    strokeWidth: "2",
    stroke: "#22C55E",
  },
};
