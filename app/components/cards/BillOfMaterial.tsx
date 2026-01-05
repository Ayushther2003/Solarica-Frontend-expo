import ValidityCard from "@/app/components/cards/OfferValidity";
import { MaterialIcons } from "@expo/vector-icons";
import {
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";



export default function BillOfMaterial() {
  return (
    <View className="mb-24">
        {/* Title */}
        <View className="flex-row items-center gap-3">
          <View className="w-10 h-10 rounded-full bg-green-100 items-center justify-center">
            <MaterialIcons name="list-alt" size={22} color="#38e07b" />
          </View>

          <View>
            <Text className="text-xl font-bold text-gray-900 dark:text-white">
              Bill of Material
            </Text>
          </View>
        </View>

        {/* Add New */}
        <TouchableOpacity className="w-full flex-row items-center justify-center mt-4 py-3 border-2 border-dashed border-green-400 bg-green-50 rounded-xl">
          <MaterialIcons name="add-circle-outline" size={22} color="#38e07b" />
          <Text className="ml-2 font-semibold text-primary">
            Add New Item
          </Text>
        </TouchableOpacity>

        {/* ===== ITEM CARD 1 ===== */}
        <View className="mt-4 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
          <View className="flex-row justify-between items-start p-4 border-b border-gray-200 dark:border-gray-700">
            <View className="flex-row items-center space-x-3">
              <View className="w-8 h-8 rounded-full bg-gray-200 dark:bg-gray-700 items-center justify-center">
                <Text className="text-gray-600">1</Text>
              </View>

              <View>
                <Text className="font-bold text-gray-900 dark:text-white">
                  Solar PV Modules
                </Text>
                <Text className="text-xs text-gray-500">Item Name</Text>
              </View>
            </View>

            <TouchableOpacity>
              <MaterialIcons name="close" size={20} color="#6B7280" />
            </TouchableOpacity>
          </View>

          <View className="p-4 space-y-3">
            {/* Specification */}
            <View>
              <Text className="text-xs text-gray-500 uppercase mb-1">
                Specification
              </Text>

              <TextInput
                multiline
                defaultValue="Monocrystalline PERC, 540Wp"
                className="w-full bg-gray-100 dark:bg-gray-700 rounded-lg text-sm p-2 text-gray-800 dark:text-white"
              />
            </View>

            {/* Brand + Qty */}
            <View className="flex-row space-x-3">
              <View className="w-2/3">
                <Text className="text-xs text-gray-500 uppercase mb-1">
                  Make / Brand
                </Text>

                <TextInput
                  defaultValue="Waree / Adani"
                  className="h-10 px-3 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white"
                />
              </View>

              <View className="w-1/3">
                <Text className="text-xs text-gray-500 uppercase mb-1">
                  Qty
                </Text>

                <View className="h-10 bg-gray-100 dark:bg-gray-700 rounded-lg flex-row items-center justify-center">
                  <TextInput
                    defaultValue="6"
                    keyboardType="numeric"
                    className="text-center w-full text-gray-900 dark:text-white"
                  />
                </View>
              </View>
            </View>
          </View>
        </View>

        {/* Total */}
        <View className="mt-4 bg-green-50 dark:bg-green-900/20 p-4 rounded-xl flex-row justify-between items-center">
          <Text className="text-sm font-medium text-primary dark:text-green-200">
            Total Items Listed
          </Text>
          <Text className="font-bold text-lg text-green-600">3</Text>
        </View>

        <ValidityCard/>
    </View>
  );
}
