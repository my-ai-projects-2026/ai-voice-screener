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

// ─── Form Values for Create/Edit Candidate ────────────────────────────────────
export interface CandidateFormValues {
	// Personal Information
	fullName: string;
	email: string;
	phone: string;
	location: string;
	// Professional Details
	currentRole: string;
	yearsOfExperience: string;
	skills: string[];
	// Certifications & Sea Time
	certCocClass1: boolean;
	certGmdss: boolean;
	certFireFighting: boolean;
	totalSeaTime: string;
}
