import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import type { ColumnDef } from "@tanstack/react-table";
import {
	CheckCircle2,
	ChevronDown,
	Clock,
	Eye,
	Filter,
	ListFilter,
	MoreVertical,
	Plus,
	Star,
	Trash2,
	TrendingUp,
} from "lucide-react";
import { useState } from "react";
import { KpiCard, ScoreCell, StatusBadge } from "#/features/candidates";
import { DataTable } from "@/components/shared/DataTable";
import { Button } from "@/components/ui/button";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { getCandidatesQueryOptions } from "@/features/candidates/queries/getCandidatesQuery";
import {
	type Candidate,
	type InterviewStatus,
	STATUS_OPTIONS,
} from "@/features/candidates/type.candidate";
import { formatDate, getInitials } from "@/lib/helper";

export const Route = createFileRoute("/admin/candidates/")({
	component: CandidatesRoute,
	loader: ({ context }) =>
		context.queryClient.ensureQueryData(getCandidatesQueryOptions()),
});

// ─── helpers ────────────────────────────────────────────────────────────────

function getAvatarColors(name: string): { bg: string; text: string } {
	const palette: Array<{ bg: string; text: string }> = [
		{ bg: "bg-[#dae2fd]", text: "text-[#131b2e]" },
		{ bg: "bg-[#86f2e4]", text: "text-[#006f66]" },
		{ bg: "bg-[#213145]", text: "text-white" },
		{ bg: "bg-[#eff4ff]", text: "text-[#0F172A]" },
		{ bg: "bg-[#6bd8cb]", text: "text-[#00201d]" },
	];
	const idx = name.charCodeAt(0) % palette.length;
	return palette[idx];
}

// ─── filter ────────────────────────────────────────────────────────────────

function filterCandidates(
	candidates: Candidate[],
	statusFilter: InterviewStatus | "All",
	scoreFilter: string,
) {
	return candidates.filter((c) => {
		const statusOk =
			statusFilter === "All" || c.interviewStatus === statusFilter;
		const scoreOk =
			scoreFilter === "All"
				? true
				: scoreFilter === "80-100"
					? c.aiMatchScore >= 80
					: scoreFilter === "50-79"
						? c.aiMatchScore >= 50 && c.aiMatchScore < 80
						: c.aiMatchScore < 50;
		return statusOk && scoreOk;
	});
}

// ─── columns ────────────────────────────────────────────────────────────────

const columns: ColumnDef<Candidate>[] = [
	{
		id: "candidate",
		header: "Candidate Name",
		cell: ({ row }) => {
			const c = row.original;
			const { bg, text } = getAvatarColors(c.name);
			return (
				<div className="flex items-center gap-3">
					<div
						className={`w-9 h-9 shrink-0 rounded-full ${bg} ${text} flex items-center justify-center text-xs font-bold`}
					>
						{getInitials(c.name)}
					</div>
					<div>
						<p className="text-sm font-semibold text-[#0b1c30] leading-tight">
							{c.name}
						</p>
						<p className="text-xs text-[#45464d] mt-0.5">{c.email}</p>
					</div>
				</div>
			);
		},
	},
	{
		accessorKey: "appliedRole",
		header: "Role Applied For",
		cell: ({ getValue }) => (
			<span className="text-sm text-[#0b1c30]">{getValue<string>()}</span>
		),
	},
	{
		accessorKey: "aiMatchScore",
		header: "AI Match Score",
		cell: ({ getValue }) => <ScoreCell score={getValue<number>()} />,
	},
	{
		accessorKey: "interviewStatus",
		header: "Interview Status",
		cell: ({ getValue }) => (
			<StatusBadge status={getValue<InterviewStatus>()} />
		),
	},
	{
		accessorKey: "dateApplied",
		header: "Date",
		cell: ({ getValue }) => (
			<span className="text-sm text-[#45464d] whitespace-nowrap">
				{formatDate(getValue<string>())}
			</span>
		),
	},
	{
		id: "actions",
		header: "Actions",
		cell: ({ row }) => (
			<DropdownMenu>
				<DropdownMenuTrigger asChild>
					<Button
						variant="ghost"
						size="icon"
						className="w-8 h-8 text-[#45464d] hover:text-[#0b1c30] hover:bg-[#e5eeff]"
					>
						<MoreVertical className="w-4 h-4" />
						<span className="sr-only">Row actions for {row.original.name}</span>
					</Button>
				</DropdownMenuTrigger>
				<DropdownMenuContent align="end" className="w-44">
					<DropdownMenuItem className="gap-2 cursor-pointer">
						<Eye className="w-4 h-4" />
						View Profile
					</DropdownMenuItem>
					<DropdownMenuItem className="gap-2 cursor-pointer">
						<Star className="w-4 h-4" />
						Shortlist
					</DropdownMenuItem>
					<DropdownMenuSeparator />
					<DropdownMenuItem className="gap-2 cursor-pointer text-destructive focus:text-destructive">
						<Trash2 className="w-4 h-4" />
						Remove
					</DropdownMenuItem>
				</DropdownMenuContent>
			</DropdownMenu>
		),
	},
];

// ─── page component ──────────────────────────────────────────────────────────

function CandidatesRoute() {
	const navigate = useNavigate({ from: "/admin/candidates/" });

	const { data: candidatesData } = useSuspenseQuery(
		getCandidatesQueryOptions(),
	);

	const { candidates, totalApplicants, toReview, avgScore, hiredThisMonth } =
		candidatesData;

	const [statusFilter, setStatusFilter] = useState<InterviewStatus | "All">(
		"All",
	);

	const [scoreFilter, setScoreFilter] = useState<string>("All");

	const filtered = filterCandidates(candidates, statusFilter, scoreFilter);

	return (
		<div className="space-y-6">
			{/* ── Header ── */}
			<div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
				<div>
					<h1 className="text-3xl font-bold tracking-tight text-[#0b1c30]">
						Candidate Pipeline
					</h1>
					<p className="text-sm text-[#45464d] mt-1.5">
						Review AI-driven insights and interview progress for all active
						roles.
					</p>
				</div>

				<div className="flex items-center gap-2.5 shrink-0">
					{/* Filter by Status */}
					<DropdownMenu>
						<DropdownMenuTrigger asChild>
							<Button
								id="filter-status-btn"
								variant="outline"
								className="gap-2 border-[#c6c6cd] text-sm text-[#0b1c30] hover:bg-[#eff4ff] cursor-pointer"
							>
								<Filter className="w-4 h-4 text-[#45464d]" />
								{statusFilter === "All" ? "Filter by Status" : statusFilter}
							</Button>
						</DropdownMenuTrigger>
						<DropdownMenuContent align="end" className="w-44">
							{STATUS_OPTIONS.map((s) => (
								<DropdownMenuItem
									key={s}
									onClick={() => setStatusFilter(s)}
									className={`cursor-pointer transition-colors ${
										statusFilter === s
											? "font-semibold text-[#0b1c30] bg-[#eff4ff]"
											: "text-[#45464d]"
									}`}
								>
									{s}
								</DropdownMenuItem>
							))}
						</DropdownMenuContent>
					</DropdownMenu>

					{/* Score Range */}
					<DropdownMenu>
						<DropdownMenuTrigger asChild>
							<Button
								id="filter-score-btn"
								variant="outline"
								className="gap-2 border-[#c6c6cd] text-sm text-[#0b1c30] hover:bg-[#eff4ff] cursor-pointer"
							>
								{scoreFilter === "All" ? "Score Range" : scoreFilter}
								<ChevronDown className="w-4 h-4 text-[#45464d]" />
							</Button>
						</DropdownMenuTrigger>
						<DropdownMenuContent align="end" className="w-36">
							{["All", "80-100", "50-79", "0-49"].map((s) => (
								<DropdownMenuItem
									key={s}
									onClick={() => setScoreFilter(s)}
									className={`cursor-pointer transition-colors ${
										scoreFilter === s
											? "font-semibold text-[#0b1c30] bg-[#eff4ff]"
											: "text-[#45464d]"
									}`}
								>
									{s === "All" ? "All Scores" : `${s}%`}
								</DropdownMenuItem>
							))}
						</DropdownMenuContent>
					</DropdownMenu>
				</div>
			</div>

			{/* ── KPI Cards ── */}
			<div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
				<KpiCard
					label="Total Applicants"
					value={totalApplicants.toLocaleString()}
					sub="+12% from last week"
					subIcon={<TrendingUp className="w-3.5 h-3.5 text-[#0D9488]" />}
				/>
				<KpiCard
					label="To Review"
					value={toReview.toString()}
					sub="Awaiting evaluation"
					subIcon={<ListFilter className="w-3.5 h-3.5 text-[#3B82F6]" />}
					highlight
					bar={(toReview / totalApplicants) * 100}
				/>
				<KpiCard
					label="Avg. AI Match"
					value={`${avgScore}%`}
					sub="Optimized Quality"
					subIcon={<CheckCircle2 className="w-3.5 h-3.5 text-[#0D9488]" />}
				/>
				<KpiCard
					label="Hired This Month"
					value={hiredThisMonth.toString()}
					sub="Avg. 14 days to hire"
					subIcon={<Clock className="w-3.5 h-3.5 text-[#45464d]" />}
				/>
			</div>

			{/* ── Table ── */}
			<DataTable
				columns={columns}
				data={filtered}
				pageSize={8}
				itemName="candidate"
			/>

			{/* ── FAB ── */}
			<Button
				id="new-interview-fab"
				type="button"
				className="fixed bottom-6 right-6 flex items-center gap-2 bg-[#0b1c30] text-white text-sm font-semibold px-5 py-3 rounded-full shadow-[0_10px_25px_-5px_rgba(11,28,48,0.4)] hover:bg-[#131b2e] hover:shadow-[0_20px_30px_-8px_rgba(11,28,48,0.5)] active:scale-95 transition-all duration-200 z-40"
				onClick={() => navigate({ to: "/admin/candidates/new" })}
			>
				<Plus className="w-4 h-4" />
				New Interview
			</Button>
		</div>
	);
}
