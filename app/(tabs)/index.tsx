import React, { useEffect } from "react";
import { View, Text, ScrollView, Pressable, StyleSheet, ImageBackground, Animated as RNAnimated } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Sun, Moon } from "lucide-react-native";
import Animated, { useAnimatedStyle, withTiming } from "react-native-reanimated";
import { useThemeContext } from "../../contexts/ThemeContext";
import TodoInput from "../../components/TodoInput";
import TodoItem from "../../components/TodoItem";
import SearchBar from "../../components/SearchBar";
import EmptyState from "../../components/EmptyState";
import LoadingIndicator from "../../components/LoadingIndicator";
import ErrorBanner from "../../components/ErrorBanner";

export default function HomeScreen() {
	const {
		theme,
		isDark,
		setIsDark,
		todos,
		filter,
		setFilter,
		clearCompleted,
		activeCount,
		isLoading,
		error,
		setSearchQuery
	} = useThemeContext();

	const gradientColors: [string, string] = isDark ? ["#1a1a2e", "#16213e"] : ["#667eea", "#764ba2"];

	// Theme transition animation
	const themeAnimation = useAnimatedStyle(() => {
		return {
			opacity: withTiming(1, { duration: 300 })
		};
	}, [isDark]);

	// Clear error after 5 seconds
	useEffect(() => {
		if (error) {
			const timer = setTimeout(() => {
				setSearchQuery(""); // Clear error by resetting search (temporary fix)
			}, 5000);
			return () => clearTimeout(timer);
		}
	}, [error]);

		return (
		<Animated.View style={[styles.container, themeAnimation]}>
			{/* Background Image */}
			<ImageBackground
				source={{ uri: theme.bgImage }}
				style={styles.bgImage}
				imageStyle={styles.bgImageStyle}
			/>
			
			{/* Gradient Overlay */}
			<LinearGradient 
				colors={isDark ? [`rgba(26, 26, 46, 0.7)`, `rgba(22, 33, 62, 0.7)`] : [`rgba(102, 126, 234, 0.7)`, `rgba(118, 75, 162, 0.7)`]} 
				style={styles.gradient} 
				start={{ x: 0, y: 0 }} 
				end={{ x: 1, y: 1 }} 
			/>

			<ScrollView
				style={styles.content}
				contentContainerStyle={styles.contentContainer}
				accessibilityLabel="Todo list"
			>
				{/* Header */}
				<View style={styles.header}>
					<Text style={styles.title} accessibilityRole="header" numberOfLines={1}>
						TODO
					</Text>
					<Pressable
						onPress={() => setIsDark(!isDark)}
						style={styles.themeButton}
						accessibilityRole="button"
						accessibilityLabel={isDark ? "Switch to light theme" : "Switch to dark theme"}
					>
						{isDark ? <Sun size={26} color="#ffffff" /> : <Moon size={26} color="#ffffff" />}
					</Pressable>
				</View>

				{/* Input Box */}
				<TodoInput />

				{/* Search Bar */}
				{/* <SearchBar /> */}

				{/* Error Banner */}
				{error && <ErrorBanner message={error} onDismiss={() => {}} />}

				{/* Todo List Card */}
				<View style={[styles.card, { backgroundColor: theme.cardBg }]} accessibilityRole="list">
					{isLoading ? (
						<LoadingIndicator />
					) : todos.length > 0 ? (
						todos.map((todo) => <TodoItem key={todo.id} todo={todo} />)
					) : (
						<EmptyState message="No todos found" />
					)}

					{/* Footer */}
					{!isLoading && todos.length > 0 && (
						<View style={[styles.footer, { borderTopColor: theme.border }]}>
							<Text style={[styles.footerText, { color: theme.textSecondary }]} accessibilityLabel={`${activeCount} items left`}>
								{activeCount} items left
							</Text>

							<Pressable
								onPress={clearCompleted}
								accessibilityRole="button"
								accessibilityLabel="Clear completed todos"
							>
								<Text style={[styles.footerText, { color: theme.textSecondary }]}>Clear Completed</Text>
							</Pressable>
						</View>
					)}
				</View>

				{/* Filter Buttons Card */}
				{!isLoading && todos.length > 0 && (
					<View style={[styles.filterCard, { backgroundColor: "#ffffff" }]}>
						<View style={styles.filters} accessibilityRole="tablist">
							{(["all", "active", "completed"] as const).map((f) => (
								<Pressable
									key={f}
									onPress={() => setFilter(f)}
									accessibilityRole="tab"
									accessibilityState={{ selected: filter === f }}
									accessibilityLabel={`Filter ${f} todos`}
									style={{ flexShrink: 0 }}
								>
									<Text
										style={[
											styles.filterText,
											{
												color: filter === f ? theme.filterActive : theme.filterInactive,
												fontWeight: filter === f ? "700" : "400"
											}
										]}
										numberOfLines={1}
									>
										{f}
									</Text>
								</Pressable>
							))}
						</View>
					</View>
				)}

				{/* Drag and Drop Hint */}
				{todos.length > 0 && (
					<Text style={[styles.hint, { color: theme.textSecondary }]} accessibilityLabel="Drag and drop to reorder list">
						Drag and drop to reorder list
					</Text>
				)}
			</ScrollView>
		</Animated.View>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1
	},
	bgImage: {
		position: "absolute",
		top: 0,
		left: 0,
		right: 0,
		height: 300
	},
	bgImageStyle: {
		resizeMode: "cover"
	},
	gradient: {
		position: "absolute",
		top: 0,
		left: 0,
		right: 0,
		height: 300
	},
	content: {
		flex: 1
	},
	contentContainer: {
		maxWidth: 540,
		alignSelf: "center",
		width: "100%",
		paddingTop: 70,
		paddingHorizontal: 20,
		paddingBottom: 40
	},
	header: {
		flexDirection: "row",
		justifyContent: "space-between",
		alignItems: "center",
		marginBottom: 40,
		width: "100%",
		paddingRight: 0
	},
	title: {
		fontSize: 40,
		fontWeight: "700",
		color: "white",
		letterSpacing: 15,
		flexShrink: 0,
		includeFontPadding: false
	},
	themeButton: {
		padding: 8,
		tintColor: "#ffffff"
	},
	card: {
		borderRadius: 5,
		overflow: "hidden"
	},
	footer: {
		flexDirection: "row",
		justifyContent: "space-between",
		alignItems: "center",
		paddingVertical: 16,
		paddingHorizontal: 24,
		borderTopWidth: 1
	},
	footerText: {
		fontSize: 14
	},
	filterCard: {
		borderRadius: 5,
		paddingVertical: 16,
		paddingHorizontal: 24,
		marginTop: 16,
		alignItems: "center",
		justifyContent: "center"
	},
	filters: {
		flexDirection: "row",
		gap: 18,
		flexWrap: "nowrap"
	},
	filterText: {
		fontSize: 14,
		textTransform: "capitalize",
		flexShrink: 0,
		includeFontPadding: false
	},
	hint: {
		textAlign: "center",
		fontSize: 14,
		marginTop: 48
	}
});
