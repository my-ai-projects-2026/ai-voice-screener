import { Badge } from "#/components/ui/badge";
import type { InterviewStatus } from "../type.candidate";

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

const StatusBadge = ({ status }: { status: InterviewStatus }) => {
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

export default StatusBadge;
