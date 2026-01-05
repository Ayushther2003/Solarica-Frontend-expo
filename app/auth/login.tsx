import PrimaryButton from "@/app/components/Buttons/PrimaryButton";
import InputField from "@/app/components/input/Input";
import PasswordInput from "../components/input/PasswordInput";

import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Alert, Image, KeyboardAvoidingView, Platform, Text, View } from "react-native";
import { useDispatch } from "react-redux";
import { loginUser } from "../store/slices/authSlice";
import { AppDispatch } from "../store/store";

export default function LoginScreen() {
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [emailFocus, setEmailFocus] = useState(false);
  const [passwordFocus, setPasswordFocus] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert("Validation Error", "Email & password are required");
      return;
    }

    try {
      setLoading(true);

      const result: any = await dispatch(
        loginUser({ email, password })
      ).unwrap();

      Alert.alert("Success", "Login Successful!");

      // 🚀 Correct Expo Router navigation
      router.replace("/screens/dashboard");
    } catch (error: any) {
      Alert.alert(
        "Login Failed",
        error?.message || "Invalid credentials"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      className="flex-1 bg-white px-6 pt-12"
    >
      {/* Header */}
      <View className="items-center mb-6">
        <View className="w-14 h-14 rounded-2xl bg-green-50 items-center justify-center mb-4">
          <Ionicons name="leaf" size={28} color="#22C55E" />
        </View>

        <Text className="text-2xl font-bold text-text-main">Solarica Nexus</Text>
        <Text className="text-text-muted mt-1">
          Powering your sales pipeline
        </Text>
      </View>

      {/* Image */}
      <View className="items-center mb-8">
        <Image
          source={require("../../assets/images/solar-panel.png")}
          className="w-72 h-48 rounded-[16px]"
          resizeMode="cover"
        />
      </View>

      {/* Email */}
      <InputField
        label="Email Address"
        placeholder="sales@solarica.com"
        value={email}
        icon="mail-outline"
        focused={emailFocus}
        onChangeText={setEmail}
        onFocus={() => setEmailFocus(true)}
        onBlur={() => setEmailFocus(false)}
      />

      {/* Password */}
      <PasswordInput
        label="Password"
        value={password}
        onChangeText={setPassword}
        focused={passwordFocus}
        showPassword={showPassword}
        setShowPassword={setShowPassword}
        onFocus={() => setPasswordFocus(true)}
        onBlur={() => setPasswordFocus(false)}
      />

      {/* Login Button */}
      <PrimaryButton
        loading={loading}
        onPress={handleLogin}
        title="Login to Dashboard →"
      />

      {/* Footer */}
      <View className="items-center mt-2">
        <Text className="text-text-muted">
          Need an account?{" "}
          <Text className="text-primary font-semibold">Contact Admin</Text>
        </Text>
      </View>
    </KeyboardAvoidingView>
  );
}
