import type * as React from "react";
import type { Control, FieldValues, Path } from "react-hook-form";
import {
	FormControl,
	FormField,
	FormItem,
	FormLabel,
	FormMessage,
} from "@/components/ui/form";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

export interface SelectFieldProps<T extends FieldValues> {
	className?: string;
	label: string;
	name: Path<T>;
	control: Control<T>;
	options: Array<{ value: string; label: string }>;
	icon?: React.ReactNode;
	error?: boolean;
	success?: boolean;
	errorMessage?: string;
	successMessage?: string;
	placeholder?: string;
}

export function SelectField<T extends FieldValues>({
	className,
	label,
	name,
	control,
	options,
	icon,
	error,
	success,
	errorMessage,
	successMessage,
	placeholder = "Select an option",
}: SelectFieldProps<T>) {
	return (
		<FormField
			control={control}
			name={name}
			render={({ field, fieldState }) => {
				const isError = error || !!fieldState.error;
				const displayError = errorMessage || fieldState.error?.message;

				return (
					<FormItem className={cn("w-full space-y-1.5", className)}>
						<FormLabel className="font-label-caps text-label-caps text-on-surface-variant">
							{label}
						</FormLabel>
						<Select onValueChange={field.onChange} defaultValue={field.value}>
							<FormControl>
								<div className="relative">
									{icon && (
										<div className="absolute left-4 top-1/2 -translate-y-1/2 text-outline flex items-center justify-center pointer-events-none z-10">
											{icon}
										</div>
									)}
									<SelectTrigger
										className={cn(
											"bg-white border-outline-variant font-body-md text-body-md transition-all rounded-lg py-2.5 h-auto",
											icon ? "pl-11" : "pl-3",
											isError
												? "border-destructive focus:ring-destructive/20"
												: success
													? "border-secondary focus:ring-secondary/20"
													: "focus:ring-primary focus:border-primary",
										)}
									>
										<SelectValue placeholder={placeholder} />
									</SelectTrigger>
								</div>
							</FormControl>
							<SelectContent>
								{options.map((option) => (
									<SelectItem key={option.value} value={option.value}>
										{option.label}
									</SelectItem>
								))}
							</SelectContent>
						</Select>
						{displayError ? (
							<FormMessage className="text-destructive font-body-md text-[13px]">
								{displayError}
							</FormMessage>
						) : successMessage && success ? (
							<p className="text-secondary font-body-md text-[13px] font-medium">
								{successMessage}
							</p>
						) : null}
					</FormItem>
				);
			}}
		/>
	);
}
