import { Tabs } from "expo-router";
import BottomTabBar from "../components/ui/BottomTabBar";


export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{ headerShown: false }}
      tabBar={(props) => <BottomTabBar {...props} />}
    >
      <Tabs.Screen name="dashboard" />
      <Tabs.Screen name="quotations" />
      <Tabs.Screen name="leads" />
      <Tabs.Screen name="profile" />
    </Tabs>
  );
}

