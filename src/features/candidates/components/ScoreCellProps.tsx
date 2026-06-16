/********************************
 * Score Cell Component for Candidates Table
 ********************************/
interface ScoreCellProps {
	score: number;
}

const ScoreCell = ({ score }: ScoreCellProps) => {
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

export default ScoreCell;
