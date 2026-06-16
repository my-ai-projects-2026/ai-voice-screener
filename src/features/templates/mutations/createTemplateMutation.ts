import { auth } from "@clerk/tanstack-react-start/server";
import { createServerFn } from "@tanstack/react-start";
import { templates } from "../data.templates";
import { templateFormSchema } from "../schema";
import type { InterviewTemplate } from "../type.template";

export const createTemplate = createServerFn({ method: "POST" })
	.inputValidator(templateFormSchema)
	.handler(async ({ data }): Promise<InterviewTemplate> => {
		const { isAuthenticated } = await auth();
		if (!isAuthenticated) {
			throw new Error("Unauthorized");
		}

		// Validate using schema
		const parsed = templateFormSchema.parse(data);

		// Simulate server latency
		await new Promise((resolve) => setTimeout(resolve, 800));

		const newId = `temp-${String(templates.length + 1).padStart(3, "0")}`;
		const newTemplate: InterviewTemplate = {
			id: newId,
			title: parsed.title,
			category: parsed.category,
			description: parsed.description,
			questionsCount: parsed.questionsCount,
			durationMin: parsed.durationMin,
			createdAt: new Date().toISOString(),
			updatedAt: new Date().toISOString(),
		};

		templates.push(newTemplate);
		return newTemplate;
	});
