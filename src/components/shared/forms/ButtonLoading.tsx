import { Loader2 } from "lucide-react";
import type * as React from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export interface ButtonLoadingProps
	extends React.ComponentProps<typeof Button> {
	loading?: boolean;
	label: string;
	icon?: React.ReactNode;
}

export function ButtonLoading({
	className,
	label,
	loading = false,
	icon,
	disabled,
	children,
	...props
}: ButtonLoadingProps) {
	return (
		<Button
			className={cn(
				"relative transition-all duration-300",
				loading && "text-transparent hover:text-transparent",
				className,
			)}
			disabled={disabled || loading}
			{...props}
		>
			{/* Original content hidden when loading but occupies same space to prevent layout shift */}
			<span className={cn("flex items-center gap-2", loading && "opacity-0")}>
				{icon}
				{label}
				{children}
			</span>

			{loading && (
				<div className="absolute inset-0 flex items-center justify-center">
					<Loader2 className="h-5 w-5 animate-spin text-current opacity-100" />
				</div>
			)}
		</Button>
	);
}
