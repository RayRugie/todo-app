import React from "react";
import { Switch, View, Text, StyleSheet } from "react-native";
import { useTheme } from "../hooks/useTheme";

export default function ThemeToggle() {
	const { isDark, setIsDark } = useTheme();
	return (
		<View style={styles.container}>
			<Text style={styles.label}>{isDark ? "Dark" : "Light"}</Text>
			<Switch value={isDark} onValueChange={setIsDark} />
		</View>
	);
}

const styles = StyleSheet.create({
	container: { flexDirection: "row", alignItems: "center", gap: 12 },
	label: { fontSize: 16 }
});


