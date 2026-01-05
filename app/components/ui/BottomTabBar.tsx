import { BottomTabBarProps } from "@react-navigation/bottom-tabs";
import { Href, usePathname, useRouter } from "expo-router";
import { FileBarChart, FileText, LayoutDashboard, Users } from "lucide-react-native";
import { Pressable, Text, View } from "react-native";

type TabItem = {
  name: string;
  route: Href;
  icon: any;
};

const TABS: TabItem[] = [
  { name: "Dashboard", route: "/screens/dashboard", icon: LayoutDashboard },
  { name: "Quotes", route: "/screens/quotations/details", icon: FileText },
  { name: "Leads", route: "/screens/leads/details", icon: Users },
  { name: "Employee Report", route: "/screens/employeeReport", icon:FileBarChart },
];

export default function BottomTabBar(props: BottomTabBarProps) {
  const router = useRouter();
  const pathname = usePathname();

  return (
    <View className="absolute bottom-0 left-0 right-0 z-50 border-t border-gray-200 bg-white">
      <View className="flex-row h-14">
        {TABS.map(({ name, route, icon: Icon }) => {
          const isActive = pathname.startsWith(route.toString());

          return (
            <Pressable
              key={route.toString()}
              onPress={() => router.push(route)}
              className="flex-1 items-center justify-center"
            >
              <Icon size={20} color={isActive ? "#38e07b" : "#9CA3AF"} />
              <Text className={`text-xs mt-0.5 ${isActive ? "text-primary" : "text-gray-400"}`}>
                {name}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}
