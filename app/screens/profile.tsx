import {
  ArrowLeft,
  Mail,
  Pencil,
  Settings,
  User
} from "lucide-react-native";
import { useState } from "react";
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  View
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import LogoutButton from "../components/Buttons/LogoutButton";
import PrimaryButton from "../components/Buttons/PrimaryButton";
import ChangePasswordCard from "../components/cards/ChangePasswordCard";
import ProfileFieldInput from "../components/input/ProfileFieldInput";
import ProfileReadonlyField from "../components/input/ProfileReadonlyField";
import Badge from "../components/ui/Badge";

import { useSelector } from "react-redux";
import { RootState } from "../store/store";

export default function ProfileScreen() {
  const [loading, setLoading] = useState(false);

  // Get Logged in User from Redux
  const { user } = useSelector((state: RootState) => state.auth);

  const handleSave = () => {
    setLoading(true);
    console.log("Changes Saved Successfully");
  };

  return (
    <SafeAreaView edges={[]} className="flex-1 bg-white">

      {/* Background */}
      <View className="absolute -top-20 -right-20 w-[70%] h-[50%] bg-green-50 rounded-full blur-3xl opacity-60" />
      <View className="absolute top-[20%] -left-24 w-[60%] h-[40%] bg-green-50 rounded-full blur-3xl opacity-40" />

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={{ flex: 1 }}
      >

        {/* Header */}
        <View className="px-6 pb-3 mt-4 flex-row items-center justify-between">
          <Pressable className="w-10 h-10 items-center justify-center rounded-xl bg-white/60 border border-slate-100 shadow-sm">
            <ArrowLeft size={20} color="#475569" />
          </Pressable>

          <Text className="text-lg font-bold text-slate-900">My Profile</Text>

          <Pressable className="w-10 h-10 items-center justify-center rounded-xl bg-white/60 border border-slate-100 shadow-sm">
            <Settings size={20} color="#475569" />
          </Pressable>
        </View>

        {/* Content */}
        <ScrollView
          showsVerticalScrollIndicator={true}
          contentContainerStyle={{ paddingBottom: 40 }}
          className="px-6 flex-1"
        >

          {/* Avatar */}
          <View className="items-center mt-2 mb-6">
            <View className="relative mb-3">
              <View className="w-28 h-28 rounded-full p-1 bg-white ring-2 ring-green-100 shadow-xl overflow-hidden">
                <Image
                  source={{
                    uri:
                      user?.avatar ||
                      "https://cdn-icons-png.flaticon.com/512/149/149071.png",
                  }}
                  className="w-full h-full rounded-full"
                />
              </View>

              <Pressable className="absolute bottom-1 right-1 bg-primary p-2 rounded-full border-2 border-white">
                <Pencil size={16} color="#fff" />
              </Pressable>
            </View>

            <Text className="text-2xl font-bold text-slate-900">
              {user?.name || "User"}
            </Text>

            <Badge />
          </View>

          {/* Form */}
          <View className="mt-4">
            <ProfileFieldInput
              label="Full Name"
              icon={User}
              value={user?.name || "rahul"}
            />

            <ProfileFieldInput
              label="Email"
              icon={Mail}
              value={user?.email || "rahul@gmail.com"}
            />

            {/* Role */}
            <ProfileReadonlyField
              label="Position"
              value={user?.role || "Employee"}
            />

            <ChangePasswordCard />

            <PrimaryButton
              loading={loading}
              onPress={handleSave}
              title="Save Changes"
            />

            <LogoutButton />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
