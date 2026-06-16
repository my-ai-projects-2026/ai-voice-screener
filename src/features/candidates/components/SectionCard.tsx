// Shared section card shell
const SectionCard = ({
	icon,
	title,
	children,
}: {
	icon: React.ReactNode;
	title: string;
	children: React.ReactNode;
}) => {
	return (
		<div className="bg-white border border-[#e5eeff] rounded-xl shadow-[0_4px_6px_-1px_rgba(0,0,0,0.05)] overflow-hidden">
			<div className="px-6 pt-6 pb-4">
				<div className="flex items-center gap-3 mb-4">
					<span className="text-[#45464d]">{icon}</span>
					<h2 className="text-lg font-semibold text-[#0b1c30]">{title}</h2>
				</div>
				<div className="h-px bg-[#e5eeff] mb-5" />
				{children}
			</div>
		</div>
	);
};

export default SectionCard;
