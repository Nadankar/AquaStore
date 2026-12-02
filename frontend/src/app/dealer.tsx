
import { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  Pressable,
  Alert,
  Image
} from "react-native";
import { router } from "expo-router";
import { logoutUser } from "@/services/authServices";
import productsData from "../data/products.json";

const dealerProducts = productsData;


export default function Dealer() {
  const [cart, setCart] = useState<
    {
      id: string;
      name: string;
      dealerPrice: number;
      quantity: number;
    }[]
  >([]);

  const addProduct = (product: (typeof dealerProducts)[number]) => {
    setCart((previous) => {
      const existing = previous.find((item) => item.id === product.id);

      if (existing) {
        return previous.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...previous, { ...product, quantity: 1 }];
    });
  };

  const updateQuantity = (id: string, change: number) => {
    setCart((previous) =>
      previous
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + change }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const total = cart.reduce(
    (sum, item) => sum + item.dealerPrice * item.quantity,
    0
  );

  const handleLogout = async () => {
    try {
      await logoutUser();
      router.replace("/login");
    } catch (error: any) {
      Alert.alert("Logout Failed", error.message);
    }
  };

  const handleCheckout = () => {
    if (cart.length === 0) {
      Alert.alert("Empty Cart", "Please add products first.");
      return;
    }

    router.push({
      pathname: "/checkout",
      params: {
        items: JSON.stringify(cart),
        total: String(total),
      },
    });
  };

  return (
    <View className="flex-1 bg-gray-100">
      <View className="bg-blue-800 px-5 pt-12 pb-5">
        <Text className="text-white text-2xl font-bold">
          AquaStore Dealer
        </Text>

        <Text className="text-blue-100 mt-1">
          Wholesale Shopping
        </Text>

        <Pressable
          onPress={handleLogout}
          className="bg-white rounded-lg px-4 py-2 mt-3 self-end"
        >
          <Text className="text-blue-800 font-bold">
            Logout
          </Text>
        </Pressable>
      </View>

      <View className="bg-white rounded-xl p-4 mb-6">
          <Text className="text-xl font-bold mb-3">
            Dealer Order Summary
          </Text>

          <Text className="text-gray-600">
            Total Items: {cart.reduce(
              (sum, item) => sum + item.quantity, 0
            )}
          </Text>

          <Text className="text-xl font-bold text-blue-700 mt-3">
            Total: ₹{total}
          </Text>

          <Pressable
            onPress={handleCheckout}
            disabled={cart.length === 0}
            className={`rounded-lg p-4 mt-4 ${cart.length === 0 ? "bg-gray-400" : "bg-blue-700"
              }`}
          >
            <Text className="text-white text-center font-bold">
              Proceed to Checkout
            </Text>
          </Pressable>
        </View>

      <ScrollView className="flex-1 px-4 py-5">
        <Text className="text-xl font-bold mb-4">
          Available Products
        </Text>

        {dealerProducts.map((product) => {
          const selected = cart.find(
            (item) => item.id === product.id
          );

          return (
            <View
              key={product.id}
              className="bg-white rounded-xl p-4 mb-4"
            >
              <Image
                source={{ uri: product.image }}
                className="w-full h-48 rounded-lg mb-3"
                resizeMode="contain"
              />

              <Text className="text-lg font-bold">
                {product.name}
              </Text>

              <View className="flex-row items-center mt-2">
                <Text className="text-gray-400 line-through mr-2">
                  ₹{product.price}
                </Text>

                <Text className="text-blue-700 font-bold text-lg">
                  ₹{product.dealerPrice}
                </Text>
              </View>

              <Text className="text-green-600 text-sm mt-1">
                Dealer Wholesale Price
              </Text>

              {!selected ? (
                <Pressable
                  onPress={() => addProduct(product)}
                  className="bg-blue-600 rounded-lg p-3 mt-3"
                >
                  <Text className="text-white text-center font-semibold">
                    Add to Order
                  </Text>
                </Pressable>
              ) : (
                <View className="flex-row items-center justify-between mt-3">
                  <Pressable
                    onPress={() => updateQuantity(product.id, -1)}
                    className="bg-red-100 rounded-lg px-5 py-2"
                  >
                    <Text className="text-red-700 font-bold">−</Text>
                  </Pressable>

                  <Text className="font-bold text-lg">
                    {selected.quantity}
                  </Text>

                  <Pressable
                    onPress={() => addProduct(product)}
                    className="bg-green-100 rounded-lg px-5 py-2"
                  >
                    <Text className="text-green-700 font-bold">+</Text>
                  </Pressable>
                </View>
              )}
            </View>
          );
        })}

        
      </ScrollView>
    </View>
  );
}
