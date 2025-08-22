// import React from "react";
// import { Button, Dimensions, StyleSheet, Text, TextInput, View } from "react-native";

import { useLoading } from "@/provider/loading_provider";
import { Link, router } from "expo-router";
import { useEffect } from "react";
import { Text, View } from "react-native";


export default function Index() {
    const { setIsLoading } = useLoading();
    useEffect(() => {
        setIsLoading(true);
        const timer = setTimeout(() => {
            // Navigate to the home tab after 2 seconds
            setIsLoading(false);
        }, 1500);
        return () => clearTimeout(timer); // Cleanup the timer on unmount
    }, []);
    const handleSingIn = () => {
        router.replace('/inside/(tabs)'); // Navigate to the home tab after sign in
        // Handle sign in logic here
    }
    return (<View
        style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#f5f5f5' }}>
        <Link href={'/login/login_screen'}> <Text> Open Login</Text> </Link>
        <Link href={'/inside'}> <Text>Open Tab View</Text></Link>
    </View>);
}
