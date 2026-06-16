import * as React from "react";
import { cn } from "@/lib/utils";

export interface PageHeaderProps
	extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
	title: React.ReactNode;
	subtitle?: React.ReactNode;
	navigationChildren?: React.ReactNode;
}

const PageHeader = React.forwardRef<HTMLDivElement, PageHeaderProps>(
	({ className, title, subtitle, navigationChildren, ...props }, ref) => {
		return (
			<div
				ref={ref}
				className={cn(
					"flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 pb-6 border-b border-[#e5eeff]",
					className,
				)}
				{...props}
			>
				<div className="space-y-1.5">
					{typeof title === "string" ? (
						<h1 className="text-3xl font-bold tracking-tight text-[#0b1c30]">
							{title}
						</h1>
					) : (
						title
					)}
					{subtitle &&
						(typeof subtitle === "string" ? (
							<p className="text-sm text-[#45464d]">{subtitle}</p>
						) : (
							subtitle
						))}
				</div>
				{navigationChildren && (
					<div className="flex items-center gap-2.5 shrink-0 sm:mt-0">
						{navigationChildren}
					</div>
				)}
			</div>
		);
	},
);

PageHeader.displayName = "PageHeader";

export { PageHeader };
export default PageHeader;
