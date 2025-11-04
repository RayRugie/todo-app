import { v } from "convex/values";
import { query, mutation } from "./_generated/server";

export const list = query({
	args: {},
	handler: async (ctx) => {
		return await ctx.db.query("todos").order("desc").collect();
	}
});

export const add = mutation({
	args: { title: v.string() },
	handler: async (ctx, args) => {
		const id = await ctx.db.insert("todos", {
			title: args.title.trim(),
			isCompleted: false,
			createdAt: Date.now(),
			order: Date.now()
		});
		return id;
	}
});

export const toggle = mutation({
	args: { id: v.id("todos") },
	handler: async (ctx, args) => {
		const todo = await ctx.db.get(args.id);
		if (!todo) throw new Error("Todo not found");
		await ctx.db.patch(args.id, { isCompleted: !todo.isCompleted });
	}
});

export const update = mutation({
	args: { id: v.id("todos"), title: v.string() },
	handler: async (ctx, args) => {
		await ctx.db.patch(args.id, { title: args.title.trim() });
	}
});

export const remove = mutation({
	args: { id: v.id("todos") },
	handler: async (ctx, args) => {
		await ctx.db.delete(args.id);
	}
});

export const reorder = mutation({
	args: { ids: v.array(v.id("todos")) },
	handler: async (ctx, args) => {
		for (let i = 0; i < args.ids.length; i++) {
			await ctx.db.patch(args.ids[i], { order: Date.now() + i });
		}
	}
});

export const clearCompleted = mutation({
	args: {},
	handler: async (ctx) => {
		const completed = await ctx.db.query("todos").filter((q) => q.eq(q.field("isCompleted"), true)).collect();
		for (const todo of completed) {
			await ctx.db.delete(todo._id);
		}
		return completed.length;
	}
});
