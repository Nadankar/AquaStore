
import { useState } from "react";
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    ScrollView,
    Alert,
} from "react-native";

import * as ImagePicker from "expo-image-picker";
import { Image } from "react-native";

export default function InstagramScreen() {
    const [productName, setProductName] = useState("");
    const [details, setDetails] = useState("");
    const [caption, setCaption] = useState("");

    const [image, setImage] = useState<string | null>(null);

    const handleGenerateCaption = async () => {
        if (!productName.trim()) {
            Alert.alert("Required", "Enter a product name");
            return;
        }

        try {
            const response = await fetch(
                "http://localhost:5000/api/generate-caption",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({ productName, details }),
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || "Caption generation failed");
            }

            setCaption(data.caption);
        } catch (error: any) {
            Alert.alert("Error", error.message);
        }
    };

    const pickImage = async () => {
        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ["images"],
            allowsEditing: true,
            quality: 0.8,
        });

        if (!result.canceled) {
            setImage(result.assets[0].uri);
        }
    };

    return (
        <ScrollView className="flex-1 bg-gray-50 p-5">
            <Text className="text-2xl font-bold text-gray-900">
                AI Instagram Studio
            </Text>

            <Text className="text-gray-500 mt-2 mb-6">
                Create promotional content for AquaStore.
            </Text>

            <Text className="font-semibold mb-2">Product Name</Text>
            <TextInput
                className="bg-white border border-gray-200 rounded-xl p-4 mb-4"
                placeholder="e.g. RO Water Purifier"
                value={productName}
                onChangeText={setProductName}
            />

            <Text className="font-semibold mb-2">Product Details</Text>
            <TextInput
                className="bg-white border border-gray-200 rounded-xl p-4 mb-5"
                placeholder="Enter product benefits..."
                value={details}
                onChangeText={setDetails}
                multiline
            />

            <Text className="font-semibold mb-2">Product Image</Text>

            <TouchableOpacity
                className="bg-gray-200 rounded-xl p-4 mb-4"
                onPress={pickImage}
            >
                <Text className="text-center font-semibold">
                    Choose Product Image
                </Text>
            </TouchableOpacity>

            {image && (
                <Image
                    source={{ uri: image }}
                    className="w-full h-56 rounded-xl mb-5"
                    resizeMode="contain"
                />
            )}

            <TouchableOpacity
                className="bg-blue-600 rounded-xl p-4"
                onPress={handleGenerateCaption}
            >
                <Text className="text-white text-center font-bold">
                    Generate AI Caption
                </Text>
            </TouchableOpacity>

            {caption ? (
                <View className="bg-white rounded-xl p-4 mt-6">
                    <Text className="font-bold text-lg mb-3">
                        Generated Caption
                    </Text>
                    <TextInput
                        className="bg-gray-50 border border-gray-200 rounded-xl p-3 text-gray-700"
                        value={caption}
                        onChangeText={setCaption}
                        multiline
                        textAlignVertical="top"
                    />
                </View>
            ) : null}
        </ScrollView>
    );
}
