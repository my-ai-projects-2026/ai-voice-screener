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

export const candidates: Candidate[] = [
	{
		id: "cand-001",
		name: "Jordan Davids",
		email: "j.davids@email.com",
		appliedRole: "Senior UX Architect",
		aiMatchScore: 94,
		interviewStatus: "Shortlisted",
		dateApplied: "2023-10-24",
	},
	{
		id: "cand-002",
		name: "Sarah Mitchell",
		email: "s.mitchell@email.com",
		appliedRole: "Frontend Lead",
		aiMatchScore: 82,
		interviewStatus: "To Review",
		dateApplied: "2023-10-23",
	},
	{
		id: "cand-003",
		name: "Alex Lowenthall",
		email: "alex.l@web.com",
		appliedRole: "Product Manager",
		aiMatchScore: 45,
		interviewStatus: "Rejected",
		dateApplied: "2023-10-22",
	},
	{
		id: "cand-004",
		name: "Elena Kovic",
		email: "elena@tech-labs.io",
		appliedRole: "iOS Developer",
		aiMatchScore: 89,
		interviewStatus: "Shortlisted",
		dateApplied: "2023-10-22",
	},
	{
		id: "cand-005",
		name: "Marcus Chen",
		email: "m.chen@devco.io",
		appliedRole: "DevOps Engineer",
		aiMatchScore: 76,
		interviewStatus: "To Review",
		dateApplied: "2023-10-21",
	},
	{
		id: "cand-006",
		name: "Priya Sharma",
		email: "priya.s@cloud9.dev",
		appliedRole: "Cloud Architect",
		aiMatchScore: 91,
		interviewStatus: "Hired",
		dateApplied: "2023-10-20",
	},
	{
		id: "cand-007",
		name: "Oliver Bennett",
		email: "o.bennett@fintech.co",
		appliedRole: "Backend Engineer",
		aiMatchScore: 58,
		interviewStatus: "Pending",
		dateApplied: "2023-10-20",
	},
	{
		id: "cand-008",
		name: "Yuki Tanaka",
		email: "yuki.t@design.jp",
		appliedRole: "Product Designer",
		aiMatchScore: 87,
		interviewStatus: "Shortlisted",
		dateApplied: "2023-10-19",
	},
	{
		id: "cand-009",
		name: "Dominique Rivers",
		email: "d.rivers@talent.com",
		appliedRole: "Data Scientist",
		aiMatchScore: 33,
		interviewStatus: "Rejected",
		dateApplied: "2023-10-19",
	},
	{
		id: "cand-010",
		name: "Fatima Al-Hassan",
		email: "fatima@ml-labs.ai",
		appliedRole: "ML Engineer",
		aiMatchScore: 96,
		interviewStatus: "Hired",
		dateApplied: "2023-10-18",
	},
	{
		id: "cand-011",
		name: "Rafael Moreno",
		email: "r.moreno@startup.mx",
		appliedRole: "Full Stack Developer",
		aiMatchScore: 71,
		interviewStatus: "To Review",
		dateApplied: "2023-10-18",
	},
	{
		id: "cand-012",
		name: "Ingrid Larsson",
		email: "ingrid.l@nordic.se",
		appliedRole: "Security Analyst",
		aiMatchScore: 63,
		interviewStatus: "Pending",
		dateApplied: "2023-10-17",
	},
];
