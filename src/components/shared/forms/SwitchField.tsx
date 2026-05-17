import type * as React from "react";
import type { Control, FieldValues, Path } from "react-hook-form";
import {
	FormControl,
	FormField,
	FormItem,
	FormLabel,
	FormMessage,
} from "@/components/ui/form";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";

export interface SwitchFieldProps<T extends FieldValues> {
	className?: string;
	label: string;
	name: Path<T>;
	control: Control<T>;
	icon?: React.ReactNode;
	error?: boolean;
	success?: boolean;
	errorMessage?: string;
	successMessage?: string;
}

export function SwitchField<T extends FieldValues>({
	className,
	label,
	name,
	control,
	icon,
	error,
	success,
	errorMessage,
	successMessage,
}: SwitchFieldProps<T>) {
	return (
		<FormField
			control={control}
			name={name}
			render={({ field, fieldState }) => {
				const isError = error || !!fieldState.error;
				const displayError = errorMessage || fieldState.error?.message;

				return (
					<FormItem
						className={cn(
							"flex flex-row items-center justify-between rounded-lg border border-outline-variant p-4 bg-white",
							className,
						)}
					>
						<div className="space-y-0.5">
							<FormLabel className="font-headline-md text-base text-on-surface flex items-center gap-2 cursor-pointer">
								{icon && <span className="text-outline">{icon}</span>}
								{label}
							</FormLabel>
						</div>
						<FormControl>
							<Switch
								checked={field.value}
								onCheckedChange={field.onChange}
								className={cn(
									"data-[state=checked]:bg-primary data-[state=unchecked]:bg-outline-variant",
									isError &&
										"border-destructive focus-visible:ring-destructive/20",
									success && "border-secondary focus-visible:ring-secondary/20",
								)}
							/>
						</FormControl>
						{displayError ? (
							<FormMessage className="text-destructive font-body-md text-[13px] absolute bottom-1">
								{displayError}
							</FormMessage>
						) : successMessage && success ? (
							<p className="text-secondary font-body-md text-[13px] font-medium absolute bottom-1">
								{successMessage}
							</p>
						) : null}
					</FormItem>
				);
			}}
		/>
	);
}
