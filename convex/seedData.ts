import { mutation } from "./_generated/server";

// Public mutation to seed data (can be called from the app)
export const seedData = mutation({
	args: {},
	handler: async (ctx) => {
		// Check if todos already exist
		const existingTodos = await ctx.db.query("todos").collect();
		if (existingTodos.length > 0) {
			return { message: "Todos already exist", count: existingTodos.length };
		}

		// Seed initial todos
		const initialTodos = [
			{ title: "Complete online JavaScript course", isCompleted: true, createdAt: Date.now(), order: Date.now() },
			{ title: "Jog around the park 3x", isCompleted: false, createdAt: Date.now() + 1, order: Date.now() + 1 },
			{ title: "10 minutes meditation", isCompleted: false, createdAt: Date.now() + 2, order: Date.now() + 2 },
			{ title: "Read for 1 hour", isCompleted: false, createdAt: Date.now() + 3, order: Date.now() + 3 },
			{ title: "Pick up groceries", isCompleted: false, createdAt: Date.now() + 4, order: Date.now() + 4 },
			{ title: "Complete Todo App on Frontend Mentor", isCompleted: false, createdAt: Date.now() + 5, order: Date.now() + 5 }
		];

		for (const todo of initialTodos) {
			await ctx.db.insert("todos", todo);
		}

		return { message: `Seeded ${initialTodos.length} todos`, count: initialTodos.length };
	}
});

