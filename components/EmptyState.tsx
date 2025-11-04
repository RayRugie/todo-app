import React from "react";
import { View, Text, StyleSheet } from "react-native";

type Props = { message?: string };

export default function EmptyState({ message = "No todos yet." }: Props) {
	return (
		<View style={styles.container}>
			<Text style={styles.text}>{message}</Text>
		</View>
	);
}

const styles = StyleSheet.create({
	container: { paddingVertical: 24, alignItems: "center" },
	text: { color: "#666" }
});


