
import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  Alert,
} from "react-native";
import { router } from "expo-router";
import { loginUser } from "../services/authServices";



export default function HomeScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email.trim() || !password) {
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
      Alert.alert("Login Failed", error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View className="flex-1 bg-sky-50 justify-center px-6">
      <View className="items-center mb-10">
        <Text className="text-5xl mb-3">💧</Text>
        <Text className="text-4xl font-bold text-sky-700">
          AquaStore
        </Text>
        <Text className="text-gray-500 mt-2 text-base">
          Pure Water. Healthy Life.
        </Text>
      </View>

      <View className="bg-white rounded-3xl p-6 shadow-sm">
        <Text className="text-2xl font-bold text-gray-800 mb-2">
          Welcome Back!
        </Text>

        <Text className="text-gray-500 mb-6">
          Login to your AquaStore account
        </Text>

        <Text className="text-gray-700 font-semibold mb-2">
          Email Address
        </Text>

        <TextInput
          className="border border-gray-200 rounded-xl px-4 py-4 mb-5 text-gray-800"
          placeholder="Enter your email"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <Text className="text-gray-700 font-semibold mb-2">
          Password
        </Text>

        <TextInput
          className="border border-gray-200 rounded-xl px-4 py-4 mb-6 text-gray-800"
          placeholder="Enter your password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        <Pressable
          onPress={handleLogin}
          disabled={loading}
          className="bg-sky-600 rounded-xl py-4 items-center"
        >
          <Text className="text-white font-bold text-base">
            {loading ? "Logging in..." : "Login"}
          </Text>
        </Pressable>

        <View className="flex-row justify-center mt-6">
          <Text className="text-gray-500">
            Don't have an account?{" "}
          </Text>

          <Pressable onPress={() => router.push("/register")}>
            <Text className="text-sky-700 font-bold">
              Register
            </Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
};
