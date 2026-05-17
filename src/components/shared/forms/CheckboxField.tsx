import type * as React from "react";
import type { Control, FieldValues, Path } from "react-hook-form";
import { Checkbox } from "@/components/ui/checkbox";
import {
	FormControl,
	FormField,
	FormItem,
	FormLabel,
	FormMessage,
} from "@/components/ui/form";
import { cn } from "@/lib/utils";

export interface CheckboxFieldProps<T extends FieldValues> {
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

export function CheckboxField<T extends FieldValues>({
	className,
	label,
	name,
	control,
	icon,
	error,
	success,
	errorMessage,
	successMessage,
}: CheckboxFieldProps<T>) {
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
							"flex flex-row items-start space-x-3 space-y-0",
							className,
						)}
					>
						<FormControl>
							<div className="relative pt-0.5 flex items-center justify-center">
								<Checkbox
									checked={field.value}
									onCheckedChange={field.onChange}
									className={cn(
										"border-outline-variant text-primary data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground focus-visible:ring-primary h-5 w-5",
										isError &&
											"border-destructive focus-visible:ring-destructive/20",
										success &&
											"border-secondary focus-visible:ring-secondary/20",
									)}
								/>
							</div>
						</FormControl>
						<div className="space-y-1 leading-none">
							<FormLabel className="font-body-md text-body-md text-on-surface-variant flex items-center gap-2 cursor-pointer font-normal">
								{icon && <span className="text-outline">{icon}</span>}
								{label}
							</FormLabel>
							{displayError ? (
								<FormMessage className="text-destructive font-body-md text-[13px]">
									{displayError}
								</FormMessage>
							) : successMessage && success ? (
								<p className="text-secondary font-body-md text-[13px] font-medium">
									{successMessage}
								</p>
							) : null}
						</div>
					</FormItem>
				);
			}}
		/>
	);
}
