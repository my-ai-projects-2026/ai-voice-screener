import type * as React from "react";
import type { Control, FieldValues, Path } from "react-hook-form";
import {
	FormControl,
	FormField,
	FormItem,
	FormLabel,
	FormMessage,
} from "@/components/ui/form";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { cn } from "@/lib/utils";

export interface RadioGroupFieldProps<T extends FieldValues> {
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
}

export function RadioGroupField<T extends FieldValues>({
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
}: RadioGroupFieldProps<T>) {
	return (
		<FormField
			control={control}
			name={name}
			render={({ field, fieldState }) => {
				const isError = error || !!fieldState.error;
				const displayError = errorMessage || fieldState.error?.message;

				return (
					<FormItem className={cn("space-y-3", className)}>
						<FormLabel className="font-label-caps text-label-caps text-on-surface-variant flex items-center gap-2">
							{icon && <span className="text-outline">{icon}</span>}
							{label}
						</FormLabel>
						<FormControl>
							<RadioGroup
								onValueChange={field.onChange}
								defaultValue={field.value}
								className="flex flex-col space-y-1"
							>
								{options.map((option) => (
									<FormItem
										key={option.value}
										className="flex items-center space-x-3 space-y-0"
									>
										<FormControl>
											<RadioGroupItem
												value={option.value}
												className={cn(
													"border-outline-variant text-primary focus-visible:ring-primary h-5 w-5",
													isError &&
														"border-destructive focus-visible:ring-destructive/20",
													success &&
														"border-secondary focus-visible:ring-secondary/20",
												)}
											/>
										</FormControl>
										<FormLabel className="font-body-md text-body-md text-on-surface-variant font-normal cursor-pointer">
											{option.label}
										</FormLabel>
									</FormItem>
								))}
							</RadioGroup>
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
