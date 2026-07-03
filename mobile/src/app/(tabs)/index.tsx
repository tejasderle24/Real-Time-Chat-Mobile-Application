import React from "react";
import {
    StyleSheet,
    Text,
    View,
    Pressable,
    ScrollView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { authClient } from "@/utils/auth-client";
import { useAuth } from "@/contexts/AuthContexts";

const HomeScreen = () => {
    const { data } = authClient.useSession();
    const { signOut } = useAuth();

    const user = data?.user;

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar style="dark" />
            <View>
                <Text>Session Data</Text>
                <Text >
                    {JSON.stringify(user, null, 2)}
                </Text>
            </View>

            <Pressable
                style={({ pressed }) => [
                    styles.button,
                    pressed && styles.buttonPressed,
                ]}
                onPress={signOut}
            >
                <Text style={styles.buttonText}>Sign Out</Text>
            </Pressable>
        </SafeAreaView>
    );
};

export default HomeScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F4F7FB",
    },

    cardTitle: {
        fontSize: 18,
        fontWeight: "700",
        marginBottom: 16,
        color: "#111827",
    },
    row: {
        marginBottom: 14,
    },
    label: {
        fontSize: 13,
        color: "#6B7280",
        marginBottom: 4,
    },
    value: {
        fontSize: 16,
        fontWeight: "600",
        color: "#111827",
    },
    json: {
        fontFamily: "monospace",
        fontSize: 13,
        color: "#374151",
        lineHeight: 20,
    },
    button: {
        backgroundColor: "#EF4444",
        paddingVertical: 16,
        borderRadius: 14,
        alignItems: "center",
        marginTop: 10,
    },
    buttonPressed: {
        opacity: 0.8,
    },
    buttonText: {
        color: "#FFF",
        fontSize: 16,
        fontWeight: "700",
    },
});