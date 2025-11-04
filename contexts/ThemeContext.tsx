import React, { createContext, useCallback, useContext, useEffect, useState, useMemo } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useQuery, useMutation } from "convex/react";
import { api } from "../convex/_generated/api";
import type { Todo } from "../types/todo";
import { lightTheme, darkTheme, type Theme } from "../styles/theme";

type FilterType = "all" | "active" | "completed";

type ThemeContextValue = {
	theme: Theme;
	isDark: boolean;
	setIsDark: (value: boolean) => void;
	todos: Todo[];
	filter: FilterType;
	setFilter: (filter: FilterType) => void;
	searchQuery: string;
	setSearchQuery: (query: string) => void;
	inputValue: string;
	setInputValue: (value: string) => void;
	addTodo: (title: string) => Promise<void>;
	toggleTodo: (id: string) => Promise<void>;
	updateTodo: (id: string, title: string) => Promise<void>;
	deleteTodo: (id: string) => Promise<void>;
	clearCompleted: () => Promise<void>;
	reorderTodos: (ids: string[]) => Promise<void>;
	activeCount: number;
	isLoading: boolean;
	error: string | null;
	clearError: () => void;
};

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);
const STORAGE_KEY = "theme:isDark";

export function ThemeProvider({ children }: { children: React.ReactNode }) {
	const [isDark, setIsDark] = useState(false);
	const [filter, setFilter] = useState<FilterType>("all");
	const [inputValue, setInputValue] = useState("");
	const [searchQuery, setSearchQuery] = useState("");
	const [error, setError] = useState<string | null>(null);

	// Convex queries and mutations
	const convexTodos = useQuery(api.todos.list) ?? [];
	const addMutation = useMutation(api.todos.add);
	const toggleMutation = useMutation(api.todos.toggle);
	const updateMutation = useMutation(api.todos.update);
	const deleteMutation = useMutation(api.todos.remove);
	const clearCompletedMutation = useMutation(api.todos.clearCompleted);
	const reorderMutation = useMutation(api.todos.reorder);
	const seedMutation = useMutation(api.todos.seedData);

	const theme = isDark ? darkTheme : lightTheme;

	// Load theme preference
	useEffect(() => {
		AsyncStorage.getItem(STORAGE_KEY).then((v) => {
			if (v != null) setIsDark(v === "true");
		});
	}, []);

	// Seed initial data if no todos exist
	useEffect(() => {
		if (convexTodos !== undefined && convexTodos.length === 0) {
			const seedData = async () => {
				try {
					await seedMutation({});
					console.log("Initial todos seeded successfully");
				} catch (err) {
					console.error("Failed to seed data:", err);
				}
			};
			seedData();
		}
	}, [convexTodos, seedMutation]);

	// Convert Convex todos to app format
	const todos: Todo[] = useMemo(() => {
		return convexTodos.map((todo) => ({
			id: todo._id,
			title: todo.title,
			isCompleted: todo.isCompleted,
			createdAt: todo.createdAt
		}));
	}, [convexTodos]);

	const isLoading = convexTodos === undefined;

	const setPersisted = useCallback((value: boolean) => {
		setIsDark(value);
		AsyncStorage.setItem(STORAGE_KEY, String(value)).catch(() => {});
	}, []);

	const addTodo = useCallback(
		async (title: string) => {
			if (!title.trim()) return;
			try {
				setError(null);
				await addMutation({ title });
				setInputValue("");
			} catch (err) {
				setError(err instanceof Error ? err.message : "Failed to add todo");
			}
		},
		[addMutation]
	);

	const toggleTodo = useCallback(
		async (id: string) => {
			try {
				setError(null);
				await toggleMutation({ id: id as any });
			} catch (err) {
				setError(err instanceof Error ? err.message : "Failed to toggle todo");
			}
		},
		[toggleMutation]
	);

	const updateTodo = useCallback(
		async (id: string, title: string) => {
			if (!title.trim()) return;
			try {
				setError(null);
				await updateMutation({ id: id as any, title });
			} catch (err) {
				setError(err instanceof Error ? err.message : "Failed to update todo");
			}
		},
		[updateMutation]
	);

	const deleteTodo = useCallback(
		async (id: string) => {
			try {
				setError(null);
				await deleteMutation({ id: id as any });
			} catch (err) {
				setError(err instanceof Error ? err.message : "Failed to delete todo");
			}
		},
		[deleteMutation]
	);

	const clearCompleted = useCallback(async () => {
		try {
			setError(null);
			await clearCompletedMutation({});
		} catch (err) {
			setError(err instanceof Error ? err.message : "Failed to clear completed todos");
		}
	}, [clearCompletedMutation]);

	// Clear error function
	const clearError = useCallback(() => {
		setError(null);
	}, []);

	const reorderTodos = useCallback(
		async (ids: string[]) => {
			try {
				setError(null);
				await reorderMutation({ ids: ids as any[] });
			} catch (err) {
				setError(err instanceof Error ? err.message : "Failed to reorder todos");
			}
		},
		[reorderMutation]
	);

	// Filter and search todos
	const getFilteredTodos = (): Todo[] => {
		let filtered = todos;

		// Apply filter
		switch (filter) {
			case "active":
				filtered = filtered.filter((t) => !t.isCompleted);
				break;
			case "completed":
				filtered = filtered.filter((t) => t.isCompleted);
				break;
			default:
				filtered = filtered;
		}

		// Apply search
		if (searchQuery.trim()) {
			const query = searchQuery.toLowerCase();
			filtered = filtered.filter((t) => t.title.toLowerCase().includes(query));
		}

		return filtered;
	};

	const filteredTodos = getFilteredTodos();
	const activeCount = todos.filter((t) => !t.isCompleted).length;

	return (
		<ThemeContext.Provider
			value={{
				theme,
				isDark,
				setIsDark: setPersisted,
				todos: filteredTodos,
				filter,
				setFilter,
				searchQuery,
				setSearchQuery,
				inputValue,
				setInputValue,
				addTodo,
				toggleTodo,
				updateTodo,
				deleteTodo,
				clearCompleted,
				reorderTodos,
				activeCount,
				isLoading,
				error,
				clearError
			}}
		>
			{children}
		</ThemeContext.Provider>
	);
}

export function useThemeContext() {
	const ctx = useContext(ThemeContext);
	if (!ctx) throw new Error("useThemeContext must be used within ThemeProvider");
	return ctx;
}
