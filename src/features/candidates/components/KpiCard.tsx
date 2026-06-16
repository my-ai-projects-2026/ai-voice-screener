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

const KpiCard = ({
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

export default KpiCard;
