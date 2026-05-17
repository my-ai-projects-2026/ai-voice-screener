export type InterviewStatus = "completed" | "in_progress" | "pending";

export interface InterviewRecord {
	id: string;
	candidateName: string;
	role: string;
	score: number | null; // 0-100, null if pending
	status: InterviewStatus;
	date: string; // ISO format
}
