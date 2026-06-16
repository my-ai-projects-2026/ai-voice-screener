import * as z from "zod";

export const templateFormSchema = z.object({
	title: z.string().min(3, "Title must be at least 3 characters"),
	category: z.enum(["Technical", "Standardized", "Behavioral"]),
	description: z.string().min(10, "Description must be at least 10 characters"),
	questionsCount: z.coerce
		.number()
		.min(1, "Must have at least 1 question")
		.max(50, "Maximum of 50 questions"),
	durationMin: z.coerce
		.number()
		.min(1, "Must be at least 1 minute")
		.max(180, "Maximum of 180 minutes"),
});

export type TemplateFormValues = z.infer<typeof templateFormSchema>;
