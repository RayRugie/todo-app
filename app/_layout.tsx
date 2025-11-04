import React from "react";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { ConvexProvider, client } from "../lib/convex";
import { ThemeProvider } from "../contexts/ThemeContext";

export default function RootLayout() {
	return (
		<ConvexProvider client={client}>
			<ThemeProvider>
				<GestureHandlerRootView style={{ flex: 1 }}>
					<SafeAreaProvider>
						<StatusBar style="auto" />
						<Stack screenOptions={{ headerShown: false }} />
					</SafeAreaProvider>
				</GestureHandlerRootView>
			</ThemeProvider>
		</ConvexProvider>
	);
}
