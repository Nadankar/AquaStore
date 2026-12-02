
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
import { registerUser } from "../services/authServices";


export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<"customer" | "dealer">("customer");
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    if (!name || !email || !password) {
      Alert.alert("Error", "Please fill all fields");
      return;
    }

    try {
      setLoading(true);
      await registerUser(name, email, password, role);

      Alert.alert(
        "Success",
        role === "dealer"
          ? "Registration successful. Await admin approval."
          : "Account created successfully!",
        [
          {
            text: "OK",
            onPress: () => router.replace("/"),
          },
        ]
      );
    } catch (error: any) {
      Alert.alert("Registration Failed", error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View className="flex-1 justify-center bg-white px-6">
      <Text className="text-3xl font-bold text-blue-700 mb-2">
        AquaStore
      </Text>
      <Text className="text-xl font-semibold mb-6">
        Create Account
      </Text>

      <TextInput
        placeholder="Full Name"
        value={name}
        onChangeText={setName}
        className="border border-gray-300 rounded-xl p-4 mb-4"
      />

      <TextInput
        placeholder="Email Address"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
        className="border border-gray-300 rounded-xl p-4 mb-4"
      />

      <TextInput
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        className="border border-gray-300 rounded-xl p-4 mb-5"
      />

      <Text className="font-semibold mb-3">Register as</Text>

      <View className="flex-row gap-3 mb-6">
        {(["customer", "dealer"] as const).map((item) => (
          <Pressable
            key={item}
            onPress={() => setRole(item)}
            className={`flex-1 p-4 rounded-xl border ${role === item
              ? "bg-blue-600 border-blue-600"
              : "border-gray-300"
              }`}
          >
            <Text
              className={`text-center font-semibold capitalize ${role === item ? "text-white" : "text-gray-700"
                }`}
            >
              {item}
            </Text>
          </Pressable>
        ))}
      </View>

      <Pressable
        onPress={handleRegister}
        disabled={loading}
        className="bg-blue-600 rounded-xl p-4 items-center"
      >
        {loading ? (
          <ActivityIndicator color="white" />
        ) : (
          <Text className="text-white font-bold">Create Account</Text>
        )}
      </Pressable>

      <Pressable onPress={() => router.push("/")} className="mt-5">
        <Text className="text-center text-gray-600">
          Already have an account? Login
        </Text>
      </Pressable>
    </View>
  );
}
