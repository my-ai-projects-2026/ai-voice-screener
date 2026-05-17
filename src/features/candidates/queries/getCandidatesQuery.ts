import { queryOptions } from "@tanstack/react-query";
import { createServerFn } from "@tanstack/react-start";
import { candidates } from "../data.candidates";
import type { Candidate } from "../type.candidate";

interface CandidatesResponse {
	candidates: Candidate[];
	totalApplicants: number;
	toReview: number;
	avgScore: number;
	hiredThisMonth: number;
}

const fetchCandidates = createServerFn({ method: "GET" }).handler(
	async (): Promise<CandidatesResponse> => {
		await new Promise((resolve) => setTimeout(resolve, 1000));

		const data = candidates;
		const totalApplicants = candidates.length;
		const toReview = candidates.filter(
			(c) => c.interviewStatus === "To Review",
		).length;
		const avgScore = Math.round(
			candidates.reduce((s, c) => s + c.aiMatchScore, 0) / candidates.length,
		);
		const hiredThisMonth = candidates.filter(
			(c) => c.interviewStatus === "Hired",
		).length;

		return {
			candidates: data,
			totalApplicants,
			toReview,
			avgScore,
			hiredThisMonth,
		};
	},
);

export const getCandidatesQueryOptions = () =>
	queryOptions({
		queryKey: ["candidates"],
		queryFn: () => fetchCandidates(),
	});
