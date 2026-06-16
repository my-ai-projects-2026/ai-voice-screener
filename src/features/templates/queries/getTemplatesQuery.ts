import { queryOptions } from "@tanstack/react-query";
import { createServerFn } from "@tanstack/react-start";
import { templates } from "../data.templates";
import type { InterviewTemplate } from "../type.template";

interface TemplatesResponse {
	templates: InterviewTemplate[];
	totalTemplates: number;
	avgDuration: number;
	mostUsed: string;
}

const fetchTemplates = createServerFn({ method: "GET" }).handler(
	async (): Promise<TemplatesResponse> => {
		// Simulate latency
		await new Promise((resolve) => setTimeout(resolve, 600));

		const totalTemplates = templates.length;
		const sumDuration = templates.reduce((acc, t) => acc + t.durationMin, 0);
		const avgDuration =
			totalTemplates > 0 ? Math.round(sumDuration / totalTemplates) : 0;

		return {
			templates: [...templates].sort((a, b) =>
				b.updatedAt.localeCompare(a.updatedAt),
			),
			totalTemplates,
			avgDuration,
			mostUsed: "Full Stack",
		};
	},
);

export const getTemplatesQueryOptions = () =>
	queryOptions({
		queryKey: ["templates"],
		queryFn: () => fetchTemplates(),
	});
