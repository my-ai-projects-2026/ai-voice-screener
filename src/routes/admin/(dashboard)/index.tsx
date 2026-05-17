import { createFileRoute } from "@tanstack/react-router";
import {
	CheckCircle2,
	Mic,
	MoreVertical,
	TrendingUp,
	Users,
} from "lucide-react";
import {
	CartesianGrid,
	Line,
	LineChart,
	ResponsiveContainer,
	Tooltip,
	XAxis,
	YAxis,
} from "recharts";
import {
	mockChartData,
	mockDashboardMetrics,
	mockRecentInterviews,
} from "@/data/dashboard";

export const Route = createFileRoute("/admin/(dashboard)/")({
	component: DashboardRoute,
});

function DashboardRoute() {
	const metrics = [
		{
			title: "Total Candidates",
			value: mockDashboardMetrics.totalCandidates.toLocaleString(),
			icon: Users,
			trend: "+12% from last month",
			color: "text-slate-600",
			bg: "bg-slate-100",
		},
		{
			title: "Active Interviews",
			value: mockDashboardMetrics.activeInterviews.toString(),
			icon: Mic,
			trend: "+2 since yesterday",
			color: "text-accent",
			bg: "bg-accent/10",
		},
		{
			title: "Completed Interviews",
			value: mockDashboardMetrics.completedInterviews.toLocaleString(),
			icon: CheckCircle2,
			trend: "+8% from last month",
			color: "text-secondary",
			bg: "bg-secondary/10",
		},
		{
			title: "Pass Rate",
			value: `${mockDashboardMetrics.passRate}%`,
			icon: TrendingUp,
			trend: "+3% from last month",
			color: "text-secondary",
			bg: "bg-secondary/10",
		},
	];

	return (
		<div className="space-y-6">
			{/* Header */}
			<div>
				<h1 className="text-3xl font-bold tracking-tight text-primary">
					Dashboard
				</h1>
				<p className="text-muted-foreground mt-2">
					Overview of your recruitment pipeline and AI screening performance.
				</p>
			</div>

			{/* KPI Cards */}
			<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
				{metrics.map((metric) => (
					<div
						key={metric.title}
						className="bg-card border border-border rounded-lg p-6 flex flex-col justify-between shadow-sm"
					>
						<div className="flex justify-between items-start">
							<div>
								<p className="text-xs font-semibold tracking-wide uppercase text-muted-foreground">
									{metric.title}
								</p>
								<p className="text-3xl font-bold mt-2 text-primary">
									{metric.value}
								</p>
							</div>
							<div className={`p-3 rounded-full ${metric.bg} ${metric.color}`}>
								<metric.icon className="w-5 h-5" />
							</div>
						</div>
						<p className="text-xs text-muted-foreground mt-4">{metric.trend}</p>
					</div>
				))}
			</div>

			{/* Charts & Tables Grid */}
			<div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
				{/* Chart */}
				<div className="bg-card border border-border rounded-lg p-6 lg:col-span-2 shadow-sm">
					<div className="mb-4">
						<h2 className="text-lg font-bold text-primary">Interview Volume</h2>
						<p className="text-xs text-muted-foreground">
							Last 7 days performance metrics
						</p>
					</div>
					<div className="h-[300px] w-full mt-6">
						<ResponsiveContainer width="100%" height="100%">
							<LineChart data={mockChartData}>
								<CartesianGrid
									strokeDasharray="3 3"
									stroke="#e2e8f0"
									vertical={false}
								/>
								<XAxis
									dataKey="date"
									stroke="#76777d"
									fontSize={11}
									tickLine={false}
									axisLine={false}
									dy={10}
								/>
								<YAxis
									stroke="#76777d"
									fontSize={11}
									tickLine={false}
									axisLine={false}
									dx={-10}
								/>
								<Tooltip
									contentStyle={{
										backgroundColor: "#ffffff",
										borderRadius: "8px",
										border: "1px solid #e2e8f0",
										boxShadow: "0 4px 6px -1px rgba(0,0,0,0.05)",
									}}
								/>
								<Line
									type="monotone"
									dataKey="interviews"
									stroke="#0F172A"
									strokeWidth={2}
									dot={{ r: 4, fill: "#fff", strokeWidth: 2 }}
									activeDot={{ r: 6 }}
								/>
								<Line
									type="monotone"
									dataKey="passed"
									stroke="#0D9488"
									strokeWidth={2}
									dot={{ r: 4, fill: "#fff", strokeWidth: 2 }}
									activeDot={{ r: 6 }}
								/>
							</LineChart>
						</ResponsiveContainer>
					</div>
				</div>

				{/* Data Table */}
				<div className="bg-card border border-border rounded-lg p-6 lg:col-span-1 overflow-hidden flex flex-col shadow-sm">
					<div className="flex justify-between items-center mb-6">
						<div>
							<h2 className="text-lg font-bold text-primary">
								Recent Screenings
							</h2>
							<p className="text-xs text-muted-foreground">
								Latest candidate evaluations
							</p>
						</div>
						<button
							type="button"
							className="text-primary text-xs font-semibold hover:underline"
						>
							View All
						</button>
					</div>

					<div className="overflow-auto flex-1">
						<table className="w-full text-left text-sm">
							<thead className="text-[10px] font-semibold tracking-wide uppercase text-muted-foreground border-b border-border">
								<tr>
									<th className="pb-3 font-semibold">Candidate</th>
									<th className="pb-3 font-semibold text-right">Score</th>
								</tr>
							</thead>
							<tbody>
								{mockRecentInterviews.slice(0, 5).map((interview) => (
									<tr
										key={interview.id}
										className="border-b border-border/50 last:border-0 hover:bg-muted/50 transition-colors group cursor-pointer"
									>
										<td className="py-4 h-[56px]">
											<div className="font-semibold text-primary">
												{interview.candidateName}
											</div>
											<div className="text-[11px] text-muted-foreground">
												{interview.role}
											</div>
										</td>
										<td className="py-4 h-[56px] text-right">
											{interview.score !== null ? (
												<div className="flex items-center justify-end gap-2">
													<span className="text-base font-bold text-primary">
														{interview.score}
													</span>
													<span
														className={`w-2 h-2 rounded-full ${
															interview.score >= 80
																? "bg-secondary" // Teal for high pass
																: interview.score >= 50
																	? "bg-primary"
																	: "bg-destructive"
														}`}
													/>
												</div>
											) : (
												<span className="inline-block px-2.5 py-1 text-[10px] font-semibold rounded-full bg-muted text-muted-foreground">
													{interview.status === "in_progress"
														? "Live"
														: "Pending"}
												</span>
											)}
										</td>
									</tr>
								))}
							</tbody>
						</table>
					</div>
				</div>
			</div>
		</div>
	);
}
