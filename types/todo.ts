import type { Id } from "../convex/_generated/dataModel";

export type Todo = {
	id: string | Id<"todos">;
	title: string;
	isCompleted: boolean;
	createdAt: number;
};


