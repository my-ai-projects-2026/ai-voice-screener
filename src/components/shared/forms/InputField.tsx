import type * as React from "react";
import type { Control, FieldValues, Path } from "react-hook-form";
import {
	FormControl,
	FormField,
	FormItem,
	FormLabel,
	FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export interface InputFieldProps<T extends FieldValues>
	extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "name"> {
	label: string;
	name: Path<T>;
	control: Control<T>;
	icon?: React.ReactNode;
	error?: boolean;
	success?: boolean;
	errorMessage?: string;
	successMessage?: string;
}

export function InputField<T extends FieldValues>({
	className,
	label,
	name,
	control,
	icon,
	error,
	success,
	errorMessage,
	successMessage,
	...props
}: InputFieldProps<T>) {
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
						<FormControl>
							<div className="relative">
								{icon && (
									<div className="absolute left-4 top-1/2 -translate-y-1/2 text-outline flex items-center justify-center pointer-events-none">
										{icon}
									</div>
								)}
								<Input
									{...field}
									{...props}
									className={cn(
										"bg-white border-outline-variant font-body-md text-body-md placeholder:text-outline-variant transition-all rounded-lg py-2.5",
										icon ? "pl-11" : "pl-3",
										isError
											? "border-destructive focus-visible:ring-destructive/20"
											: success
												? "border-secondary focus-visible:ring-secondary/20"
												: "focus-visible:ring-primary focus-visible:border-primary",
										className,
									)}
								/>
							</div>
						</FormControl>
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
