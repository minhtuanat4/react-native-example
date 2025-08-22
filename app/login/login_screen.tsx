import { router } from "expo-router";
import React from "react";

import { Button, Dimensions, StyleSheet, Text, TextInput, View } from "react-native";
export default function LoginScreenLayout() {
    const handleSingIn = () => {
        router.push('/login/password_screen'); // Navigate to the home tab after sign in

        // Handle sign in logic here
    }
    return (
        <View style={styles.container}>
            <View style={styles.form}></View>
            <Text style={styles.title}>Login</Text>
            <TextInput
                style={styles.input}

                placeholder="Phone"
                keyboardType="numeric"
                autoCapitalize="none"
            // underlineColorAndroid={"transparent"}
            />

            <Button title="Sign In" onPress={handleSingIn} />

        </View>
    );
}

const { width } = Dimensions.get("window");
const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#f5f5f5",
    },
    form: {
        width: width > 500 ? 400 : "90%",
        padding: 24,
        backgroundColor: "#fff",
        borderRadius: 8,
        elevation: 3,
        shadowColor: "#000",
        shadowOpacity: 0.1,
        shadowRadius: 10,
        shadowOffset: { width: 0, height: 2 },
    },
    title: {
        fontSize: 28,
        fontWeight: "bold",
        marginBottom: 24,
        textAlign: "center",
    },
    input: {
        height: 48,
        borderColor: "#ccc",
        borderWidth: 1,
        borderRadius: 6,
        marginBottom: 16,
        paddingHorizontal: 12,
        backgroundColor: "#fafafa",
    },
    inputContainer: {
        height: 48,
        flexDirection: "row",
        alignItems: "center",
        borderWidth: 1,
        borderRadius: 6,
        marginBottom: 16,
        paddingHorizontal: 12,
        paddingVertical: 4,
        backgroundColor: "#fafafa",
    },
    inputWithIcon: {
        flex: 1,
        paddingVertical: 4,

    },
    icon: { marginLeft: 8, paddingVertical: 8 }

});
