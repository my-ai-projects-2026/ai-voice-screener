export type TemplateCategory = "Technical" | "Standardized" | "Behavioral";

export interface InterviewTemplate {
	id: string;
	title: string;
	category: TemplateCategory;
	description: string;
	questionsCount: number;
	durationMin: number;
	createdAt: string;
	updatedAt: string;
}
