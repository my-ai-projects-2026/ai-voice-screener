import type {
	ChartDataPoint,
	DashboardMetrics,
} from "../commons/types/dashboard";
import type { InterviewRecord } from "../commons/types/interview";

export const mockDashboardMetrics: DashboardMetrics = {
	totalCandidates: 1284,
	activeInterviews: 12,
	completedInterviews: 842,
	passRate: 68,
};

export const mockChartData: ChartDataPoint[] = [
	{ date: "Mon", interviews: 20, passed: 12 },
	{ date: "Tue", interviews: 25, passed: 15 },
	{ date: "Wed", interviews: 30, passed: 22 },
	{ date: "Thu", interviews: 18, passed: 10 },
	{ date: "Fri", interviews: 40, passed: 28 },
	{ date: "Sat", interviews: 15, passed: 8 },
	{ date: "Sun", interviews: 10, passed: 5 },
];

export const mockRecentInterviews: InterviewRecord[] = [
	{
		id: "int-001",
		candidateName: "Alex Mercer",
		role: "Chief Mate",
		score: 88,
		status: "completed",
		date: "2026-05-16T14:30:00Z",
	},
	{
		id: "int-002",
		candidateName: "Sarah Chen",
		role: "Second Engineer",
		score: 92,
		status: "completed",
		date: "2026-05-16T11:15:00Z",
	},
	{
		id: "int-003",
		candidateName: "Marcus Johnson",
		role: "Deck Cadet",
		score: null,
		status: "in_progress",
		date: "2026-05-17T09:00:00Z",
	},
	{
		id: "int-004",
		candidateName: "Elena Rodriguez",
		role: "Master Mariner",
		score: 95,
		status: "completed",
		date: "2026-05-15T16:45:00Z",
	},
	{
		id: "int-005",
		candidateName: "James Wilson",
		role: "OOW Navigation",
		score: 45,
		status: "completed",
		date: "2026-05-15T10:20:00Z",
	},
	{
		id: "int-006",
		candidateName: "David Kim",
		role: "Chief Engineer",
		score: null,
		status: "pending",
		date: "2026-05-18T08:30:00Z",
	},
];
