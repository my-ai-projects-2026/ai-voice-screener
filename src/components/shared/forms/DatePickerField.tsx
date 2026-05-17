import { format } from "date-fns";
import { CalendarIcon } from "lucide-react";
import type * as React from "react";
import type { Control, FieldValues, Path } from "react-hook-form";
import { Calendar } from "@/components/ui/calendar";
import {
	FormControl,
	FormField,
	FormItem,
	FormLabel,
	FormMessage,
} from "@/components/ui/form";
import {
	Popover,
	PopoverContent,
	PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";

export interface DatePickerFieldProps<T extends FieldValues> {
	className?: string;
	label: string;
	name: Path<T>;
	control: Control<T>;
	icon?: React.ReactNode;
	error?: boolean;
	success?: boolean;
	errorMessage?: string;
	successMessage?: string;
	isTimePicker?: boolean;
	formatDate?: string;
	formatTime?: string;
}

export function DatePickerField<T extends FieldValues>({
	className,
	label,
	name,
	control,
	icon,
	error,
	success,
	errorMessage,
	successMessage,
	formatDate = "PPP",
}: DatePickerFieldProps<T>) {
	return (
		<FormField
			control={control}
			name={name}
			render={({ field, fieldState }) => {
				const isError = error || !!fieldState.error;
				const displayError = errorMessage || fieldState.error?.message;

				return (
					<FormItem
						className={cn("flex flex-col space-y-1.5 w-full", className)}
					>
						<FormLabel className="font-label-caps text-label-caps text-on-surface-variant">
							{label}
						</FormLabel>
						<Popover>
							<PopoverTrigger asChild>
								<FormControl>
									<button
										type="button"
										className={cn(
											"w-full flex items-center bg-white border border-outline-variant font-body-md text-body-md transition-all rounded-lg py-2.5",
											!field.value && "text-outline-variant",
											icon ? "pl-11" : "pl-3",
											isError
												? "border-destructive focus-visible:ring-destructive/20 focus-visible:outline-none focus-visible:ring-2"
												: success
													? "border-secondary focus-visible:ring-secondary/20 focus-visible:outline-none focus-visible:ring-2"
													: "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:border-primary",
										)}
									>
										{icon && (
											<div className="absolute left-4 text-outline flex items-center justify-center pointer-events-none">
												{icon}
											</div>
										)}
										{!icon && (
											<CalendarIcon className="mr-2 h-4 w-4 opacity-50" />
										)}
										{field.value ? (
											format(field.value, formatDate)
										) : (
											<span>Pick a date</span>
										)}
									</button>
								</FormControl>
							</PopoverTrigger>
							<PopoverContent className="w-auto p-0" align="start">
								<Calendar
									mode="single"
									selected={field.value}
									onSelect={field.onChange}
								/>
							</PopoverContent>
						</Popover>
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
