import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import {
	type ColumnDef,
	flexRender,
	getCoreRowModel,
	getFilteredRowModel,
	getPaginationRowModel,
	useReactTable,
} from "@tanstack/react-table";
import {
	CheckCircle2,
	ChevronDown,
	ChevronLeft,
	ChevronRight,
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
import { Button } from "@/components/ui/button";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table";
import { getCandidatesQueryOptions } from "@/features/candidates/queries/getCandidatesQuery";
import {
	type Candidate,
	type InterviewStatus,
	STATUS_OPTIONS,
} from "@/features/candidates/type.candidate";
import {
	KpiCard,
	ScoreCell,
	StatusBadge,
} from "@/features/candidates/ui.components";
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
	const { data: candidatesData } = useSuspenseQuery(
		getCandidatesQueryOptions(),
	);

	const { candidates, totalApplicants, toReview, avgScore, hiredThisMonth } =
		candidatesData;

	const [statusFilter, setStatusFilter] = useState<InterviewStatus | "All">(
		"All",
	);
	const [scoreFilter, setScoreFilter] = useState<string>("All");
	const [showStatusMenu, setShowStatusMenu] = useState(false);
	const [showScoreMenu, setShowScoreMenu] = useState(false);

	const filtered = candidates.filter((c) => {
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

	const table = useReactTable({
		data: filtered,
		columns,
		getCoreRowModel: getCoreRowModel(),
		getFilteredRowModel: getFilteredRowModel(),
		getPaginationRowModel: getPaginationRowModel(),
		initialState: { pagination: { pageSize: 8 } },
	});

	const { pageIndex, pageSize } = table.getState().pagination;
	const total = filtered.length;
	const from = pageIndex * pageSize + 1;
	const to = Math.min((pageIndex + 1) * pageSize, total);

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
					<div className="relative">
						<Button
							id="filter-status-btn"
							variant="outline"
							className="gap-2 border-[#c6c6cd] text-sm text-[#0b1c30] hover:bg-[#eff4ff]"
							onClick={() => {
								setShowStatusMenu((v) => !v);
								setShowScoreMenu(false);
							}}
						>
							<Filter className="w-4 h-4 text-[#45464d]" />
							{statusFilter === "All" ? "Filter by Status" : statusFilter}
						</Button>
						{showStatusMenu && (
							<div className="absolute right-0 top-full mt-1 z-20 bg-white border border-[#c6c6cd] rounded-lg shadow-lg overflow-hidden min-w-[160px]">
								{STATUS_OPTIONS.map((s) => (
									<button
										key={s}
										type="button"
										onClick={() => {
											setStatusFilter(s);
											setShowStatusMenu(false);
										}}
										className={`w-full text-left px-4 py-2.5 text-sm hover:bg-[#eff4ff] transition-colors ${statusFilter === s ? "font-semibold text-[#0b1c30]" : "text-[#45464d]"}`}
									>
										{s}
									</button>
								))}
							</div>
						)}
					</div>

					{/* Score Range */}
					<div className="relative">
						<Button
							id="filter-score-btn"
							variant="outline"
							className="gap-2 border-[#c6c6cd] text-sm text-[#0b1c30] hover:bg-[#eff4ff]"
							onClick={() => {
								setShowScoreMenu((v) => !v);
								setShowStatusMenu(false);
							}}
						>
							{scoreFilter === "All" ? "Score Range" : scoreFilter}
							<ChevronDown className="w-4 h-4 text-[#45464d]" />
						</Button>
						{showScoreMenu && (
							<div className="absolute right-0 top-full mt-1 z-20 bg-white border border-[#c6c6cd] rounded-lg shadow-lg overflow-hidden min-w-[140px]">
								{["All", "80-100", "50-79", "0-49"].map((s) => (
									<button
										key={s}
										type="button"
										onClick={() => {
											setScoreFilter(s);
											setShowScoreMenu(false);
										}}
										className={`w-full text-left px-4 py-2.5 text-sm hover:bg-[#eff4ff] transition-colors ${scoreFilter === s ? "font-semibold text-[#0b1c30]" : "text-[#45464d]"}`}
									>
										{s === "All" ? "All Scores" : `${s}%`}
									</button>
								))}
							</div>
						)}
					</div>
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
			<div className="bg-white border border-[#e5eeff] rounded-xl shadow-[0_4px_6px_-1px_rgba(0,0,0,0.05)] overflow-hidden">
				<div className="overflow-x-auto">
					<Table>
						<TableHeader>
							<TableRow className="border-b border-[#e5eeff] hover:bg-transparent">
								{table.getHeaderGroups().map((hg) =>
									hg.headers.map((header) => (
										<TableHead
											key={header.id}
											className="h-12 px-4 text-[10px] font-semibold tracking-[0.08em] uppercase text-[#45464d] bg-[#f8f9ff]"
										>
											{header.isPlaceholder
												? null
												: flexRender(
														header.column.columnDef.header,
														header.getContext(),
													)}
										</TableHead>
									)),
								)}
							</TableRow>
						</TableHeader>
						<TableBody>
							{table.getRowModel().rows.length === 0 ? (
								<TableRow>
									<TableCell
										colSpan={columns.length}
										className="h-32 text-center text-sm text-[#45464d]"
									>
										No candidates match your filters.
									</TableCell>
								</TableRow>
							) : (
								table.getRowModel().rows.map((row) => (
									<TableRow
										key={row.id}
										className="h-14 border-b border-[#e5eeff] hover:bg-[#f8f9ff] transition-colors cursor-pointer"
									>
										{row.getVisibleCells().map((cell) => (
											<TableCell key={cell.id} className="px-4 py-0">
												{flexRender(
													cell.column.columnDef.cell,
													cell.getContext(),
												)}
											</TableCell>
										))}
									</TableRow>
								))
							)}
						</TableBody>
					</Table>
				</div>

				{/* Pagination */}
				<div className="flex flex-col sm:flex-row items-center justify-between gap-3 px-4 py-3.5 border-t border-[#e5eeff] bg-white">
					<p className="text-xs text-[#45464d]">
						{total === 0
							? "No results"
							: `Showing ${from} to ${to} of ${total} candidate${total !== 1 ? "s" : ""}`}
					</p>
					<div className="flex items-center gap-2">
						<Button
							id="candidates-prev-btn"
							variant="outline"
							size="sm"
							className="gap-1.5 border-[#c6c6cd] text-[#0b1c30] hover:bg-[#eff4ff] h-8 px-3 text-xs"
							onClick={() => table.previousPage()}
							disabled={!table.getCanPreviousPage()}
						>
							<ChevronLeft className="w-3.5 h-3.5" />
							Previous
						</Button>
						<Button
							id="candidates-next-btn"
							variant="outline"
							size="sm"
							className="gap-1.5 border-[#c6c6cd] text-[#0b1c30] hover:bg-[#eff4ff] h-8 px-3 text-xs"
							onClick={() => table.nextPage()}
							disabled={!table.getCanNextPage()}
						>
							Next
							<ChevronRight className="w-3.5 h-3.5" />
						</Button>
					</div>
				</div>
			</div>

			{/* ── FAB ── */}
			<button
				id="new-interview-fab"
				type="button"
				className="fixed bottom-6 right-6 flex items-center gap-2 bg-[#0b1c30] text-white text-sm font-semibold px-5 py-3 rounded-full shadow-[0_10px_25px_-5px_rgba(11,28,48,0.4)] hover:bg-[#131b2e] hover:shadow-[0_20px_30px_-8px_rgba(11,28,48,0.5)] active:scale-95 transition-all duration-200 z-40"
			>
				<Plus className="w-4 h-4" />
				New Interview
			</button>
		</div>
	);
}
