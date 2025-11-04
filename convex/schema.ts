import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

const todos = defineTable({
	title: v.string(),
	isCompleted: v.boolean(),
	createdAt: v.number(),
	order: v.optional(v.number())
}).index("by_createdAt", ["createdAt"]);

export default defineSchema({
	todos
});


