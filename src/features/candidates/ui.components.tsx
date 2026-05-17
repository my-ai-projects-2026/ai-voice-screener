import { Badge } from "#/components/ui/badge";
import type { InterviewStatus } from "./data.candidates";

/*********************************************
 * KPI Card Component for Candidates Dashboard
 ********************************************/
interface KpiCardProps {
	label: string;
	value: string;
	sub: string;
	subIcon: React.ReactNode;
	highlight?: boolean;
	bar?: number;
}

export const KpiCard = ({
	label,
	value,
	sub,
	subIcon,
	highlight,
	bar,
}: KpiCardProps) => {
	return (
		<div className="bg-white border border-[#e5eeff] rounded-xl p-6 shadow-[0_4px_6px_-1px_rgba(0,0,0,0.05)] flex flex-col gap-3 hover:shadow-[0_10px_15px_-3px_rgba(0,0,0,0.08)] transition-shadow duration-200">
			<p className="text-[10px] font-semibold tracking-[0.08em] uppercase text-[#45464d]">
				{label}
			</p>
			<p
				className={`text-4xl font-bold leading-none ${highlight ? "text-[#3B82F6]" : "text-[#0b1c30]"}`}
			>
				{value}
			</p>
			{bar !== undefined && (
				<div className="h-1 w-full bg-[#e5eeff] rounded-full overflow-hidden">
					<div
						className="h-full bg-[#3B82F6] rounded-full"
						style={{ width: `${bar}%` }}
					/>
				</div>
			)}
			<div className="flex items-center gap-1.5 text-xs text-[#45464d]">
				{subIcon}
				<span>{sub}</span>
			</div>
		</div>
	);
};
//End of component

/********************************
 * Score Cell Component for Candidates Table
 ********************************/

interface ScoreCellProps {
	score: number;
}

export const ScoreCell = ({ score }: ScoreCellProps) => {
	const isHigh = score >= 80;
	const isMid = score >= 50;

	const numColor = isHigh
		? "text-[#0D9488]"
		: isMid
			? "text-[#3B82F6]"
			: "text-[#45464d]";

	const barColor = isHigh
		? "bg-[#0D9488]"
		: isMid
			? "bg-[#3B82F6]"
			: "bg-[#c6c6cd]";

	return (
		<div className="flex items-center gap-3 min-w-[130px]">
			<span
				className={`text-[18px] font-bold leading-none tabular-nums ${numColor}`}
			>
				{score}%
			</span>
			<div className="flex-1 h-1.5 bg-[#e5eeff] rounded-full overflow-hidden">
				<div
					className={`h-full rounded-full transition-all duration-500 ${barColor}`}
					style={{ width: `${score}%` }}
				/>
			</div>
		</div>
	);
};
//End of component

/** ******************************
 * Status Badge Component for Candidates Table
 ********************************/
const statusConfig: Record<
	InterviewStatus,
	{ label: string; className: string }
> = {
	Shortlisted: {
		label: "Shortlisted",
		className:
			"bg-[#86f2e4]/30 text-[#006f66] border-[#6bd8cb]/50 hover:bg-[#86f2e4]/40",
	},
	"To Review": {
		label: "To Review",
		className:
			"bg-[#dae2fd]/50 text-[#3B82F6] border-[#bec6e0]/50 hover:bg-[#dae2fd]/70",
	},
	Rejected: {
		label: "Rejected",
		className:
			"bg-[#ffdad6]/50 text-[#ba1a1a] border-[#ffdad6] hover:bg-[#ffdad6]/70",
	},
	Hired: {
		label: "Hired",
		className:
			"bg-[#0D9488]/15 text-[#0D9488] border-[#0D9488]/30 hover:bg-[#0D9488]/20",
	},
	Pending: {
		label: "Pending",
		className:
			"bg-[#e5eeff] text-[#45464d] border-[#c6c6cd]/50 hover:bg-[#dce9ff]",
	},
};

export const StatusBadge = ({ status }: { status: InterviewStatus }) => {
	const cfg = statusConfig[status];
	return (
		<Badge
			variant="outline"
			className={`text-xs font-semibold px-3 py-1 rounded-full border ${cfg.className}`}
		>
			{cfg.label}
		</Badge>
	);
};
//End of component
