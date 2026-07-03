import React, { useState } from "react";
import {
    StyleSheet,
    Text,
    View,
    TextInput,
    KeyboardAvoidingView,
    Platform,
    ActivityIndicator,
    Pressable,
    ScrollView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { Colors } from "@/constants/colors";
import { Ionicons } from "@expo/vector-icons";
import { Link } from "expo-router";
import { useAuth } from "@/contexts/AuthContexts";

const RegisterScreen = () => {
    const { signUp } = useAuth();
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);
    const [secureText, setSecureText] = useState(true);

    const handleRegister = async () => {
        try {
            if (!name || !email || !password) {
                setError("Please Filled All the Fields")
            }
            setError(null);
            setLoading(true);
            const err = await signUp(name, email, password)

        } catch (error) {
            setError((error as Error).message)
        }
        finally {
            setLoading(false)
        }
    }

    return (
        <SafeAreaView style={styles.container}>
            <KeyboardAvoidingView
                behavior={Platform.OS === "ios" ? "padding" : "height"}
                style={styles.keyboard}
            >
                <ScrollView
                    contentContainerStyle={styles.scrollContent}
                    keyboardShouldPersistTaps="handled"
                >
                    <View style={styles.header}>
                        <View style={styles.logoContainer}>
                            <Ionicons name="chatbubbles" size={36} color="#fff" />
                        </View>

                        <Text style={styles.title}>Create Account</Text>

                        <Text style={styles.subtitle}>
                            Sign Up to start Chatting
                        </Text>
                    </View>

                    {error && (
                        <View style={styles.errorContainer}>
                            <Text style={styles.errorText}>{error}</Text>
                        </View>
                    )}

                    <Text style={styles.label}>Name</Text>

                    <TextInput
                        value={name}
                        onChangeText={setName}
                        placeholder="Your Name"
                        placeholderTextColor={Colors.textMuted}
                        autoCapitalize="none"
                        autoCorrect={false}
                        style={styles.input}
                    />
                    <Text style={styles.label}>Email</Text>

                    <TextInput
                        value={email}
                        onChangeText={setEmail}
                        placeholder="you@example.com"
                        placeholderTextColor={Colors.textMuted}
                        keyboardType="email-address"
                        autoCapitalize="none"
                        autoCorrect={false}
                        style={styles.input}
                    />

                    <Text style={styles.label}>Password</Text>

                    <View style={styles.passwordContainer}>
                        <TextInput
                            value={password}
                            onChangeText={setPassword}
                            placeholder="Enter your password"
                            placeholderTextColor={Colors.textMuted}
                            secureTextEntry={secureText}
                            style={styles.passwordInput}
                        />

                        <Pressable
                            onPress={() => setSecureText(!secureText)}
                            style={styles.eyeButton}
                        >
                            <Ionicons
                                name={secureText ? "eye-off-outline" : "eye-outline"}
                                size={20}
                                color={Colors.textMuted}
                            />
                        </Pressable>
                    </View>

                    <Pressable
                        onPress={handleRegister}
                        disabled={loading}
                        style={({ pressed }) => [
                            styles.signInButton,
                            {
                                backgroundColor: pressed
                                    ? Colors.primaryDark
                                    : Colors.primary,
                                opacity: loading ? 0.7 : 1,
                            },
                        ]}
                    >
                        {loading ? (
                            <ActivityIndicator color="#fff" />
                        ) : (
                            <Text style={styles.signInButtonText}>Sign Up</Text>
                        )}
                    </Pressable>

                    <View style={styles.footer}>
                        <Text style={styles.footerText}>
                            Already have an account?{" "}
                        </Text>

                        <Link href="/(auth)/login" asChild>
                            <Pressable>
                                <Text style={styles.signUpText}>Sign In</Text>
                            </Pressable>
                        </Link>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
};

export default RegisterScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
    },
    keyboard: {
        flex: 1,
    },
    scrollContent: {
        flexGrow: 1,
        justifyContent: "center",
        padding: 24,
    },
    header: {
        alignItems: "center",
        marginBottom: 48,
    },
    logoContainer: {
        width: 72,
        height: 72,
        borderRadius: 20,
        backgroundColor: Colors.primary,
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 16,
    },
    title: {
        color: Colors.textPrimary,
        fontSize: 28,
        fontWeight: "700",
    },
    subtitle: {
        color: Colors.textSecondary,
        fontSize: 15,
        marginTop: 6,
    },
    errorContainer: {
        backgroundColor: Colors.errorMuted,
        padding: 12,
        borderRadius: 12,
        marginBottom: 16,
    },
    errorText: {
        color: Colors.error,
        fontSize: 14,
    },
    label: {
        color: Colors.textSecondary,
        fontSize: 13,
        fontWeight: "600",
        marginBottom: 6,
        marginLeft: 4,
    },
    input: {
        backgroundColor: Colors.card,
        borderWidth: 1,
        borderColor: Colors.border,
        borderRadius: 12,
        paddingHorizontal: 16,
        paddingVertical: 14,
        color: Colors.textPrimary,
        fontSize: 15,
        marginBottom: 16,
    },
    passwordContainer: {
        position: "relative",
        marginBottom: 24,
    },
    passwordInput: {
        backgroundColor: Colors.card,
        borderWidth: 1,
        borderColor: Colors.border,
        borderRadius: 12,
        paddingHorizontal: 16,
        paddingVertical: 14,
        paddingRight: 48,
        color: Colors.textPrimary,
        fontSize: 15,
    },
    eyeButton: {
        position: "absolute",
        right: 12,
        top: 0,
        bottom: 0,
        justifyContent: "center",
    },
    signInButton: {
        borderRadius: 12,
        paddingVertical: 15,
        alignItems: "center",
    },
    signInButtonText: {
        color: "#fff",
        fontSize: 16,
        fontWeight: "700",
    },
    footer: {
        flexDirection: "row",
        justifyContent: "center",
        marginTop: 24,
    },
    footerText: {
        color: Colors.textSecondary,
        fontSize: 14,
    },
    signUpText: {
        color: Colors.primaryLight,
        fontSize: 14,
        fontWeight: "600",
    },
});