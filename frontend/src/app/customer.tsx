
import { useState } from "react";
import {
    View,
    Text,
    ScrollView,
    TextInput,
    Pressable,
    Alert,
    Image
} from "react-native";
import { router } from "expo-router";
import { logoutUser } from "@/services/authServices";

import productsData from "../data/products.json";




const products = productsData;

const handleLogout = async () => {
    try {
        await logoutUser();
        router.replace("/login");
    } catch (error: any) {
        Alert.alert("Logout Failed", error.message);
    }
};

type CartItem = (typeof products)[number] & {
    quantity: number;
};

export default function Customer() {
    const [search, setSearch] = useState("");
    const [cartItems, setCartItems] = useState<CartItem[]>([]);
    const [showCart, setShowCart] = useState(false);

    const filteredProducts = products.filter((product) =>
        product.name.toLowerCase().includes(search.toLowerCase())
    );

    const addToCart = (product: (typeof products)[number]) => {
        setCartItems((items) => {
            const existing = items.find((item) => item.id === product.id);

            if (existing) {
                return items.map((item) =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            }

            return [...items, { ...product, quantity: 1 }];
        });
    };

    const total = cartItems.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    return (
        <View className="flex-1 bg-gray-100">
            <View className="bg-blue-700 px-5 pt-12 pb-6">
                <Text className="text-white text-2xl font-bold">
                    AquaStore
                </Text>
                <Text className="text-blue-100 mt-1">
                    Welcome to your store
                </Text>
                <Pressable
                    onPress={handleLogout}
                    className="bg-white rounded-lg px-4 py-2 mt-3 self-end"
                >
                    <Text className="text-blue-700 font-bold">
                        Logout
                    </Text>
                </Pressable>

                <TextInput
                    placeholder="Search products..."
                    value={search}
                    onChangeText={setSearch}
                    className="bg-white rounded-xl px-4 py-3 mt-5"
                />

                <Pressable onPress={() => setShowCart(!showCart)}>
                    <Text className="text-white font-semibold mt-4">
                        🛒 My Cart ({cartItems.reduce((sum, item) => sum + item.quantity, 0)})
                    </Text>
                </Pressable>
            </View>


            {showCart && (
                <View className="bg-white mx-4 mt-4 p-4 rounded-xl">
                    <Text className="text-xl font-bold mb-3">My Cart</Text>

                    {cartItems.length === 0 ? (
                        <Text className="text-gray-500">Your cart is empty.</Text>
                    ) : (
                        cartItems.map((item) => (
                            <View
                                key={item.id}
                                className="flex-row justify-between mb-3"
                            >
                                <View className="flex-1">
                                    <Text className="font-semibold">{item.name}</Text>
                                    <Text className="text-gray-500">
                                        ₹{item.price} × {item.quantity}
                                    </Text>
                                </View>
                                <Text className="font-bold">
                                    ₹{item.price * item.quantity}
                                </Text>
                            </View>
                        ))
                    )}

                    <View className="border-t border-gray-200 pt-3 mt-2">
                        <Text className="text-lg font-bold">
                            Total: ₹{total}
                        </Text>

                        <Pressable
                            disabled={cartItems.length === 0}
                            onPress={() =>
                                router.push({
                                    pathname: "/checkout",
                                    params: {
                                        items: JSON.stringify(cartItems),
                                        total: String(total),
                                    },
                                })
                            }
                            className="bg-blue-600 rounded-lg p-3 mt-3 text-white text-center font-bold"
                        >Proceed to Checkout
                        </Pressable>
                    </View>
                </View>
            )}


            <ScrollView className="flex-1 px-4 py-5">

                <Text className="text-xl font-bold text-gray-800 mb-4">
                    Our Products
                </Text>

                {filteredProducts.map((product) => (
                    <View
                        key={product.id}
                        className="bg-white rounded-xl p-4 mb-4 "
                    >
                        <Image
                            source={{ uri: product.image }}
                            className="w-full h-48 rounded-lg mb-3"
                             resizeMode="cover"
                        />

                        <Text className="text-lg font-bold text-gray-800">
                            {product.name}
                        </Text>

                        <Text className="text-gray-500 mt-1">
                            {product.category}
                        </Text>

                        <Text className="text-blue-700 font-bold text-lg mt-2">
                            ₹{product.price}
                        </Text>

                        <Pressable
                            onPress={() => addToCart(product)}
                            className="bg-blue-600 rounded-lg py-3 mt-3"
                        >
                            <Text className="text-white text-center font-semibold">
                                Add to Cart
                            </Text>
                        </Pressable>
                    </View>
                ))}
            </ScrollView>
        </View>
    );
}
