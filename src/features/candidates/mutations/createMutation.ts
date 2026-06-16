import { auth } from "@clerk/tanstack-react-start/server";
import { createServerFn } from "@tanstack/react-start";
import { candidates } from "../data.candidates";
import { candidateFormSchema } from "../schema";
import type { Candidate } from "../type.candidate";

export const createCandidate = createServerFn({ method: "POST" })
	.inputValidator(candidateFormSchema)
	.handler(async ({ data }: { data: unknown }): Promise<Candidate> => {
		const { isAuthenticated } = await auth();
		if (!isAuthenticated) {
			throw new Error("Unauthorized");
		}

		// Validate using schema
		const parsed = candidateFormSchema.parse(data);

		// Simulate server latency
		await new Promise((resolve) => setTimeout(resolve, 800));

		const newId = `cand-${String(candidates.length + 1).padStart(3, "0")}`;
		const newCandidate: Candidate = {
			id: newId,
			name: parsed.fullName,
			email: parsed.email,
			appliedRole: parsed.currentRole || "N/A",
			aiMatchScore: Math.floor(Math.random() * 41) + 60, // random match score 60-100
			interviewStatus: "To Review",
			dateApplied: new Date().toISOString().split("T")[0],
		};

		candidates.push(newCandidate);
		return newCandidate;
	});
