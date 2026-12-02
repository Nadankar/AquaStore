
import { useEffect, useState } from "react";
import {
    View,
    Text,
    ScrollView,
    Pressable,
    ActivityIndicator,
} from "react-native";
import {
    collection,
    getDocs,
    doc,
    updateDoc,
    query,
    orderBy,
} from "firebase/firestore";
import { db } from "../../firebase";
import { router } from "expo-router";
import { logoutUser } from "@/services/authServices";
import { Alert } from "react-native";


type Order = {
    id: string;
    customerName: string;
    customerEmail: string;
    phone: string;
    address: string;
    city: string;
    pincode: string;
    items: {
        name: string;
        quantity: number;
        price: number;
    }[];
    totalAmount: number;
    status: string;
};

export default function Admin() {
    const [orders, setOrders] = useState<Order[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchOrders = async () => {
        try {
            const ordersQuery = query(
                collection(db, "orders"),
                orderBy("createdAt", "desc")
            );

            const snapshot = await getDocs(ordersQuery);

            const orderList = snapshot.docs.map((item) => ({
                id: item.id,
                ...item.data(),
            })) as Order[];

            setOrders(orderList);
        } catch (error) {
            console.log("Fetch orders error:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = async () => {
        try {
            await logoutUser();
            router.replace("/login");
        } catch (error: any) {
            Alert.alert("Logout Failed", error.message);
        }
    };

    useEffect(() => {
        fetchOrders();
    }, []);

    const updateStatus = async (id: string, status: string) => {
        try {
            await updateDoc(doc(db, "orders", id), { status });

            setOrders((previous) =>
                previous.map((order) =>
                    order.id === id ? { ...order, status } : order
                )
            );
        } catch (error) {
            console.log("Update status error:", error);
        }
    };

    if (loading) {
        return (
            <View className="flex-1 justify-center items-center bg-gray-100">
                <ActivityIndicator size="large" color="#2563eb" />
                <Text className="mt-3">Loading orders...</Text>
            </View>
        );
    }

    return (
        <View className="flex-1 bg-gray-100">
            <View className="bg-blue-800 px-5 pt-12 pb-6">
                <Text className="text-white text-2xl font-bold">
                    AquaStore Admin
                </Text>
                <Text className="text-blue-100 mt-1">
                    Order Management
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

            <ScrollView className="flex-1 px-4 py-5">
                <Text className="text-xl font-bold mb-4">
                    Total Orders: {orders.length}
                </Text>

                {orders.length === 0 ? (
                    <Text className="text-gray-500">No orders found.</Text>
                ) : (
                    orders.map((order) => (
                        <View
                            key={order.id}
                            className="bg-white rounded-xl p-4 mb-4"
                        >
                            <Text className="text-lg font-bold">
                                {order.customerName}
                            </Text>

                            <Text className="text-gray-500">
                                {order.customerEmail}
                            </Text>

                            <Text className="font-semibold mt-3">
                                Order ID: {order.id}
                            </Text>

                            {order.items?.map((item, index) => (
                                <Text key={index} className="text-gray-700 mt-2">
                                    {item.name} × {item.quantity} — ₹
                                    {item.price * item.quantity}
                                </Text>
                            ))}

                            <Text className="text-lg font-bold text-blue-700 mt-3">
                                Total: ₹{order.totalAmount}
                            </Text>

                            <Text className="text-gray-600 mt-2">
                                Delivery: {order.address}, {order.city} - {order.pincode}
                            </Text>

                            <Text className="font-semibold mt-3">
                                Status: {order.status.toUpperCase()}
                            </Text>

                            <View className="flex-row gap-3 mt-4">
                                <Pressable
                                    onPress={() => updateStatus(order.id, "approved")}
                                    className="flex-1 bg-green-600 rounded-lg p-3"
                                >
                                    <Text className="text-white text-center font-semibold">
                                        Approve
                                    </Text>
                                </Pressable>

                                <Pressable
                                    onPress={() => updateStatus(order.id, "rejected")}
                                    className="flex-1 bg-red-600 rounded-lg p-3"
                                >
                                    <Text className="text-white text-center font-semibold">
                                        Reject
                                    </Text>
                                </Pressable>
                            </View>
                        </View>
                    ))
                )}
            </ScrollView>
        </View>
    );
}
