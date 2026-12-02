
import { useState } from "react";
import {
    View,
    Text,
    TextInput,
    Pressable,
    ScrollView,
    Alert,
} from "react-native";
import { router } from "expo-router";

import { useLocalSearchParams } from "expo-router";
import { auth, db } from "../../firebase";
import {
  addDoc,
  collection,
  serverTimestamp,
} from "firebase/firestore";

export default function Checkout() {
    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [address, setAddress] = useState("");
    const [city, setCity] = useState("");
    const [pincode, setPincode] = useState("");
    const [message, setMessage] = useState("");

    const { items: itemsParam, total: totalParam } =
  useLocalSearchParams<{
    items?: string;
    total?: string;
  }>();

    const handleOrder = async () => {
  if (!name || !phone || !address || !city || !pincode) {
    setMessage("Please fill all delivery details.");
    return;
  }

  try {
    const user = auth.currentUser;

    if (!user) {
      setMessage("Please login before placing an order.");
      return;
    }

    const orderItems = JSON.parse(itemsParam || "[]");

    await addDoc(collection(db, "orders"), {
      userId: user.uid,
      customerName: name,
      customerEmail: user.email,
      phone,
      address,
      city,
      pincode,
      items: orderItems,
      totalAmount: Number(totalParam || 0),
      status: "pending",
      createdAt: serverTimestamp(),
    });

    setMessage("Order placed successfully!");
  } catch (error: any) {
    console.log("Order error:", error);
    setMessage(error.message || "Failed to place order.");
  }
};

    return (
        <ScrollView className="flex-1 bg-gray-100 px-5 pt-12">
            <Pressable onPress={() => router.back()}>
                <Text className="text-blue-700 font-semibold mb-5">← Back</Text>
            </Pressable>

            <Text className="text-2xl font-bold text-gray-900 mb-2">
                Checkout
            </Text>
            <Text className="text-gray-500 mb-6">
                Enter your delivery details
            </Text>

            <View className="bg-white rounded-xl p-5">
                <Text className="font-bold text-lg mb-4">
                    Delivery Address
                </Text>

                <TextInput
                    placeholder="Full Name"
                    value={name}
                    onChangeText={setName}
                    className="border border-gray-200 rounded-lg p-4 mb-3"
                />

                <TextInput
                    placeholder="Phone Number"
                    value={phone}
                    onChangeText={setPhone}
                    keyboardType="phone-pad"
                    className="border border-gray-200 rounded-lg p-4 mb-3"
                />

                <TextInput
                    placeholder="House / Street Address"
                    value={address}
                    onChangeText={setAddress}
                    multiline
                    className="border border-gray-200 rounded-lg p-4 mb-3"
                />

                <TextInput
                    placeholder="City"
                    value={city}
                    onChangeText={setCity}
                    className="border border-gray-200 rounded-lg p-4 mb-3"
                />

                <TextInput
                    placeholder="PIN Code"
                    value={pincode}
                    onChangeText={setPincode}
                    keyboardType="number-pad"
                    maxLength={6}
                    className="border border-gray-200 rounded-lg p-4"
                />
            </View>

            <Pressable
                onPress={handleOrder}
                className="bg-blue-700 rounded-xl p-4 mt-6 mb-10"
            >
                <Text className="text-white text-center font-bold text-lg">
                    Place Order
                </Text>
            </Pressable>
            {message !== "" && (
                <Text className="text-center text-blue-700 font-semibold mb-6">
                    {message}
                </Text>
            )}
        </ScrollView>
    );
}
