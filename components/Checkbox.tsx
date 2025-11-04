import React from "react";
import { Pressable, View, StyleSheet } from "react-native";
import { Check } from "lucide-react-native";
import { useThemeContext } from "../contexts/ThemeContext";

type Props = {
	checked: boolean;
	onChange: () => void;
};

export default function Checkbox({ checked, onChange }: Props) {
	const { theme } = useThemeContext();

	return (
		<Pressable onPress={onChange} style={styles.container}>
			<View
				style={[
					styles.checkbox,
					{
						borderColor: checked ? theme.checkboxChecked : theme.checkboxBorder,
						backgroundColor: checked ? theme.checkboxChecked : "transparent"
					}
				]}
			>
				{checked && <Check size={14} strokeWidth={3} />}
			</View>
		</Pressable>
	);
}

const styles = StyleSheet.create({
	container: {
		flexShrink: 0
	},
	checkbox: {
		width: 24,
		height: 24,
		borderRadius: 12,
		borderWidth: 2,
		display: "flex",
		alignItems: "center",
		justifyContent: "center"
	}
});

