export interface DashboardMetrics {
	totalCandidates: number;
	activeInterviews: number;
	completedInterviews: number;
	passRate: number; // percentage
}

export interface ChartDataPoint {
	date: string;
	interviews: number;
	passed: number;
}
