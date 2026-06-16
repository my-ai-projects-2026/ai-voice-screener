import * as z from "zod";

export const candidateFormSchema = z.object({
	fullName: z.string().min(1, "Full name is required"),
	email: z.email("Invalid email address"),
	phone: z.string().optional(),
	location: z.string().optional(),
	currentRole: z.string().optional(),
	yearsOfExperience: z.string().optional(),
	skills: z.array(z.string()).optional(),
	certCocClass1: z.boolean().optional(),
	certGmdss: z.boolean().optional(),
	certFireFighting: z.boolean().optional(),
	totalSeaTime: z.string().optional(),
});

export type CandidateFormValues = z.infer<typeof candidateFormSchema>;
