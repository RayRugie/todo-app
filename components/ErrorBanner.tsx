import React from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";
import { X } from "lucide-react-native";
import { useThemeContext } from "../contexts/ThemeContext";

type Props = {
	message: string;
	onDismiss: () => void;
};

export default function ErrorBanner({ message, onDismiss }: Props) {
	const { clearError } = useThemeContext();

	return (
		<View style={[styles.container, { backgroundColor: "#fee", borderColor: "#fcc" }]}>
			<Text style={[styles.text, { color: "#c33" }]} accessibilityRole="alert">
				{message}
			</Text>
			<Pressable onPress={() => { onDismiss(); clearError(); }} accessibilityRole="button" accessibilityLabel="Dismiss error">
				<X size={18} />
			</Pressable>
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		flexDirection: "row",
		alignItems: "center",
		justifyContent: "space-between",
		padding: 12,
		marginBottom: 16,
		borderRadius: 8,
		borderWidth: 1
	},
	text: {
		flex: 1,
		fontSize: 14,
		marginRight: 8
	}
});

