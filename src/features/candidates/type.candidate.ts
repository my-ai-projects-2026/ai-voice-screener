export type InterviewStatus =
	| "Shortlisted"
	| "To Review"
	| "Rejected"
	| "Hired"
	| "Pending";

export interface Candidate {
	id: string;
	name: string;
	email: string;
	appliedRole: string;
	aiMatchScore: number;
	interviewStatus: InterviewStatus;
	dateApplied: string;
}

export const STATUS_OPTIONS: Array<InterviewStatus | "All"> = [
	"All",
	"Shortlisted",
	"To Review",
	"Rejected",
	"Hired",
	"Pending",
];
