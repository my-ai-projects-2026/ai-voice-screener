import { zodResolver } from "@hookform/resolvers/zod";
import { BookOpen, Clock, FileQuestion, HelpCircle, Tag } from "lucide-react";
import { useForm } from "react-hook-form";
import { Form } from "@/components/ui/form";
import {
	type TemplateFormValues,
	templateFormSchema,
} from "@/features/templates/schema";
import { ButtonLoading } from "./ButtonLoading";
import { InputField } from "./InputField";
import { SelectField } from "./SelectField";
import { TextareaField } from "./TextareaField";

interface CreateTemplateFormProps {
	onSubmit: (values: TemplateFormValues) => void;
	onCancel: () => void;
	isLoading?: boolean;
}

export function CreateTemplateForm({
	onSubmit,
	onCancel,
	isLoading = false,
}: CreateTemplateFormProps) {
	const form = useForm<TemplateFormValues>({
		resolver: zodResolver(templateFormSchema) as any,
		defaultValues: {
			title: "",
			category: "Technical",
			description: "",
			questionsCount: 10,
			durationMin: 30,
		},
	});

	const categoryOptions = [
		{ value: "Technical", label: "Technical" },
		{ value: "Standardized", label: "Standardized" },
		{ value: "Behavioral", label: "Behavioral" },
	];

	return (
		<Form {...form}>
			<form
				onSubmit={form.handleSubmit(onSubmit as any)}
				className="space-y-5 py-2 text-left"
			>
				<InputField
					control={form.control as any}
					name="title"
					label="Template Title"
					placeholder="e.g. Senior Full Stack Engineer"
					icon={<BookOpen className="w-4 h-4" />}
					disabled={isLoading}
				/>

				<SelectField
					control={form.control as any}
					name="category"
					label="Template Category"
					options={categoryOptions}
					placeholder="Select category"
					icon={<Tag className="w-4 h-4" />}
				/>

				<TextareaField
					control={form.control as any}
					name="description"
					label="Description"
					placeholder="Describe what skills or aspects of the candidate this template is meant to evaluate..."
					icon={<HelpCircle className="w-4 h-4" />}
					rows={3}
					disabled={isLoading}
				/>

				<div className="grid grid-cols-2 gap-4">
					<InputField
						control={form.control as any}
						name="questionsCount"
						label="Questions Count"
						type="number"
						placeholder="10"
						icon={<FileQuestion className="w-4 h-4" />}
						disabled={isLoading}
					/>

					<InputField
						control={form.control as any}
						name="durationMin"
						label="Duration (Minutes)"
						type="number"
						placeholder="30"
						icon={<Clock className="w-4 h-4" />}
						disabled={isLoading}
					/>
				</div>

				<div className="flex items-center justify-end gap-3 pt-4 border-t border-border mt-6">
					<button
						type="button"
						onClick={onCancel}
						className="px-4 py-2 text-sm font-semibold rounded-lg border border-outline-variant hover:bg-surface-container-low transition-colors cursor-pointer"
						disabled={isLoading}
					>
						Cancel
					</button>
					<ButtonLoading
						type="submit"
						label="Create Template"
						loading={isLoading}
						className="bg-secondary hover:bg-secondary/90 text-white font-semibold cursor-pointer px-4 py-2 rounded-lg"
					/>
				</div>
			</form>
		</Form>
	);
}
