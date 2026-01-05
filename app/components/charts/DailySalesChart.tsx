import { Dimensions, Text, View } from "react-native";
import { LineChart } from "react-native-chart-kit";


const screenWidth = Dimensions.get("window").width;

export function DailySalesChart() {
  return (
    <View
      className="bg-white dark:bg-slate-900 rounded-2xl p-5 mb-5 border border-slate-200 dark:border-white/5"
    >
      {/* Header */}
      <View className="flex-row justify-between items-start mb-4">
        <View>
          <Text className="text-sm text-slate-500 dark:text-slate-400 font-semibold">
            Daily Sales Trends
          </Text>
          <Text className="text-2xl font-bold mt-1 text-slate-900 dark:text-white">
            +15%
            <Text className="text-sm font-normal text-slate-400">
              {" "}vs last week
            </Text>
          </Text>
        </View>
      </View>

      {/* Chart */}
      <LineChart
        data={{
          labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
          datasets: [
            {
              data: [20, 20, 60, 60, 40, 80, 70],
              strokeWidth: 3,
            },
          ],
        }}
        width={screenWidth - 64}
        height={160}
        bezier
        withDots
        withShadow
        withInnerLines={true}
        withOuterLines={false}
        withVerticalLines={false}
        withHorizontalLabels={false}
        chartConfig={{
    backgroundGradientFrom: "#ffffff",
    backgroundGradientTo: "#ffffff",

    color: () => "#38e07b",

    fillShadowGradient: "#38e07b",
    fillShadowGradientOpacity: 0.2,

    propsForDots: {
      r: "4",
      strokeWidth: "2",
      stroke: "#38e07b",
      fill: "#ffffff",
    },

    propsForBackgroundLines: {
      stroke: "#CBD5E1",
      strokeOpacity: 0.2,
    },
  }}
        style={{
          marginTop: 8,
        }}
      />
    </View>
  );
}
