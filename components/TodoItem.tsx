import React from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";
import { X } from "lucide-react-native";
import Animated, { useAnimatedStyle, withSpring } from "react-native-reanimated";
import type { Todo } from "../types/todo";
import { useThemeContext } from "../contexts/ThemeContext";
import Checkbox from "./Checkbox";

type Props = {
	todo: Todo;
	onDrag?: () => void;
};

export default function TodoItem({ todo, onDrag }: Props) {
	const { theme, toggleTodo, deleteTodo } = useThemeContext();

	const animatedStyle = useAnimatedStyle(() => {
		return {
			opacity: withSpring(1, { damping: 15 })
		};
	});

	return (
		<Animated.View style={[styles.container, { borderBottomColor: theme.border }, animatedStyle]}>
			<Checkbox checked={todo.isCompleted} onChange={() => toggleTodo(String(todo.id))} />
			<Text
				style={[
					styles.text,
					{
						color: todo.isCompleted ? theme.completedText : theme.text,
						textDecorationLine: todo.isCompleted ? "line-through" : "none"
					}
				]}
				accessibilityRole="text"
				accessibilityLabel={todo.isCompleted ? `Completed: ${todo.title}` : `Todo: ${todo.title}`}
			>
				{todo.title}
			</Text>
			<Pressable
				onPress={() => deleteTodo(String(todo.id))}
				style={styles.deleteButton}
				accessibilityRole="button"
				accessibilityLabel={`Delete ${todo.title}`}
			>
				<X size={18} />
			</Pressable>
		</Animated.View>
	);
}

const styles = StyleSheet.create({
	container: {
		flexDirection: "row",
		alignItems: "center",
		gap: 16,
		paddingVertical: 20,
		paddingHorizontal: 24,
		borderBottomWidth: 1
	},
	text: {
		flex: 1,
		fontSize: 16
	},
	deleteButton: {
		padding: 4,
		opacity: 0.5
	}
});
