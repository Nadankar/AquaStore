
import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  Alert,
  ActivityIndicator,
} from "react-native";
import { router } from "expo-router";
import { loginUser } from "@/services/authServices";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
  if (!email || !password) {
    Alert.alert("Error", "Please enter email and password");
    return;
  }

  try {
    setLoading(true);

    const result = await loginUser(email.trim(), password);

    if (result.profile.role === "admin") {
      router.replace("/admin");
    } else if (result.profile.role === "dealer") {
      router.replace("/dealer");
    } else {
      router.replace("/customer");
    }
  } catch (error: any) {
  console.log("AUTH ERROR CODE:", error.code);
  console.log("AUTH ERROR MESSAGE:", error.message);
  Alert.alert("Login Failed", error.message);
} finally {
    setLoading(false);
  }
};

  return (
    <View className="flex-1 justify-center bg-white px-6">
      <Text className="mb-2 text-3xl font-bold text-blue-700">
        AquaStore
      </Text>

      <Text className="mb-8 text-gray-500">
        Login to your account
      </Text>

      <Text className="mb-2 font-semibold">Email</Text>
      <TextInput
        className="mb-5 rounded-xl border border-gray-300 p-4"
        placeholder="Enter your email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <Text className="mb-2 font-semibold">Password</Text>
      <TextInput
        className="mb-6 rounded-xl border border-gray-300 p-4"
        placeholder="Enter your password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <Pressable
        className="items-center rounded-xl bg-blue-700 p-4"
        onPress={handleLogin}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="white" />
        ) : (
          <Text className="font-bold text-white">Login</Text>
        )}
      </Pressable>

      <Pressable
        className="mt-6 items-center"
        onPress={() => router.push("/register")}
      >
        <Text className="text-gray-600">
          Don't have an account?{" "}
          <Text className="font-bold text-blue-700">Register</Text>
        </Text>
      </Pressable>
    </View>
  );
}
