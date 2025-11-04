import React from "react";
import { View, TextInput, StyleSheet } from "react-native";
import { Search } from "lucide-react-native";
import { useThemeContext } from "../contexts/ThemeContext";

export default function SearchBar() {
	const { theme, searchQuery, setSearchQuery } = useThemeContext();

	return (
		<View style={[styles.container, { backgroundColor: theme.cardBg }]}>
			<Search size={20} style={styles.icon} />
			<TextInput
				placeholder="Search todos..."
				placeholderTextColor={theme.textSecondary}
				value={searchQuery}
				onChangeText={setSearchQuery}
				style={[styles.input, { color: theme.text }]}
				accessibilityLabel="Search todos"
			/>
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		flexDirection: "row",
		alignItems: "center",
		gap: 12,
		paddingHorizontal: 16,
		paddingVertical: 12,
		borderRadius: 8,
		marginBottom: 16
	},
	icon: {
		opacity: 0.6
	},
	input: {
		flex: 1,
		fontSize: 16
	}
});

