import { useMemo, useState } from "react";
import uuid from "react-native-uuid";
import type { Todo } from "../types/todo";

export function useTodos() {
	const [todos, setTodos] = useState<Todo[]>([]);

	function add(text: string) {
		setTodos((prev) => [{ id: String(uuid.v4()), text, completed: false, createdAt: Date.now() }, ...prev]);
	}

	function toggle(id: string) {
		setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));
	}

	function remove(id: string) {
		setTodos((prev) => prev.filter((t) => t.id !== id));
	}

	return useMemo(() => ({ todos, add, toggle, remove }), [todos]);
}


