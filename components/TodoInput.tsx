import React from "react";
import { View, TextInput, StyleSheet } from "react-native";
import { useThemeContext } from "../contexts/ThemeContext";

export default function TodoInput() {
	const { theme, inputValue, setInputValue, addTodo } = useThemeContext();

	const handleKeyPress = (e: any) => {
		if (e.nativeEvent.key === "Enter") {
			addTodo(inputValue);
		}
	};

	return (
		<View style={[styles.container, { backgroundColor: theme.cardBg }]}>
			<View style={styles.inputWrapper}>
				<View
					style={[
						styles.placeholderCheckbox,
						{
							borderColor: theme.checkboxBorder
						}
					]}
				/>
				<TextInput
					placeholder="Create a new todo..."
					placeholderTextColor={theme.textSecondary}
					value={inputValue}
					onChangeText={setInputValue}
					onKeyPress={handleKeyPress}
					style={[styles.input, { color: theme.text }]}
					accessibilityLabel="Create a new todo"
				/>
			</View>
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		borderRadius: 5,
		paddingVertical: 20,
		paddingHorizontal: 24,
		marginBottom: 24
	},
	inputWrapper: {
		flexDirection: "row",
		alignItems: "center",
		gap: 16
	},
	placeholderCheckbox: {
		width: 24,
		height: 24,
		borderRadius: 12,
		borderWidth: 2,
		flexShrink: 0
	},
	input: {
		flex: 1,
		fontSize: 16
	}
});
