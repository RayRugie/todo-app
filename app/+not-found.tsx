import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function NotFound() {
	return (
		<View style={styles.container}>
			<Text style={styles.title}>404</Text>
			<Text style={styles.subtitle}>This screen does not exist.</Text>
		</View>
	);
}

const styles = StyleSheet.create({
	container: { flex: 1, alignItems: "center", justifyContent: "center" },
	title: { fontSize: 32, fontWeight: "700" },
	subtitle: { marginTop: 8, color: "#666" }
});


