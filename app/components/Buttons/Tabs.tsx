import React, { useState } from "react";
import { Pressable, Text, View } from "react-native";

interface TabsProps {
  tabs: string[];
  onChange?: (active: string) => void;
}

const Tabs: React.FC<TabsProps> = ({ tabs, onChange }) => {
  const [active, setActive] = useState(tabs[0]);

  const handlePress = (tab: string) => {
    setActive(tab);
    onChange?.(tab);
  };

  return (
    <View className="mt-5">
      <View className="flex-row border-b border-gray-300 dark:border-gray-700">
        {tabs.map((tab) => (
          <Pressable
            key={tab}
            onPress={() => handlePress(tab)}
            className="flex-1 items-center"
          >
            <Text
              className={`px-2 pb-3 text-sm font-medium ${
                active === tab
                  ? "text-blue-600"
                  : "text-gray-500 dark:text-gray-400"
              }`}
            >
              {tab}
            </Text>
            {/* underline 50% width */}
    {active === tab && (
      <View className="w-[50%] h-[2px] bg-blue-600 rounded-full" />
    )}
          </Pressable>
        ))}
      </View>
    </View>
  );
};

export default Tabs;
